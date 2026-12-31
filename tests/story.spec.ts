import { test, expect, type Page } from '@playwright/test'
async function fits(page: Page) {
  await expect
    .poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    .toBe(true)
}
test('the complete winter journey', async ({ page }, info) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text())
  })
  page.on('response', (res) => {
    if (res.status() >= 400) errors.push(String(res.status()) + ' ' + res.url())
  })
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  const chapter = async (name: string) => {
    await expect(page.getByRole('main', { name }).locator('h1')).toBeVisible()
    await fits(page)
    await page.evaluate(() => document.fonts.ready)
    await expect(page.locator('main > div').first()).toHaveCSS('opacity', '1')
    await page.screenshot({ path: info.outputPath(name + '.png') })
  }
  await page.goto('/')
  await chapter('Surprise')
  if (info.project.use.reducedMotion === 'reduce')
    expect(await page.locator('.parcel').evaluate((el) => getComputedStyle(el).animationName)).toBe(
      'none',
    )
  const gift = button('Open the gift')
  const audio = page.waitForResponse((r) => r.url().endsWith('/winter.mp3') && r.ok())
  if (info.project.use.hasTouch) await gift.tap()
  else await gift.press('Enter')
  await audio
  await chapter('Celebration')
  await button('Mute music').click()
  await button('Play music').click()
  await button('Mute music').click()
  await button('Back').click()
  await gift.click()
  await expect(button('Play music')).toBeVisible()
  await page.locator('.cta').click()
  await chapter('Letter')
  await button('Open the letter').click()
  await expect(page.locator('.paper')).toBeVisible()
  await fits(page)
  await expect(page.locator('.promise')).toBeAttached()
  await button('Explore our memories').click()
  await chapter('Memories')
  await button('Next photo').click()
  await expect(page.locator('.tabular-nums')).toHaveText('2 / 6')
  await button('Previous photo').click()
  await expect(page.locator('.tabular-nums')).toHaveText('1 / 6')
  await page.locator('.print button').first().click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  const prints = page.locator('.print button')
  await expect(prints).toHaveCount(6)
  if (info.project.use.hasTouch) {
    await dialog.dispatchEvent('touchstart', {
      touches: [{ clientX: 245, clientY: 200, identifier: 0 }],
    })
    await dialog.dispatchEvent('touchend', {
      changedTouches: [{ clientX: 65, clientY: 200, identifier: 0 }],
    })
    await expect(dialog).toContainText('2 / 6')
    await button('Previous').click()
  }
  for (let i = 1; i <= 6; i++) {
    await expect(dialog).toContainText(i + ' / 6')
    const print = prints.nth(i - 1)
    await expect(dialog.locator('.accent')).toHaveText(
      await print.locator('span').last().innerText(),
    )
    if (await print.locator('img').count()) {
      const full = dialog.locator('img')
      await expect(full).toHaveAttribute('alt', (await print.locator('img').getAttribute('alt'))!)
      await full.evaluate((el: HTMLImageElement) => el.decode())
      await expect(full).toHaveCSS('aspect-ratio', 'auto')
      await expect(full).toBeInViewport({ ratio: 0.99 })
    }
    await button('Next').click()
  }
  await page.keyboard.press('ArrowLeft')
  await expect(dialog).toContainText('6 / 6')
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  await button('The little things').click()
  await button('Discover my wishes').click()
  await chapter('Wishes')
  const stars = page.locator('.star')
  await expect(stars).toHaveCount(15)
  const notes = new Set()
  for (let i = 0; i < 15; i++) {
    await stars.nth(i).click()
    await expect(page.locator('.wishText')).toContainText(i + 1 + ' / 15')
    notes.add(await page.locator('.wishText p').innerText())
  }
  expect(notes.size).toBe(15)
  await stars.first().click()
  await expect(page.locator('.wishText')).toContainText('All stars lit')
  await page.reload()
  await expect(page.locator('.wishText')).toContainText('15 / 15')
  await page.locator('.wishes .cta').click()
  await expect(page.locator('#future')).toBeInViewport()
  await button('One last surprise').click()
  await chapter('Finale')
  for (const b of [page.locator('.finale .reading').first(), page.locator('.ending')]) {
    await b.getByRole('button', { name: /Open whenever/ }).click()
    const count = Number((await dialog.locator('[aria-live]').last().innerText()).split('/')[1])
    const messages = new Set()
    for (let i = 0; i < count; i++) {
      messages.add(await dialog.locator('h2').innerText())
      await button('Next').click()
    }
    expect(messages.size).toBe(count)
    await button('Close').click()
  }
  await button('Keep reading').click()
  await expect(page.locator('.lines')).toBeInViewport()
  await button('Read my letter again').click()
  await expect(button('Open the letter')).toBeVisible()
  await page.goBack()
  await button('Revisit our memories').click()
  await expect(button('Next photo')).toBeVisible()
  await page.goBack()
  await button('Replay the magic').click()
  await expect(gift).toBeEnabled()
  expect(await page.evaluate(() => sessionStorage.getItem('stars'))).toBeNull()
  expect(errors).toEqual([])
})
test('deep links work across refresh and browser navigation', async ({ page }) => {
  await page.goto('/#finale')
  await page.reload()
  await expect(page.locator('.ending')).toBeVisible()
  await expect(page.locator('.floating .snapshot').first()).toHaveCSS('aspect-ratio', '1.06 / 1')
  for (const scene of ['Wishes', 'Memories', 'Letter', 'Celebration', 'Surprise']) {
    await page.getByRole('button', { name: 'Back', exact: true }).click()
    await expect(page.getByRole('main', { name: scene }).locator('h1')).toBeVisible()
    await fits(page)
  }
})
