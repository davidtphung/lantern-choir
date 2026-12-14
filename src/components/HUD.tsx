import { useGame, set } from '../store/gameState'
import { realms } from '../config/realms'
import type { Pitch } from '../game/Pitch'
import { tuning } from '../config/tuning'

const names: Record<number, string> = { 0: 'D', 2: 'E', 4: 'F♯', 5: 'G', '-2': 'C' }
export function updateGauge(canvas: HTMLCanvasElement, p: Pitch, x: number, y: number) {
  const meter = document.getElementById('gauge')
  if (!meter) return
  meter.style.transform = `translate3d(${x}px,${y}px,0)`
  meter.style.setProperty('--side', x > innerWidth - 85 ? '-65px' : '65px')
  meter.style.setProperty('--charge', `${p.charge * 360}deg`)
  meter.style.setProperty('--target', `${-p.target * 48}px`)
  meter.style.setProperty('--note', `${-p.value * 48}px`)
  meter.style.setProperty('--beat', String(0.4 + p.beat * 0.6))
  meter.classList.toggle('locked', p.resonant)
  meter.classList.toggle('singing', p.charge > 0)
  canvas.classList.toggle('singing', p.charge > 0)
  const hint = document.getElementById('hint')
  if (!hint || p.complete) return
  const delta = p.target - p.value
  const dir = delta > 0 ? 'up' : 'down'
  const action = !p.held
    ? 'Hold Space or press and hold to sing'
    : p.resonant
      ? 'In tune  ·  Release to sing'
      : Math.abs(delta) > tuning.pitchTolerance
        ? `Slide ${dir} or use ${delta > 0 ? '↑' : '↓'}`
        : 'Hold steady through the beat'
  const text = `${names[p.realm.notes[p.step]]}  ·  ${action}`
  if (hint.textContent !== text) hint.textContent = text
}

export function HUD() {
  const { phase, realm, muted, load, menu, awake } = useGame()
  const intro = phase === 'intro',
    quiet = realm === 4 && !intro
  const show = phase !== 'warp' && phase !== 'warning' && !menu && load === 100
  return (
    <div className={`hud ${show ? '' : 'hidden-ui'} ${quiet ? 'ink' : ''}`} inert={!show}>
      <header className="absolute flex items-center justify-between">
        {intro ? (
          <img src="./sigil.svg" className="mark" alt="" />
        ) : (
          <div className="realm" aria-live="polite">
            <div className="label">{realms[realm].name}</div>
            <div className="steps flex justify-between" aria-label={`Realm ${realm + 1} of five`}>
              {realms.map((r, i) => (
                <i key={r.name} className={i === realm ? 'current' : awake & (1 << i) ? 'lit' : ''} />
              ))}
            </div>
          </div>
        )}
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            className="round"
            onClick={(e) => {
              set({ muted: !muted })
              e.currentTarget.blur()
            }}
            aria-label={muted ? 'Unmute sound' : 'Mute sound'}
            aria-pressed={muted}
          >
            <svg
              viewBox="0 0 26 26"
              aria-hidden
              width="24"
              height="24"
              stroke="currentColor"
              strokeWidth="1.55"
              strokeLinecap="round"
            >
              {[5, 12, 20, 9, 15, 6].map((h, i) => (
                <path key={i} d={`M${3 + i * 4} ${13 - (muted ? 1 : h / 2)}v${muted ? 2 : h}`} />
              ))}
              {muted && <path d="m4 4 18 18" />}
            </svg>
          </button>
          <button className="round" aria-label="Open menu" onClick={() => set({ menu: true })}>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.4"
              aria-hidden
            >
              <path d="M2 9h20M2 15h20" />
            </svg>
          </button>
        </div>
      </header>
      {phase === 'drift' && (
        <>
          <div key={realm} className="arrival">
            <div className="label">Realm {['I', 'II', 'III', 'IV', 'V'][realm]}</div>
            <h2>{realms[realm].name}</h2>
          </div>
          <div id="gauge" aria-hidden>
            <div className="arc" />
            <div className="rail">
              <i />
              <b />
            </div>
          </div>
          <div className="message">
            <span id="hint" role="status" />
          </div>
        </>
      )}
      {phase === 'choir' && (
        <div className="ending text-center">
          <h2>The Choir Awakes</h2>
          <button
            className="action label"
            onClick={() => {
              set({ phase: 'explore' })
              document.querySelector('canvas')?.focus()
            }}
          >
            Explore
          </button>
        </div>
      )}
      {phase === 'explore' && (
        <div className="message">Explore · WASD to fly · Q / E to descend or rise · Shift to boost</div>
      )}
    </div>
  )
}
