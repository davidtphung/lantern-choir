import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { audio } from '../audio/AudioEngine'
import { realms } from '../config/realms'
import { useGame, set, get } from '../store/gameState'
gsap.registerPlugin(ScrollTrigger)

function focusScene() {
  document.querySelector('canvas')?.focus({ preventScroll: true })
}
export function Menu() {
  const state = useGame(),
    warning = state.phase === 'warning'
  const ref = useRef<HTMLDialogElement>(null),
    content = useRef<HTMLDivElement>(null)
  const [notice, say] = useState('')
  const [page, select] = useState('Journey')
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  useEffect(() => {
    const wrapper = ref.current!,
      inner = content.current!
    wrapper.scrollTop = 0
    if (state.reduced) return
    const lenis = new Lenis({ wrapper, content: inner, autoRaf: true })
    const trigger = ScrollTrigger.create({
      scroller: wrapper,
      start: 0,
      end: 'max',
      onUpdate: (e) => wrapper.style.setProperty('--scrolled', String(e.progress)),
    })
    lenis.on('scroll', ScrollTrigger.update)
    return () => {
      trigger.kill()
      lenis.destroy()
    }
  }, [page, state.reduced])
  const close = () => {
    set({ menu: false })
    if (get().phase !== 'intro') focusScene()
  }
  const settings = (
    <>
      <label>
        Reduce flashing
        <input
          type="checkbox"
          checked={state.gentle}
          onChange={(e) => set({ gentle: e.target.checked })}
        />
      </label>
      <label>
        Reduced motion
        <input
          type="checkbox"
          checked={state.reduced}
          onChange={(e) => set({ reduced: e.target.checked })}
        />
      </label>
    </>
  )
  return (
    <dialog
      ref={ref}
      aria-label={warning ? 'Light sensitivity warning' : 'Journey menu'}
      onCancel={(e) => {
        e.preventDefault()
        if (!warning) close()
      }}
      onClick={(e) => {
        if (e.target === ref.current && !warning) close()
      }}
    >
      <div ref={content} className="panel">
        {warning ? (
          <>
            <img className="mx-auto w-8" src="./sigil.svg" alt="" />
            <h2 className="text-center">Before the crossing</h2>
            <p>
              Warp includes flashing light, shifting patterns and rapid movement. Choose reduced motion
              for a gentle fade without flashes.
            </p>
            {settings}
            <button
              className="action label mx-auto block mt-8"
              onClick={() => {
                set({ warned: true, phase: 'warp' })
                focusScene()
              }}
            >
              Continue
            </button>
          </>
        ) : (
          <>
            <div className="flex items-center justify-between">
              <h2>Lantern Choir</h2>
              <button className="round" aria-label="Close menu" onClick={close}>
                ✕
              </button>
            </div>
            <nav className="flex gap-5 mb-6" aria-label="Menu sections">
              {['Journey', 'Settings', 'Credits'].map((tab) => (
                <button
                  key={tab}
                  className="label py-3"
                  aria-pressed={tab === page}
                  onClick={() => select(tab)}
                >
                  {tab}
                </button>
              ))}
            </nav>
            {page === 'Journey' && (
              <>
                <p>
                  Hold the screen or Space. Match the diamond by sliding up or down, or tap ↑ / ↓.
                  Release in harmony to send a wave. Fill the wave counter to advance.
                </p>
                <p>
                  Hold two extra beats for the Worship Harp (Psalm 33:2). After Ash Nave, sweep sideways
                  or hold ← / → in harmony to play the lyre. Collect four companion lamps along the way.
                </p>
                {realms.map((r, i) => {
                  const locked = i > 0 && !(state.awake & (1 << (i - 1)))
                  return (
                    <button
                      className="choice w-full"
                      key={r.name}
                      disabled={locked}
                      onClick={() => {
                        if (state.phase === 'intro') document.getElementById('enter')?.click()
                        else set({ destination: i, phase: 'drift' })
                        close()
                      }}
                    >
                      <span>{r.name}</span>
                      <small>
                        {locked
                          ? 'Sleeping'
                          : i === state.realm && state.phase !== 'intro'
                            ? 'Restart'
                            : 'Enter'}
                      </small>
                    </button>
                  )
                })}
              </>
            )}
            {page === 'Settings' && (
              <>
                <label>
                  Volume
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step=".01"
                    value={state.volume}
                    onChange={(e) => set({ volume: +e.target.value, muted: false })}
                  />
                </label>
                <label>
                  Quality
                  <select
                    value={state.quality}
                    onChange={(e) => set({ quality: e.target.value as typeof state.quality })}
                  >
                    {['Auto', 'High', 'Low'].map((q) => (
                      <option key={q}>{q}</option>
                    ))}
                  </select>
                </label>
                {settings}
                <label>
                  Microphone pitch
                  <input
                    type="checkbox"
                    disabled={!audio}
                    checked={state.mic}
                    onChange={async (e) => {
                      say('')
                      try {
                        await audio?.microphone(e.target.checked)
                      } catch {
                        say('Microphone unavailable. Pointer and keyboard still work.')
                      }
                    }}
                  />
                </label>
                <p role="status" className="mt-5">
                  {notice ||
                    (!audio
                      ? 'Enter the Void to enable microphone input.'
                      : 'Optional: hold and hum the indicated note. Audio stays on this device. Headphones prevent feedback.')}
                </p>
              </>
            )}
            {page === 'Credits' && (
              <>
                <p>
                  Built by NLT143 RESEARCH and{' '}
                  <a
                    className="credit"
                    href="https://x.com/davidtphung"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    @davidtphung
                  </a>
                </p>
                <p>
                  A musical pilgrimage in five movements. Each colossus is made of 958 individual shards.
                  Each voice is synthesized in your browser.
                </p>
                <p>
                  Built with Three.js, Web Audio and Tone.js. Original AI-assisted cover artwork. Type
                  set in Plus Jakarta Sans.
                </p>
              </>
            )}
          </>
        )}
      </div>
    </dialog>
  )
}
