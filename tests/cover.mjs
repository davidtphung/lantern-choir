import { chromium } from 'playwright'
import assert from 'node:assert/strict'
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] })
const errors = []
try {
  for (const [width, height, name] of [
    [1440, 900, 'opening'],
    [390, 844, 'phone'],
    [768, 600, 'fallback'],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height },
      hasTouch: name === 'phone',
      reducedMotion: name === 'phone' ? 'reduce' : 'no-preference',
    })
    page.on('pageerror', (e) => errors.push(e.stack))
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text())
    })
    if (name === 'fallback')
      await page.addInitScript(() => {
        HTMLCanvasElement.prototype.getContext = () => null
      })
    await page.goto(process.env.URL || 'http://localhost:4340')
    await page.waitForSelector(name === 'fallback' ? '.fallback' : '.ready', { timeout: 26000 })
    await page.waitForTimeout(1950)
    await page.screenshot({ path: `tests/${name}.jpg`, quality: 91 })
    if (name !== 'fallback') {
      const profile = page.getByRole('link', { name: '@davidtphung' })
      assert.equal(await profile.getAttribute('href'), 'https://x.com/davidtphung')
      await profile.click({ trial: true })
      await page.getByLabel('Open menu').click()
      await page.getByText('Credits', { exact: true }).click()
      assert.equal(
        await page.locator('dialog a.credit').getAttribute('href'),
        'https://x.com/davidtphung',
      )
      await page.getByText('Settings', { exact: true }).click()
      assert.equal(await page.getByLabel('Reduced motion').isChecked(), name === 'phone')
      await page.getByLabel('Reduce flashing').click()
      await page.keyboard.press('Escape')
      await page.waitForSelector('dialog', { state: 'hidden', timeout: 3000 })
      await page.getByLabel('Mute sound').click()
      await page.getByRole('button', { name: 'Unmute sound' }).waitFor()
    }
    console.log(name, 'OK')
    await page.close()
  }
  assert.deepEqual(errors, [])
} finally {
  console.log(errors)
  await browser.close()
}
