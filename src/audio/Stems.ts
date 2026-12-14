import type * as Tone from 'tone'
import { gain, glide, Voice } from './Voice'
import { realms } from '../config/realms'
import { tuning } from '../config/tuning'
import { beatSeconds, nextBeat } from './Harmony'

export class Stems {
  layers: GainNode[]
  choir: Voice[] = []
  pad: OscillatorNode[] = []
  private next = 0
  private beat = 0
  private pluck?: Tone.PolySynth<Tone.Synth>
  private closed = false
  private roots: number[] = []
  constructor(
    private ctx: AudioContext,
    public index: number,
    god: AudioNode,
    shrine: AudioNode,
    tone: Promise<typeof Tone>,
  ) {
    const { root, stems } = realms[index]
    this.layers = stems.map((_, i) => gain(ctx, i < 2 ? god : shrine))
    this.next = nextBeat(ctx.currentTime + (index === 4 ? 3.6 : 0))
    const voices =
      stems[1] === 'solo' ? [1] : stems[1] === 'chorus' ? [0.5, 1, 1.5, 2, 2.003] : [1, 1.004, 1.5]
    for (const ratio of voices) {
      const v = new Voice(ctx, this.layers[1], root * ratio)
      v.vowel(0.22)
      v.sing(root * ratio, 0.84 / Math.sqrt(voices.length))
      this.choir.push(v)
      this.roots.push(root * ratio)
    }
    for (const ratio of [0.5, 0.502, 1.5]) {
      const osc = ctx.createOscillator()
      osc.frequency.value = root * ratio
      osc.type = stems[0] === 'brass' ? 'triangle' : 'sine'
      osc.connect(this.layers[0])
      osc.start()
      this.pad.push(osc)
    }
    tone.then((T) => {
      if (this.closed) return
      const flute = stems[2] === 'flute'
      this.pluck = new T.PolySynth(T.Synth, {
        oscillator: { type: flute ? 'sine' : 'triangle' },
        envelope: {
          attack: flute ? 0.28 : 0.012,
          decay: 0.45,
          sustain: flute ? 0.66 : 0.15,
          release: 1.94,
        },
      }).connect(this.layers[2])
    })
  }
  update(proximity: number, charge: number, vol: number) {
    const { currentTime: t } = this.ctx,
      { root, stems } = realms[this.index]
    const breath = 0.68 + 0.24 * Math.sin(0.65 * t) + 0.08 * Math.sin(0.24 * t)
    const levels = [
      0.088,
      (0.69 + proximity * 0.47) * breath,
      0.19,
      0.085 * proximity,
      0.09 + charge * 0.16,
    ]
    const resting = this.index === 4 && t < this.next
    this.layers.forEach((l, i) =>
      glide(
        l.gain,
        resting || stems[i] === 'silence' ? 0 : levels[i] * tuning.stems * vol,
        t,
        vol === 0 ? 0.09 : 0.73,
      ),
    )
    if (t + 0.1 < this.next || this.index === 4 || !vol) return
    const start = this.next < t ? nextBeat(t) : this.next
    const step = this.beat++ % 16
    this.next = start + beatSeconds
    if (step % 4 === 0) this.choir.forEach((v) => v.vowel(0.1 + Math.random() * 0.65, start))
    if (Math.random() < 0.36) return
    const arp = [1, 1.5, 2, 2.25, 1.5, 1.3333, 1, 1.5]
    if (step % (stems[2] === 'harp' ? 1 : 4) === 0) {
      const hz = root * arp[(step + Math.floor(this.beat / 16)) % 8]
      this.pluck?.triggerAttackRelease(hz, stems[2] === 'flute' ? 1.55 : 0.52, start, 0.64)
      if (stems[2] === 'flute') this.strike(2, hz * 2.006, start, 0.9, 0.16)
    }
    if (step % 4 === 0) this.strike(3, stems[3] === 'wood' ? 294 : root * 0.42, start, 0.53, 1, true)
    if (step === 6 || step === 13 || (stems[4] === 'bells' && step % 3 === 0)) {
      this.strike(4, root * arp[step % 8] * 3, start, 2, 0.72)
      this.strike(4, root * arp[step % 8] * 6.011, start, 1.25, 0.24)
    }
  }
  answer(hz: number) {
    const t = nextBeat(this.ctx.currentTime, 2)
    this.choir.forEach((v, i) => {
      const onset = t + (beatSeconds / 4) * i
      v.vowel(0.72, onset)
      v.source.frequency.cancelScheduledValues(t)
      glide(v.source.frequency, hz * (i % 2 ? 0.75 : 0.5), onset, 0.34)
      glide(v.source.frequency, this.roots[i], onset + 1.6, 0.6)
    })
  }
  strike(layer: number, hz: number, start: number, length: number, volume: number, drop = false) {
    const osc = this.ctx.createOscillator(),
      env = gain(this.ctx, this.layers[layer])
    osc.frequency.setValueAtTime(hz, start)
    if (drop) osc.frequency.exponentialRampToValueAtTime(hz * 0.54, start + 0.23)
    env.gain.setValueAtTime(0, start)
    env.gain.linearRampToValueAtTime(volume, start + 0.019)
    env.gain.exponentialRampToValueAtTime(0.0001, start + length)
    osc.connect(env)
    osc.start(start)
    osc.stop(start + length + 0.01)
  }
  dispose() {
    this.closed = true
    this.pluck?.dispose()
    this.choir.forEach((v) => v.dispose())
    this.pad.forEach((p) => p.stop())
    this.layers.forEach((l) => l.disconnect())
  }
}
