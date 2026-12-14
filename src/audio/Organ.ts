import { gain, glide } from './Voice'

// The ranks share a wind chest. Open the swell slowly, retain air between
// notes, and leave the exposed vocal in The Quiet alone until the lock.
export class Organ {
  private ranks: { osc: OscillatorNode; level: GainNode; ratio: number }[] = []
  private swell
  private wind
  private output
  private last = 0
  constructor(
    private ctx: AudioContext,
    mix: AudioNode,
  ) {
    this.output = gain(ctx, mix)
    this.swell = ctx.createBiquadFilter()
    this.swell.type = 'lowpass'
    this.swell.frequency.value = 470
    this.swell.connect(this.output)
    const flute = ctx.createPeriodicWave(
      new Float32Array(7),
      new Float32Array([0, 1, 0.18, 0.24, 0.055, 0.036, 0.02]),
    )
    const principal = ctx.createPeriodicWave(
      new Float32Array(9),
      new Float32Array([0, 1, 0.54, 0.29, 0.19, 0.09, 0.05, 0.024, 0.018]),
    )
    for (const [i, ratio] of [0.25, 0.5, 0.75, 1, 1.501, 2].entries()) {
      const osc = ctx.createOscillator()
      osc.setPeriodicWave(i === 1 || i === 3 ? principal : flute)
      osc.frequency.value = 293.6648 * ratio
      const pan = ctx.createStereoPanner()
      pan.pan.value = [0, -0.25, 0.37, -0.43, 0.62, -0.6][i]
      pan.connect(this.swell)
      const level = gain(ctx, pan)
      osc.connect(level)
      osc.start()
      this.ranks.push({ osc, level, ratio })
    }
    const air = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate)
    const samples = air.getChannelData(0)
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1
    this.wind = ctx.createBufferSource()
    this.wind.buffer = air
    this.wind.loop = true
    const pipe = ctx.createBiquadFilter()
    pipe.type = 'bandpass'
    pipe.frequency.value = 940
    pipe.Q.value = 1.8
    this.wind.connect(pipe).connect(gain(ctx, this.swell, 0.004))
    this.wind.start()
  }
  play(hz: number, energy: number, beat: number, final: boolean) {
    const t = this.ctx.currentTime
    const strength = final ? 0.55 : energy
    glide(this.output.gain, 0.48 + 0.14 * beat, t, 0.32)
    glide(this.swell.frequency, 420 + 2350 * strength, t, 0.29)
    this.ranks.forEach(({ osc, level, ratio }, i) => {
      if (hz !== this.last) glide(osc.frequency, hz * ratio, t, 0.052)
      const open = Math.min(1, Math.max(0, (strength - 0.125 * i) * 3.2))
      glide(level.gain, [0.095, 0.085, 0.053, 0.041, 0.026, 0.016][i] * open, t, 0.19 + i * 0.032)
    })
    this.last = hz
  }
  rest() {
    glide(this.output.gain, 0, this.ctx.currentTime, 0.32)
  }
  dispose() {
    this.ranks.forEach((r) => r.osc.stop())
    this.wind.stop()
    this.output.disconnect()
  }
}
