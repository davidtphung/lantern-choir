import { MeshoptEncoder } from 'meshoptimizer'
import { write, createDefaultContainer, VK_FORMAT_R8_UNORM } from 'ktx-parse'
import { mkdirSync, writeFileSync } from 'node:fs'
mkdirSync('public', { recursive: true })
await MeshoptEncoder.ready
let seed = 431
const random = () => (seed = (16807 * seed) % 2147483647) / 2147483647
const k = createDefaultContainer()
Object.assign(k, { pixelHeight: 128, pixelWidth: 128, vkFormat: VK_FORMAT_R8_UNORM, levelCount: 1 })
Object.assign(k.dataFormatDescriptor[0], {
  colorModel: 1,
  transferFunction: 1,
  bytesPlane: [1, 0, 0, 0, 0, 0, 0, 0],
  samples: [
    {
      bitOffset: 0,
      bitLength: 7,
      channelType: 0,
      samplePosition: [0, 0, 0, 0],
      sampleLower: 0,
      sampleUpper: 255,
    },
  ],
})
k.levels.push({
  levelData: Uint8Array.from({ length: 16384 }, () => random() * 256),
  uncompressedByteLength: 16384,
})
writeFileSync('public/grain.ktx2', write(k))
for (let n = 0; n < 5; n++) {
  const parts = []
  const shard = (...args) => parts.push(...args.map((x) => Math.round(x * 512)))
  // An ellipsoid mask over a ribbed bell-shaped mantle.
  for (let i = 0; i < 620; i++) {
    const a = i * 2.39996,
      t = random(),
      head = i < 170
    const r = head ? 0.86 * Math.sqrt(1 - (t * 2 - 1) ** 2) : 0.46 + 1.8 * t + 0.36 * Math.sin(7 * t)
    shard(
      Math.cos(a) * r,
      head ? 4.45 + t * 2.25 : 4.4 - t * 4.6,
      Math.sin(a) * r * 0.76,
      head ? 0.11 : 0.145,
      head ? 0.39 : 0.6 + random() * 0.83,
      head ? 0 : Math.cos(a) * 0.34,
    )
  }
  for (const sign of [-1, 1]) {
    for (let i = 0; i < 156; i++) {
      const t = i / 156,
        b = t * 3.14
      const [x, y, l, angle] = [
        [1 + 4 * t, 3 + 3 * t * t, 0.45 + 1.7 * t, -0.3 - t * 0.35],
        [1 + 3.6 * Math.sin(b), 4.6 + 3.1 * Math.cos(b), 0.74 + random(), b],
        [
          0.55 + 3 * t,
          5.5 + t * 3 + Math.sin(b * 5) * 0.5,
          random() * 1.46,
          -0.4 + Math.sin(b * 7) * 0.6,
        ],
        [4.1 * Math.sin(b), 4.2 + 4.1 * Math.cos(b), 1 + random() * 1.67, b],
        [1.5 + t, 4 + Math.cos(6 * b) * 2.6, 0.24 + random() * 0.5, 0.15],
      ][n]
      shard(sign * x, y, random() - 0.9, 0.066, l, -sign * angle)
    }
    for (let i = 0; i < 13; i++)
      shard(sign * i * 0.08, 6.3 + i * 0.035, 0, 0.06, 0.52 + random() * 0.81, -sign * i * 0.043)
  }
  const data = new Int16Array(parts)
  writeFileSync(
    `public/${n}.meshopt`,
    MeshoptEncoder.encodeVertexBuffer(new Uint8Array(data.buffer), data.length / 6, 12),
  )
}
