import { chromium } from 'playwright'
import assert from 'node:assert/strict'
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] })
const page = await browser.newPage({ viewport: { width: 720, height: 450 } })
const errors = []
page.on('pageerror', (e) => errors.push(e.stack))
page.on('console', (m) => {
  if (m.type() === 'error') errors.push(m.text())
})
try {
  await page.addInitScript(() => {
    window.samples = 0
    window.contexts = 0
    window.AudioContext = class extends AudioContext {
      constructor(...args) {
        super(...args)
        window.contexts++
      }
    }
    const read = AnalyserNode.prototype.getByteFrequencyData
    AnalyserNode.prototype.getByteFrequencyData = function (data) {
      read.call(this, data)
      window.samples = Math.max(window.samples, ...data)
    }
  })
  await page.goto(process.env.URL || 'http://localhost:4340')
  await page.waitForSelector('canvas', { timeout: 12000 })
  assert.equal(await page.evaluate(() => window.contexts), 0)
  await page.getByRole('button', { name: 'Enter the Void' }).click()
  await page.waitForSelector('canvas[data-phase=drift]')
  const start = await page.screenshot({ type: 'jpeg' })
  await page.mouse.move(580, 200)
  await page.keyboard.down('KeyD')
  await page.waitForTimeout(550)
  await page.keyboard.up('KeyD')
  assert(!start.equals(await page.screenshot({ path: 'tests/scene.jpg', type: 'jpeg' })))
  console.log('WebGL rendered; input dispatched')
  async function sing(note) {
    await page.mouse.move(360, 265)
    await page.mouse.down()
    await page.mouse.move(360, 265 - (108 * note) / 7)
    await page.waitForSelector('canvas[data-resonant=true]', { timeout: 8000 })
    await page.mouse.up()
  }
  await sing(0)
  assert(await page.evaluate(() => window.samples > 0))
  console.log('No context before Enter, FFT signal after singing')
  await sing(2)
  await page.getByText('Continue', { exact: true }).click({ timeout: 6000 })
  console.log('Ash Nave awakened')
  await page.waitForSelector('canvas[data-phase=warp]')
  await page.waitForSelector('canvas[data-realm="1"]', { timeout: 45000 })
  await page.screenshot({ path: 'tests/tunnel.jpg' })
  await page.waitForSelector('canvas[data-phase=drift]')
  console.log('Warp to Glass Sea complete')
  for (const [i, notes] of [[-2, 2, 4], [2, 0, -2], [-2, 2, 5, 0], [0]].entries()) {
    await page.screenshot({ path: `tests/realm${i + 1}.jpg` })
    for (const note of notes) await sing(note)
    if (i < 3)
      await page.waitForSelector(`canvas[data-phase=drift][data-realm="${i + 2}"]`, { timeout: 45000 })
    console.log(`Realm ${i + 2} awakened`)
  }
  await page.waitForSelector('canvas[data-phase=choir]')
  await page.waitForTimeout(5300)
  await page.screenshot({ path: 'tests/choir.jpg' })
  await page.getByRole('button', { name: 'Explore' }).click()
  await page.waitForSelector('canvas[data-phase=explore]')
  await page.keyboard.down('Shift')
  await page.keyboard.down('w')
  await page.waitForTimeout(650)
  await page.keyboard.up('w')
  await page.keyboard.up('Shift')
  console.log('Free flight and boost dispatched')
  assert.deepEqual(errors, [])
} finally {
  console.log(errors)
  await browser.close()
}
