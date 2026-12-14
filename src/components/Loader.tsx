import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { useGame } from '../store/gameState'
import { startAudio } from '../audio/AudioEngine'
import { lastSanctuary } from './Reflection'

export function Loader() {
  const progress = useGame((s) => s.load)
  return (
    <div
      className={`loading ${progress === 100 ? 'done' : ''}`}
      role="progressbar"
      aria-label="Loading the void"
      aria-valuenow={progress}
    >
      <span className="point" />
      <span className="label">{progress}%</span>
    </div>
  )
}

export function Intro({ enter }: { enter: () => void }) {
  const { load, phase, reduced, reflection } = useGame()
  const ref = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const button = ref.current!
    if (reduced) return
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const b = button.getBoundingClientRect()
      gsap.to(button, {
        x: (e.clientX - b.left - b.width / 2) * 0.095,
        y: (e.clientY - b.top - b.height / 2) * 0.25,
        duration: 0.44,
        overwrite: true,
      })
    }
    const reset = () => {
      gsap.to(button, { x: 0, y: 0, duration: 0.64, overwrite: true })
    }
    button.addEventListener('pointermove', move)
    button.addEventListener('pointerleave', reset)
    return () => {
      button.removeEventListener('pointermove', move)
      button.removeEventListener('pointerleave', reset)
      gsap.killTweensOf(button)
    }
  }, [reduced])
  return (
    <main
      className={`cover ${load === 100 ? 'ready' : ''} ${phase === 'intro' && reflection === undefined ? '' : 'depart'}`}
      inert={phase !== 'intro' || load < 100 || reflection !== undefined}
    >
      <div className="painting" />
      <div className="breath" />
      <div aria-hidden className="flecks">
        {Array.from({ length: 70 }, (_, i) => (
          <i
            key={i}
            style={{
              left: `${(i * 137.5) % 101}%`,
              top: `${(i * 61.93) % 99}%`,
              animationDelay: `-${i * 0.73}s`,
              animationDuration: `${6 + (i % 9)}s`,
            }}
          />
        ))}
      </div>
      <div className="title">
        <h1>Lantern Choir</h1>
      </div>
      <div className="invitation">
        <button id="enter" ref={ref} className="action label" onClick={enter}>
          Enter the Void
        </button>
      </div>
      <button
        className="reflect-link"
        onClick={() => {
          if (window.AudioContext) startAudio()
          useGame.setState({ reflection: lastSanctuary() })
        }}
      >
        Advent reflections
      </button>
      <div className="phones label flex items-center justify-center gap-3">
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden
        >
          <path d="M3 15v-3a9 9 0 0 1 18 0v3M7 12H5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2zm10 0h2a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2z" />
        </svg>
        Headphones recommended
      </div>
      <footer className="byline">
        Built by NLT143 RESEARCH and{' '}
        <a href="https://x.com/davidtphung" target="_blank" rel="noopener noreferrer">
          @davidtphung
        </a>
      </footer>
    </main>
  )
}
