import { chromium } from 'playwright'
import assert from 'node:assert/strict'
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] })
const page = await browser.newPage({ viewport: { width: 480, height: 640 }, reducedMotion: 'reduce' })
const errors = []
page.on('pageerror', (e) => errors.push(e.stack))
page.on('console', (m) => {
  if (m.type() === 'error') errors.push(m.text())
})
try {
  await page.goto(process.env.URL || 'http://localhost:4340')
  await page.waitForSelector('.ready')
  await page.keyboard.press('Tab')
  await page.keyboard.press('Enter')
  await page.waitForSelector('canvas[data-phase=drift]')
  await page.keyboard.press('Space')
  await page.waitForTimeout(400)
  assert.equal(await page.locator('canvas').getAttribute('data-step'), '0')
  for (const steps of [0, 2]) {
    await page.keyboard.down('Space')
    for (let i = 0; i < steps; i++) await page.keyboard.press('ArrowUp')
    await page.waitForSelector('canvas[data-resonant=true]', { timeout: 10000 })
    await page.keyboard.up('Space')
  }
  await page.getByText('Continue', { exact: true }).focus()
  await page.keyboard.press('Enter')
  await page.waitForSelector('canvas[data-phase=warp]')
  await page.waitForSelector('canvas[data-realm="1"][data-phase=drift]')
  await page.keyboard.press('Escape')
  await page.getByRole('button', { name: /Ash Nave/ }).click({ timeout: 5000 })
  await page.waitForSelector('canvas[data-realm="0"][data-phase=drift]')
  assert.deepEqual(errors, [])
  console.log('Keyboard notes, short tap, reduced warp and realm selection passed')
} finally {
  console.log(errors)
  await browser.close()
}
