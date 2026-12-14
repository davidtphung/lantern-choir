import { chromium } from 'playwright'
import assert from 'node:assert/strict'
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] })
const errors = []
try {
  const p = await browser.newPage({ viewport: { width: 1160, height: 768 } })
  p.on('pageerror', (e) => errors.push(e.stack))
  p.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  await p.addInitScript(() => {
    window.peak = 0
    const read = AnalyserNode.prototype.getByteFrequencyData
    AnalyserNode.prototype.getByteFrequencyData = function (data) {
      read.call(this, data)
      window.peak = Math.max(window.peak, ...data)
    }
  })
  await p.goto(process.env.URL || 'http://localhost:4340')
  await p.waitForSelector('.ready')
  const button = (name) => p.getByRole('button', { name, exact: true })
  await button('Advent reflections').click()
  await p.waitForTimeout(2700)
  assert(await p.evaluate(() => window.peak > 15))
  await p.screenshot({ path: 'tests/prayer.jpg', quality: 90 })
  await button('Previous sanctuary').click()
  await p.getByText('Sanctuary 1000 / 1000', { exact: true }).waitFor()
  await button('Next sanctuary').click()
  await button('Joy').click()
  await button('Reflection').click()
  await p.keyboard.press('ArrowRight')
  await p.getByText('Sanctuary 502 / 1000', { exact: true }).waitFor()
  await p.setViewportSize({ width: 390, height: 844 })
  await p.waitForTimeout(1800)
  await p.screenshot({ path: 'tests/meditation.jpg' })
  await button('Listen').click()
  assert.equal(await p.locator('.contemplation p').textContent(), '')
  await p.keyboard.press('Escape')
  await p.waitForSelector('dialog', { state: 'hidden' })
  await button('Advent reflections').click()
  await p.getByText('Sanctuary 502 / 1000', { exact: true }).waitFor()
  await p.keyboard.press('Escape')
  await button('Enter the Void').click()
  await p.waitForSelector('canvas[data-phase=drift]')
  console.log('Choir FFT, prayer, reflection, listen, wrap, travel, bookmark and game handoff passed')
  assert.deepEqual(errors, [])
} finally {
  console.log(errors)
  await browser.close()
}
