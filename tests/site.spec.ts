import { expect, test } from '@playwright/test'

test('personal site routes, article, RSS and sitemap work', async ({ page, request }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  const sitemapResponse = await request.get('/sitemap-0.xml')
  expect(sitemapResponse.ok()).toBeTruthy()
  const sitemap = await sitemapResponse.text()
  const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]).pathname)
  expect(paths).toEqual(expect.arrayContaining(['/', '/projects/', '/posts/', '/notes/', '/about/']))
  for (const path of paths) {
    const response = await page.goto(path)
    expect(response?.ok()).toBeTruthy()
    await expect(page.locator('h1')).toBeVisible()
    await expect(page.locator('h1')).toHaveCount(1)
    const links = await page.locator('a[href^="/"]').evaluateAll(elements =>
      [...new Set(elements.map(element => element.getAttribute('href')!))]
    )
    for (const link of links) {
      const linkedPage = await request.get(link)
      expect(linkedPage.ok(), path + ' links to ' + link).toBeTruthy()
    }
  }
  const rss = await request.get('/rss.xml')
  expect(rss.ok()).toBeTruthy()
  expect(await rss.text()).toContain('what-makes-infrastructure-embeddable')
  const sitemapIndex = await request.get('/sitemap-index.xml')
  expect(sitemapIndex.ok()).toBeTruthy()
  expect(await sitemapIndex.text()).toContain('https://ohyusu.github.io/sitemap-0.xml')
  expect(errors).toEqual([])
})

test('home page links to CompileFlow without loading external resources', async ({ page, baseURL }) => {
  const externalRequests: string[] = []
  page.on('request', request => {
    const url = new URL(request.url())
    if (['http:', 'https:'].includes(url.protocol) && url.origin !== new URL(baseURL!).origin) {
      // Initial navigation itself is expected; compare subresource origins only.
      if (request.resourceType() !== 'document') externalRequests.push(url.origin)
    }
  })
  await page.goto('/')
  await expect(page.getByRole('link', { name: 'Visit CompileFlow website' })).toHaveAttribute('href', 'https://compileflow.github.io/')
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Projects' }).click()
  await expect(page).toHaveURL(/\/projects\/$/)
  await expect(page.getByRole('heading', { name: 'CompileFlow' })).toBeVisible()
  expect(externalRequests).toEqual([])
})

test('mobile navigation and article content do not overflow', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  for (const path of ['/', '/projects/', '/posts/what-makes-infrastructure-embeddable/', '/about/']) {
    await page.goto(path)
    await expect(page.locator('h1')).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(391)
  }
})
