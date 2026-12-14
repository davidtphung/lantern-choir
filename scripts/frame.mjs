import sharp from 'sharp'
// Separate the ring and the reflection to make room for live typography.
// The transverse map preserves the circle on both wide and narrow screens.
const {
  data,
  info: { width: w, height: h },
} = await sharp('public/void.webp').removeAlpha().raw().toBuffer({ resolveWithObject: true })
for (const [name, width, height] of [
  ['nave', 2048, 1152],
  ['portrait', 864, 1536],
]) {
  const out = Buffer.alloc(width * height * 3)
  const smooth = (t) => {
    t = Math.min(1, Math.max(0, t))
    return t * t * (3 - 2 * t)
  }
  for (let i = 0; i < width * height; i++) {
    const u = ((i % width) + 0.5) / width - 0.5,
      v = (Math.floor(i / width) + 0.5) / height
    const portrait = name === 'portrait'
    const x = portrait ? u * (0.345 + 0.59 * smooth((Math.abs(u) - 0.329) / 0.29)) : u
    const center = portrait ? 0.28 : 0.302
    const extra = 0.47 - center
    const bend = smooth((v - 0.51) / 0.34)
    const y =
      v +
      (extra + (portrait ? 0.124 * (v - center) : 0)) *
        (1 - bend) *
        (1 - 0.69 * smooth((Math.abs(x) - 0.13) / 0.34))
    const sx = Math.max(0, Math.min(w - 1.01, (0.5 + x) * w)),
      sy = Math.max(0, Math.min(h - 1.01, y * h))
    const a = Math.floor(sx),
      b = Math.floor(sy),
      dx = sx - a,
      dy = sy - b
    for (let k = 0; k < 3; k++) {
      const n = (b * w + a) * 3 + k
      out[i * 3 + k] = Math.round(
        (data[n] * (1 - dx) + data[n + 3] * dx) * (1 - dy) +
          (data[n + w * 3] * (1 - dx) + data[n + w * 3 + 3] * dx) * dy,
      )
    }
  }
  await sharp(out, { raw: { width, height, channels: 3 } })
    .sharpen(0.8)
    .webp({ quality: 92 })
    .toFile(`public/${name}.webp`)
}
