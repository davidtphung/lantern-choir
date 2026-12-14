import { gain, glide, Voice } from './Voice'
import type { Sanctuary } from '../config/advent'

// Two independently breathing voices per register. Chance chooses the entrances,
// never the harmony. The upper voices can rest for an entire phrase.
export class Vigil {
  private singers: Voice[] = []
  private bus
  private timer: number
  private scan?: GainNode
  private phrase = 0
  private next = 0
  private room: Sanctuary
  constructor(
    private ctx: AudioContext,
    output: AudioNode,
    room: Sanctuary,
  ) {
    this.room = room
    this.bus = gain(ctx, output, 0.8)
    for (let i = 0; i < 10; i++) {
      const pan = ctx.createStereoPanner()
      pan.pan.value = (i % 2 ? 1 : -1) * (0.13 + i * 0.061)
      pan.connect(this.bus)
      const voice = new Voice(ctx, pan, room.season.pitches[i >> 1])
      this.singers.push(voice)
    }
    this.move(room)
    this.timer = window.setInterval(() => this.schedule(), 180)
  }
  move(room: Sanctuary) {
    this.room = room
    const t = this.ctx.currentTime
    if (this.scan) {
      this.scan.gain.cancelScheduledValues(t)
      glide(this.scan.gain, 0, t, 0.085)
    }
    this.singers.forEach((v, i) => {
      const level = v.out.gain
      if (typeof level.cancelAndHoldAtTime === 'function') level.cancelAndHoldAtTime(t)
      else {
        const current = level.value
        level.cancelScheduledValues(t)
        level.setValueAtTime(current, t)
      }
      glide(v.out.gain, 0, t, 0.35)
      glide(
        v.source.frequency,
        room.season.pitches[i >> 1] * 2 ** ((room.detune + (i % 2 ? 4 : -4)) / 1200),
        t,
        0.45,
      )
    })
    this.phrase = 0
    this.next = t + 0.12
    this.schedule()
  }
  private schedule() {
    const t = this.ctx.currentTime
    if (t + 0.25 < this.next) return
    const { breath, season } = this.room
    const start = Math.max(t + 0.025, this.next)
    const rest = this.phrase % 4 === 3
    const span = breath * (0.89 + Math.random() * 0.22)
    this.next = start + span + (rest ? 2 + Math.random() * 3 : 0)
    this.singers.forEach((v, i) => {
      if (i > 3 && (rest || Math.random() < 0.26)) return
      const onset = start + i * 0.081 + Math.random() * 0.38
      v.vowel(0.1 + Math.random() * 0.67, onset)
      const level = 0.033 * (1.25 - i * 0.065) * (rest ? 0.52 : 1)
      const envelope = v.out.gain
      envelope.setValueAtTime(0.0001, onset)
      envelope.linearRampToValueAtTime(level, onset + span * (0.24 + Math.random() * 0.16))
      envelope.exponentialRampToValueAtTime(0.0001, start + span * (0.83 + Math.random() * 0.16))
    })
    if (!rest) {
      // A quiet electronic afterimage: two detuned scan tones passing through a narrow band.
      const band = this.ctx.createBiquadFilter()
      band.type = 'bandpass'
      band.Q.value = 3
      const hz = season.pitches[2] * 3
      band.frequency.setValueAtTime(hz * 0.5, start)
      band.frequency.exponentialRampToValueAtTime(hz * 1.7, start + span)
      const env = gain(this.ctx, this.bus)
      this.scan = env
      env.gain.setValueAtTime(0, start)
      env.gain.linearRampToValueAtTime(0.008, start + span * 0.46)
      env.gain.linearRampToValueAtTime(0, start + span)
      band.connect(env)
      for (const offset of [0, 1.25 + Math.random() * 2]) {
        const scan = this.ctx.createOscillator()
        scan.frequency.value = hz + offset
        scan.connect(band)
        scan.start(start)
        scan.stop(start + span)
      }
    }
    this.phrase++
  }
  dispose() {
    clearInterval(this.timer)
    glide(this.bus.gain, 0, this.ctx.currentTime, 0.1)
    window.setTimeout(() => {
      this.singers.forEach((v) => v.dispose())
      this.bus.disconnect()
    }, 600)
  }
}
