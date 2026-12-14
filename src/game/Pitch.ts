import { tuning } from '../config/tuning'
import type { Realm } from '../config/realms'
import { beatSeconds } from '../audio/Harmony'

export class Pitch {
  step = 0
  charge = 0
  resonant = false
  beat = 0
  value = 0
  held = 0
  blend = 0
  flight = 0
  energy = 0
  private lockTime = 0
  get powered() {
    return this.energy >= 1
  }
  get sounding() {
    return this.resonant ? this.target : this.value
  }
  constructor(public realm: Realm) {}
  get target() {
    return (this.realm.notes[this.step] ?? 0) / 7
  }
  get complete() {
    return this.step >= this.realm.notes.length
  }
  update(time: number, dt: number, held: boolean, value: number) {
    this.beat = 0.5 + 0.5 * Math.cos((time * Math.PI) / beatSeconds)
    this.blend += (Number(this.resonant && held) - this.blend) * (1 - Math.exp(-6 * dt))
    this.value = value
    if (!held || this.flight > 0) {
      this.held = this.charge = 0
      this.resonant = false
      this.energy = 0
      return
    }
    this.held += dt
    this.charge = Math.min(1, this.held / tuning.chargeTime)
    if (Math.abs(value - this.target) > tuning.pitchTolerance * (this.resonant ? 1.12 : 1))
      this.resonant = false
    else if (!this.resonant && this.charge >= 0.75 && this.beat > 0.45) {
      this.resonant = true
      this.lockTime = time
    }
    this.energy = this.resonant ? Math.min(1, (time - this.lockTime) / (beatSeconds * 2)) : 0
  }
  release() {
    const hit = this.resonant && !this.complete && !this.flight
    if (hit) this.flight = beatSeconds
    this.resonant = false
    this.energy = 0
    this.held = this.charge = 0
    return hit
  }
  advanceWave(dt: number) {
    if (this.flight <= 0) return false
    this.flight = Math.max(0, this.flight - dt)
    if (this.flight > 0) return false
    this.step++
    return true
  }
}
