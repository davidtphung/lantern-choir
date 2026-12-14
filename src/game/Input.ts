import { MathUtils, Vector2 } from 'three'
import Lenis from 'lenis'
import { get, set } from '../store/gameState'

export class Input {
  target = new Vector2()
  keys = new Set<string>()
  held = false
  pitch = 0
  private startY = 0
  private controller = new AbortController()
  private lenis: Lenis
  get boost() {
    return this.playing && (this.keys.has('ShiftLeft') || this.keys.has('ShiftRight'))
  }
  get playing() {
    return !get().menu && ['explore', 'drift'].includes(get().phase)
  }
  reset() {
    this.keys.clear()
    this.held = false
    this.pitch = 0
    this.target.set(0, 0)
  }
  constructor(canvas: HTMLCanvasElement, release: () => void) {
    const opts = { signal: this.controller.signal }
    const end = () => {
      if (this.held && this.playing) release()
      this.held = false
    }
    const move = (e: PointerEvent) => {
      if (!this.playing || !e.isPrimary) return
      this.target.set((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2)
      if (this.held)
        this.pitch = MathUtils.clamp(
          (this.startY - e.clientY) / Math.min(165, innerHeight * 0.24),
          -1,
          1,
        )
    }
    canvas.addEventListener('pointermove', move, opts)
    canvas.addEventListener(
      'pointerdown',
      (e) => {
        if (!this.playing || !e.isPrimary || e.button !== 0) return
        canvas.focus({ preventScroll: true })
        canvas.setPointerCapture(e.pointerId)
        this.held = true
        this.startY = e.clientY
        move(e)
      },
      opts,
    )
    canvas.addEventListener('pointerup', end, opts)
    canvas.addEventListener('pointercancel', () => this.reset(), opts)
    window.addEventListener('blur', () => this.reset(), opts)
    window.addEventListener(
      'keydown',
      (e) => {
        if (get().reflection !== undefined) return
        if (
          e.code === 'Escape' &&
          !e.repeat &&
          !get().menu &&
          get().load === 100 &&
          !['warp', 'warning'].includes(get().phase)
        ) {
          e.preventDefault()
          this.reset()
          set({ menu: true })
          return
        }
        if (
          !this.playing ||
          (e.target instanceof HTMLElement && e.target.closest('button,input,select'))
        )
          return
        this.keys.add(e.code)
        if (this.held && ['ArrowUp', 'ArrowDown'].includes(e.code)) {
          this.pitch = MathUtils.clamp(this.pitch + (e.code === 'ArrowUp' ? 1 : -1) / 7, -1, 1)
        }
        if (e.code === 'Space') {
          e.preventDefault()
          if (!e.repeat) {
            this.held = true
            this.pitch = 0
            this.startY = ((1 - this.target.y) * innerHeight) / 2
          }
        }
      },
      opts,
    )
    window.addEventListener(
      'keyup',
      (e) => {
        this.keys.delete(e.code)
        if (e.code === 'Space') end()
      },
      opts,
    )
    this.lenis = new Lenis({
      eventsTarget: canvas,
      virtualScroll: ({ deltaY, event }) => {
        if (this.playing && event.type === 'wheel')
          this.pitch = MathUtils.clamp(this.pitch - deltaY * 0.002, -1, 1)
        return false
      },
    })
  }
  tick(dt: number) {
    this.lenis.raf(performance.now())
    const down = (a: string, b: string) => Number(this.keys.has(a) || this.keys.has(b))
    const dy = down('KeyW', 'ArrowUp') - down('KeyS', 'ArrowDown')
    const dx = down('KeyD', 'ArrowRight') - down('KeyA', 'ArrowLeft')
    if (get().phase !== 'explore') {
      this.target.x = MathUtils.clamp(this.target.x + dx * dt * 1.2, -1, 1)
      this.target.y = MathUtils.clamp(this.target.y + dy * dt, -1, 1)
    }
    if (this.held)
      this.pitch = MathUtils.clamp(
        this.pitch + (Number(this.keys.has('KeyW')) - Number(this.keys.has('KeyS'))) * dt * 0.82,
        -1,
        1,
      )
  }
  dispose() {
    this.controller.abort()
    this.lenis.destroy()
  }
}
