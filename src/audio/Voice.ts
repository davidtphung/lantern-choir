export function gain(ctx: AudioContext, to: AudioNode, value = 0) {
  const node = ctx.createGain()
  node.gain.value = value
  node.connect(to)
  return node
}
export function glide(param: AudioParam, value: number, t: number, s = 0.08) {
  param.setTargetAtTime(value, t, s)
}
export class Voice {
  source
  out
  private vibrato
  private bands: BiquadFilterNode[] = []
  constructor(
    private ctx: AudioContext,
    to: AudioNode,
    frequency: number,
  ) {
    this.source = ctx.createOscillator()
    this.source.type = 'sawtooth'
    this.source.frequency.value = frequency
    this.vibrato = ctx.createOscillator()
    this.vibrato.frequency.value = 4.3 + Math.random() * 1.15
    const depth = ctx.createGain()
    depth.gain.value = 4 + Math.random() * 4
    this.vibrato.connect(depth).connect(this.source.detune)
    this.vibrato.start()
    this.out = gain(ctx, to)
    const warmth = ctx.createBiquadFilter()
    warmth.type = 'lowpass'
    warmth.frequency.value = 530
    this.source.connect(warmth).connect(gain(ctx, this.out, 0.23))
    for (const [hz, q, amplitude] of [
      [620, 4, 1],
      [1080, 6, 0.5],
      [2470, 11, 0.24],
    ]) {
      const band = ctx.createBiquadFilter()
      band.type = 'bandpass'
      band.frequency.value = hz
      band.Q.value = q
      this.bands.push(band)
      this.source.connect(band).connect(gain(ctx, this.out, amplitude))
    }
    this.source.start()
  }
  vowel(open: number, at = this.ctx.currentTime) {
    // Rounded “oo” opens towards “ah”; preserve the fundamental below the vowel filters.
    const formants = [340 + open * 450, 790 + open * 390, 2230 + open * 370]
    this.bands.forEach((b, i) => glide(b.frequency, formants[i], at, 0.65))
  }
  sing(hz: number, level: number) {
    const t = this.ctx.currentTime
    glide(this.source.frequency, hz, t, 0.045)
    glide(this.out.gain, level, t, 0.13)
  }
  dispose() {
    this.source.stop()
    this.vibrato.stop()
    this.out.disconnect()
  }
}
