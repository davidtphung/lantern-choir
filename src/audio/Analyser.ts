import { Vector3 } from 'three'

// Normalized autocorrelation; choose the first strong peak to reject octaves.
export function fundamental(x: Float32Array, rate: number) {
  let power = 0
  for (const v of x) power += v * v
  if (power / x.length < 0.00012) return 0
  let last = 0,
    climbing = false
  for (let lag = Math.floor(rate / 650); lag < Math.min(x.length / 2, rate / 75); lag++) {
    let xy = 0,
      xx = 0,
      yy = 0
    for (let i = 0; i < x.length - lag; i += 2) {
      const a = x[i],
        b = x[i + lag]
      xy += a * b
      xx += a * a
      yy += b * b
    }
    const s = xy / Math.sqrt(xx * yy + 1e-9)
    if (climbing && s < last && last > 0.72) return rate / (lag - 1)
    climbing = s > last
    last = s
  }
  return 0
}
export class Spectrum {
  node
  bands = new Vector3()
  private bins = new Uint8Array(512)
  constructor(ctx: AudioContext) {
    this.node = ctx.createAnalyser()
    this.node.fftSize = 1024
    this.node.smoothingTimeConstant = 0.86
  }
  sample() {
    this.node.getByteFrequencyData(this.bins)
    const avg = (lo: number, hi: number) => {
      let total = 0
      for (let i = lo; i < hi; i++) total += this.bins[i]
      return Math.min(1, total / (hi - lo) / 175)
    }
    return this.bands.set(avg(1, 5), avg(5, 24), avg(24, 94))
  }
}
