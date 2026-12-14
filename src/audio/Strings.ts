import { gain } from './Voice'

// A plucked string has a quick attack, a lingering fundamental, and upper
// partials that decay sooner. Lyre strings are shorter and brighter than harp.
export function pluck(
  ctx: AudioContext,
  output: AudioNode,
  hz: number,
  at: number,
  pan: number,
  lyre: boolean,
) {
  const stereo = ctx.createStereoPanner()
  stereo.pan.value = pan
  stereo.connect(output)
  const partials = lyre ? [1, 0.46, 0.26, 0.14, 0.08] : [1, 0.35, 0.14, 0.046]
  partials.forEach((weight, i) => {
    const end = at + (lyre ? 1.85 : 3.9) / (1 + i * 0.56)
    const osc = ctx.createOscillator(),
      env = gain(ctx, stereo)
    const frequency = hz * (i + 1) * (1 + 0.00028 * i * i)
    osc.frequency.setValueAtTime(frequency * 1.004, at)
    osc.frequency.exponentialRampToValueAtTime(frequency, at + 0.036)
    env.gain.setValueAtTime(0, at)
    env.gain.linearRampToValueAtTime(0.046 * weight, at + (lyre ? 0.006 : 0.013))
    env.gain.exponentialRampToValueAtTime(0.00001, end)
    osc.connect(env)
    osc.start(at)
    osc.stop(end + 0.01)
  })
}
