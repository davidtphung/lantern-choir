import { useEffect, useRef } from 'react'
import { run } from '../game/Canvas'
import { useGame, set } from '../store/gameState'
import { startAudio } from '../audio/AudioEngine'
import { Loader, Intro } from './Loader'
import { Menu } from './Menu'
import { Cursor } from './Cursor'
import { HUD } from './HUD'
import { Reflection } from './Reflection'
export default function Experience() {
  const ref = useRef<HTMLCanvasElement>(null)
  const { phase, error, menu, reduced, reflection } = useGame()
  useEffect(() => {
    if (error) return
    const canvas = ref.current!
    const lost = () =>
      set({ error: 'WebGL 2 is unavailable. Enable hardware acceleration and reload to play.' })
    canvas.addEventListener('webglcontextlost', lost)
    if (!canvas.getContext('webgl2', { powerPreference: 'high-performance' })) {
      lost()
      return
    }
    const dispose = run(canvas)
    return () => {
      canvas.removeEventListener('webglcontextlost', lost)
      dispose()
    }
  }, [error])
  if (error)
    return (
      <main className="fallback">
        <h1>Lantern Choir</h1>
        <p>Drift through five sleeping realms. Sing to wake their gods and gather the last choir.</p>
        <p>{error}</p>
        <button className="action label" onClick={() => location.reload()}>
          Reload
        </button>
      </main>
    )
  return (
    <div className={reduced ? 'reduced' : ''}>
      <canvas
        ref={ref}
        tabIndex={phase === 'intro' ? -1 : 0}
        aria-label="Lantern Choir. Steer with WASD. Hold Space to sing. Use arrows to match pitch. Escape opens the menu."
      />
      <Intro
        enter={() => {
          if (window.AudioContext) startAudio()
          set({ phase: 'drift' })
          ref.current?.focus()
        }}
      />
      {reflection === undefined ? <HUD /> : <Reflection id={reflection} />}
      <div className="bars" aria-hidden />
      {(phase === 'warning' || menu) && <Menu />}
      <Cursor />
      <Loader />
    </div>
  )
}
