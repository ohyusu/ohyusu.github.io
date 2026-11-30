import { expect, test } from '@playwright/test'

test('personal site routes, article and RSS work', async ({ page, request }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  for (const path of ['/', '/projects/', '/posts/', '/notes/', '/about/', '/posts/what-makes-infrastructure-embeddable/', '/notes/execution-and-simulation/']) {
    const response = await page.goto(path)
    expect(response?.ok()).toBeTruthy()
    await expect(page.locator('h1')).toBeVisible()
  }
  const rss = await request.get('/rss.xml')
  expect(rss.ok()).toBeTruthy()
  expect(await rss.text()).toContain('what-makes-infrastructure-embeddable')
  expect(errors).toEqual([])
})

test('mobile navigation and content do not overflow', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await expect(page.locator('h1')).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(391)
})
