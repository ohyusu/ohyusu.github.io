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

test('site content does not overflow at narrow and wide viewports in either theme', async ({ page }) => {
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme })
    for (const width of [320, 390, 1440]) {
      await page.setViewportSize({ width, height: 844 })
      for (const path of ['/', '/projects/', '/posts/what-makes-infrastructure-embeddable/', '/about/']) {
        await page.goto(path)
        await expect(page.locator('h1')).toBeVisible()
        expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBeLessThanOrEqual(width + 1)
      }
    }
  }
})

test('project lifecycle and public access are represented independently', async ({ page }) => {
  for (const path of ['/', '/projects/']) {
    await page.goto(path)
    const compileflow = page.locator('article#compileflow')
    await expect(compileflow.getByRole('heading', { name: 'CompileFlow', exact: true })).toBeVisible()
    await expect(compileflow).toContainText('Actively maintained')
    await expect(compileflow.getByRole('link', { name: 'CompileFlow releases' })).toHaveAttribute('href', 'https://github.com/alibaba/compileflow/releases')
    await expect(compileflow.getByRole('link', { name: 'Visit CompileFlow website' })).toContainText('preview')
    await expect(compileflow.getByRole('link', { name: /Online Workbench/ })).toHaveAttribute('href', 'https://compileflow.github.io/workbench/')
    const longo = page.locator('article#longo')
    await expect(longo.getByRole('heading', { name: 'Longo', exact: true })).toBeVisible()
    await expect(longo).toContainText('Developer preview')
    await expect(longo.getByRole('link', { name: 'Longo on GitHub' })).toHaveAttribute('href', 'https://github.com/ohyusu/longo')
    await expect(longo.getByRole('link', { name: 'Longo releases' })).toHaveAttribute('href', 'https://github.com/ohyusu/longo/releases')
    const decito = page.locator('article#decito')
    await expect(decito.getByRole('heading', { name: 'Decito', exact: true })).toBeVisible()
    await expect(decito).toContainText('Released · Private repository')
    await expect(decito.getByRole('link')).toHaveCount(0)
    await expect(page.getByText('Not yet publicly released', { exact: true })).toHaveCount(0)
  }
})

test('about page links to the public maintainer email', async ({ page }) => {
  await page.goto('/about/')
  await expect(page.getByRole('link', { name: 'yusu1210@126.com', exact: true })).toHaveAttribute('href', 'mailto:yusu1210@126.com')
})

test('about page links resolve to named projects and keyboard navigation works', async ({ page }) => {
  for (const [name, id] of [['CompileFlow', 'compileflow'], ['Longo', 'longo'], ['Decito', 'decito']]) {
    await page.goto('/about/')
    await page.getByRole('link', { name, exact: true }).click()
    await expect(page).toHaveURL(new RegExp('/projects/#' + id + '$'))
    await expect(page.locator('article#' + id)).toBeVisible()
    await expect(page.locator('article#' + id)).toHaveAttribute('aria-labelledby', id + '-title')
  }
  await page.goto('/')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('main')).toBeFocused()
})
