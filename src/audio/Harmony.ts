import { gain, glide, Voice } from './Voice'
import type { Pitch } from '../game/Pitch'
import { pluck } from './Strings'
import { Organ } from './Organ'

export const beatSeconds = 60 / 96
export const noteHz = (pitch: number) => 293.6648 * 2 ** ((pitch * 7) / 12)
export function nextBeat(time: number, division = 1) {
  const step = beatSeconds / division
  return Math.ceil((time + 0.025) / step) * step
}

// Thirds stay in D major with a borrowed C natural. The other two voices
// double the root and fifth below the Cantor, leaving the melody exposed.
function third(pitch: number) {
  return [-2, 0, 5].includes(Math.round(pitch * 7)) ? 5 / 4 : 6 / 5
}

export class Harmony {
  private voices: Voice[]
  private guide: Voice
  private previousLock = false
  private next = 0
  private step = 0
  private colour = 0.5
  private lockedAt = 0
  private lastVowel = -1
  private string = -1
  private pluckedAt = -1
  private organ: Organ

  constructor(
    private ctx: AudioContext,
    private mix: AudioNode,
    shrine: AudioNode,
  ) {
    this.guide = new Voice(ctx, shrine, 293.6648)
    this.organ = new Organ(ctx, mix)
    this.guide.vowel(0.35)
    this.voices = [-0.65, 0.25, 0.68].map((x) => {
      const pan = ctx.createStereoPanner()
      pan.pan.value = x
      pan.connect(mix)
      return new Voice(ctx, pan, 220)
    })
  }

  update(pitch: Pitch, x: number, active: boolean, lyre: boolean, final: boolean) {
    const now = this.ctx.currentTime
    const locked = active && pitch.resonant
    const hz = noteHz(pitch.target)
    if (locked || final) this.organ.play(hz, pitch.energy, pitch.beat, final)
    else if (this.previousLock || !active) this.organ.rest()
    // Sound the actual pitch the player is seeking, fading it into their voice.
    this.guide.sing(
      hz,
      active &&
        !pitch.complete &&
        !locked &&
        !pitch.flight &&
        (pitch.realm.notes.length > 1 || pitch.held > 0)
        ? (0.015 + 0.067 * pitch.beat ** 3) * (1 - 0.45 * pitch.charge)
        : 0,
    )
    if (locked && !this.previousLock) {
      this.lockedAt = now
      this.step = 0
      this.next = nextBeat(now, 2)
    }
    this.previousLock = locked
    if (!locked) {
      this.string = -1
      this.voices.forEach((v) => glide(v.out.gain, 0, now, 0.18))
      return
    }
    this.colour = (x + 1) * 0.5
    const intervals = [0.5, 0.75, third(pitch.target)]
    if (lyre) {
      const string = Math.min(4, Math.floor(this.colour * 5))
      if (string !== this.string && now - this.pluckedAt > 0.085) {
        this.string = string
        this.pluckedAt = now
        pluck(
          this.ctx,
          this.mix,
          hz * [0.75, 1, intervals[2], 1.5, 2][string],
          now + 0.01,
          (string - 2) * 0.36,
          true,
        )
      }
    }
    const age = now - this.lockedAt
    const changeVowel = Math.abs(this.lastVowel - this.colour) > 0.025
    this.voices.forEach((v, i) => {
      const entrance = Math.min(1, Math.max(0, (age - i * 0.21) / 0.48))
      const weight = [0.95 - 0.55 * this.colour, 0.73, 0.23 + 0.64 * this.colour][i]
      v.sing(hz * intervals[i], entrance * weight * (0.057 + pitch.beat * 0.013))
      if (changeVowel) v.vowel(0.08 + this.colour * 0.88)
    })
    if (changeVowel) this.lastVowel = this.colour
    if (this.next < now) this.next = nextBeat(now, 2)
    if (now + 0.12 >= this.next) {
      const partial = [1, 1.5, 2, intervals[2], 1.5, 0.75, intervals[2], 2][this.step++ % 8]
      this.tone(hz * partial, this.next, 0.023, this.colour)
      this.next += beatSeconds * (this.colour > 0.72 ? 0.5 : this.colour < 0.28 ? 2 : 1)
    }
  }

  release(hz: number, held: number, powered: boolean) {
    this.silence()
    const start = nextBeat(this.ctx.currentTime, 2)
    if (powered) {
      const strings = [0.5, 0.75, 1, 1.5, 2, 3]
      if (this.colour < 0.5) strings.reverse()
      strings.forEach((ratio, i) =>
        pluck(this.ctx, this.mix, hz * ratio, start + (i * beatSeconds) / 8, (i - 2.5) * 0.27, false),
      )
      return
    }
    const notes = this.colour < 0.5 ? [1, 0.75, 0.5, 1] : [1, 1.5, 2, 3]
    const length = Math.min(4, 1 + Math.floor(held / beatSeconds))
    for (let i = 0; i < length; i++) {
      this.tone(hz * notes[i], start + (i * beatSeconds) / 2, 0.047 / (1 + i * 0.5), this.colour)
    }
  }

  // A short FM envelope turns the same chord from a soft pipe to struck glass.
  private tone(hz: number, at: number, level: number, colour: number) {
    const ctx = this.ctx
    const carrier = ctx.createOscillator(),
      modulator = ctx.createOscillator()
    const depth = ctx.createGain(),
      env = gain(ctx, this.mix)
    const pan = ctx.createStereoPanner()
    pan.pan.value = colour * 1.5 - 0.75
    carrier.frequency.value = hz
    modulator.frequency.value = hz * (colour > 0.6 ? 3.003 : 2)
    depth.gain.setValueAtTime(hz * (0.02 + colour ** 2 * 0.85), at)
    depth.gain.exponentialRampToValueAtTime(0.01, at + 0.54)
    modulator.connect(depth).connect(carrier.frequency)
    carrier.connect(pan).connect(env)
    env.gain.setValueAtTime(0, at)
    env.gain.linearRampToValueAtTime(level, at + 0.1 - 0.085 * colour)
    env.gain.exponentialRampToValueAtTime(0.00001, at + 2.4)
    for (const osc of [carrier, modulator]) {
      osc.start(at)
      osc.stop(at + 2.41)
    }
  }

  silence() {
    this.previousLock = false
    this.organ.rest()
    for (const v of [this.guide, ...this.voices]) glide(v.out.gain, 0, this.ctx.currentTime, 0.12)
  }
  dispose() {
    this.organ.dispose()
    this.guide.dispose()
    this.voices.forEach((v) => v.dispose())
  }
}
