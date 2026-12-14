import { tuning } from '../config/tuning'
import type { Realm } from '../config/realms'

export class Pitch {
  step = 0
  charge = 0
  resonant = false
  beat = 0
  value = 0
  held = 0
  constructor(public realm: Realm) {}
  get target() {
    return (this.realm.notes[this.step] ?? 0) / 7
  }
  get complete() {
    return this.step >= this.realm.notes.length
  }
  update(time: number, dt: number, held: boolean, value: number) {
    this.beat = 0.5 + 0.5 * Math.cos(time * Math.PI * 1.6)
    this.value = value
    if (!held) {
      this.held = this.charge = 0
      this.resonant = false
      return
    }
    this.held += dt
    this.charge = Math.min(1, this.held / tuning.chargeTime)
    if (Math.abs(value - this.target) > tuning.pitchTolerance) this.resonant = false
    else if (this.charge >= 0.75 && this.beat > 0.45) this.resonant = true
  }
  release() {
    const hit = this.resonant && !this.complete
    if (hit) this.step++
    this.resonant = false
    this.held = this.charge = 0
    return hit
  }
}
