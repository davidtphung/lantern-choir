import { Spectrum, fundamental } from './Analyser'
import { gain, glide, Voice } from './Voice'
import { Stems } from './Stems'
import { get, set, useGame } from '../store/gameState'
import { tuning } from '../config/tuning'
import { realms } from '../config/realms'
import type { Vector3 } from 'three'
import type { Pitch } from '../game/Pitch'
import { Harmony, noteHz } from './Harmony'

export class AudioEngine {
  ctx = new AudioContext()
  spectrum = new Spectrum(this.ctx)
  master = gain(this.ctx, this.ctx.destination)
  mix = gain(this.ctx, this.spectrum.node, 1)
  singer = new Voice(this.ctx, this.mix, 220)
  god = this.panner()
  shrine = this.panner()
  harmony = new Harmony(this.ctx, this.mix, this.shrine)
  tone = import('tone').then((T) => {
    T.setContext(new T.Context(this.ctx))
    return T
  })
  stems?: Stems
  chorus: Voice[] = []
  private previous = 0
  private mic?: MediaStreamAudioSourceNode
  private analyser = this.ctx.createAnalyser()
  private waveform = new Float32Array(2048)
  private lastSample = 0
  private detected?: number
  private unsubscribe
  private request = 0
  constructor() {
    const c = this.ctx
    void c.resume()
    const limit = c.createDynamicsCompressor()
    limit.threshold.value = -14
    limit.ratio.value = 5
    this.spectrum.node.connect(limit).connect(this.master)
    const space = c.createConvolver(),
      impulse = c.createBuffer(2, c.sampleRate * 4, c.sampleRate)
    for (let i = 0; i < 2; i++) {
      const samples = impulse.getChannelData(i)
      for (let j = 0; j < samples.length; j++)
        samples[j] = (Math.random() * 2 - 1) * (1 - j / samples.length) ** 3
    }
    space.buffer = impulse
    this.mix.connect(space).connect(gain(c, this.spectrum.node, 0.47))
    const apply = () => glide(this.master.gain, get().muted ? 0 : get().volume, c.currentTime, 0.04)
    apply()
    this.unsubscribe = useGame.subscribe(apply)
  }
  panner() {
    const p = this.ctx.createPanner()
    p.panningModel = 'HRTF'
    p.refDistance = 7
    p.rolloffFactor = 0.44
    p.connect(this.mix)
    return p
  }
  async microphone(on: boolean) {
    const request = ++this.request
    this.mic?.mediaStream.getTracks().forEach((t) => t.stop())
    this.mic?.disconnect()
    this.mic = undefined
    this.detected = undefined
    set({ mic: false })
    if (!on) return
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, autoGainControl: false },
    })
    if (request !== this.request) {
      stream.getTracks().forEach((t) => t.stop())
      return
    }
    this.mic = this.ctx.createMediaStreamSource(stream)
    this.mic.connect(this.analyser)
    set({ mic: true })
  }
  pitch(fallback: number) {
    if (!this.mic) return fallback
    if (this.ctx.currentTime - this.lastSample > 0.05) {
      this.lastSample = this.ctx.currentTime
      this.analyser.getFloatTimeDomainData(this.waveform)
      const hz = fundamental(this.waveform, this.ctx.sampleRate)
      const semitones = 12 * Math.log2(hz / 293.66)
      this.detected = hz ? (semitones - 12 * Math.round(semitones / 12)) / 7 : undefined
    }
    return this.detected ?? fallback
  }
  sweep() {
    const c = this.ctx,
      t = c.currentTime,
      s = tuning.warpDuration / 8.5
    const low = c.createBiquadFilter()
    low.frequency.setValueAtTime(85, t)
    low.frequency.exponentialRampToValueAtTime(11200, t + 4.7 * s)
    low.connect(this.mix)
    const noise = c.createBuffer(1, Math.ceil(2 * s * c.sampleRate), c.sampleRate)
    const data = noise.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (i / data.length) ** 3
    const rev = c.createBufferSource()
    rev.buffer = noise
    rev.connect(gain(c, low, tuning.warp * 0.8))
    rev.start(t)
    for (const [from, to, start, end, peak, type] of [
      [55, 880, 0.44, 5, 0.3, 'sawtooth'],
      [112, 31, 2, 4.5, 1.5, 'sine'],
      [146, 587, 1.2, 5.4, 0.38, 'triangle'],
    ] as const) {
      const osc = c.createOscillator(),
        env = gain(c, low)
      const a = t + start * s,
        b = t + end * s
      osc.type = type
      osc.frequency.setValueAtTime(from, a)
      osc.frequency.exponentialRampToValueAtTime(to, b)
      env.gain.setValueAtTime(0.00001, a)
      env.gain.exponentialRampToValueAtTime(tuning.warp * peak, from > to ? a + 0.035 : b - 0.8)
      env.gain.exponentialRampToValueAtTime(0.00001, b)
      osc.connect(env)
      osc.start(a)
      osc.stop(b)
    }
  }
  update(index: number, position: Vector3, warp: number, pitch: Pitch, steering: number) {
    const t = this.ctx.currentTime,
      final = get().phase === 'choir'
    if (this.stems?.index !== index) {
      this.stems?.dispose()
      this.stems = new Stems(this.ctx, index, this.god, this.shrine, this.tone)
      this.stems.strike(1, realms[index].root * 2, t + 0.25, 4, 0.66)
    }
    if (warp > 0 && this.previous === 0) this.sweep()
    this.previous = warp
    for (const p of [this.god, this.shrine]) {
      glide(p.positionX, -position.x, t)
      glide(p.positionY, 3.5 - position.y, t)
      glide(p.positionZ, -position.z + (p === this.god ? 0 : 3), t)
    }
    const volume = warp > 0 && warp < 5 ? 0 : final ? 0.3 : 1
    this.stems.update(Math.max(0, 1 - position.z / 36), pitch.charge, volume * (1 - pitch.blend * 0.58))
    this.singer.sing(noteHz(pitch.sounding), pitch.charge * tuning.voice)
    this.harmony.update(
      pitch,
      steering,
      get().phase === 'drift' || get().phase === 'explore',
      Boolean(get().awake & 1),
      final,
    )
    if (final && !this.chorus.length) {
      realms.forEach((r, i) => {
        if (!(get().awake & (1 << i))) return
        const p = this.panner()
        p.positionX.value = (i - 2) * 2
        p.positionZ.value = -5
        const voice = new Voice(this.ctx, p, r.root)
        glide(voice.out.gain, 0.052, t + i * 0.72, 1.2)
        this.chorus.push(voice)
      })
    } else if (!final && this.chorus.length) {
      this.harmony.silence()
      this.chorus.forEach((v) => v.dispose())
      this.chorus = []
    }
    return this.spectrum.sample()
  }
  release(note: number, hit: boolean, held: number, powered: boolean) {
    const hz = noteHz(note)
    if (hit) {
      this.stems?.answer(hz)
      this.harmony.release(hz, held, powered)
    } else this.stems?.strike(1, hz, this.ctx.currentTime, 0.8, 0.42)
    this.singer.sing(hz, 0)
  }
  dispose() {
    void this.microphone(false)
    this.unsubscribe()
    this.stems?.dispose()
    this.harmony.dispose()
    this.singer.dispose()
    this.chorus.forEach((v) => v.dispose())
    void this.ctx.close()
  }
}
export let audio: AudioEngine | undefined
export function startAudio() {
  audio ??= new AudioEngine()
}
export function stopAudio() {
  audio?.dispose()
  audio = undefined
}
