import { useEffect, useRef, useState } from 'react'
import { address, count, sanctuary, seasons, wrap } from '../config/advent'
import { audio } from '../audio/AudioEngine'
import { Vigil } from '../audio/Vigil'
import { set, useGame } from '../store/gameState'

const bookmark = 'lantern-choir:advent'
export function lastSanctuary() {
  try {
    const id = Number(localStorage.getItem(bookmark))
    if (Number.isInteger(id) && id >= 0 && id < count) return id
  } catch {
    /* Private browsing can disable storage. */
  }
  return 0
}

export function Reflection({ id }: { id: number }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const music = useRef<Vigil | undefined>(undefined)
  const { muted, volume } = useGame()
  const [mode, choose] = useState('Prayer')
  const site = sanctuary(id)
  const close = () => {
    set({ reflection: undefined })
    requestAnimationFrame(() => document.querySelector<HTMLButtonElement>('.reflect-link')?.focus())
  }
  const travel = (to: number) => set({ reflection: wrap(to, count) })
  useEffect(() => {
    const el = dialog.current!
    el.showModal()
    return () => {
      el.close()
      music.current?.dispose()
      music.current = undefined
    }
  }, [])
  useEffect(() => {
    const room = sanctuary(id)
    if (music.current) music.current.move(room)
    else if (audio) music.current = new Vigil(audio.ctx, audio.mix, room)
    try {
      localStorage.setItem(bookmark, String(id))
    } catch {
      /* Session only. */
    }
  }, [id])
  return (
    <dialog
      className="vigil"
      aria-label="Advent reflections"
      ref={dialog}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onKeyDown={(e) => {
        if (e.target instanceof HTMLInputElement) return
        const { x, z } = site
        const target: Record<string, number> = {
          ArrowRight: address(x + 1, z),
          ArrowLeft: address(x - 1, z),
          ArrowUp: address(x, z - 1),
          ArrowDown: address(x, z + 1),
        }
        if (e.key in target) {
          e.preventDefault()
          travel(target[e.key])
        }
      }}
    >
      <div className="vigil-top">
        <button onClick={close}>← Lantern Choir</button>
        <div className="flex items-center gap-3">
          <button aria-pressed={muted} onClick={() => set({ muted: !muted })}>
            {muted ? 'Unmute' : 'Mute'}
          </button>
          <input
            aria-label="Choir volume"
            type="range"
            min="0"
            max="1"
            step=".01"
            value={volume}
            onChange={(e) => set({ volume: +e.target.value, muted: false })}
          />
        </div>
      </div>
      <section className="contemplation">
        <div className="label">Advent · Week {site.region + 1}</div>
        <nav aria-label="Advent themes">
          {seasons.map((s, i) => (
            <button
              key={s.name}
              aria-pressed={site.region === i}
              onClick={() => travel(i * 250 + (id % 250))}
            >
              {s.name}
            </button>
          ))}
        </nav>
        <div aria-live="polite" aria-atomic="true">
          <p key={`${id}:${mode}`}>
            {mode === 'Prayer' ? site.prayer : mode === 'Reflection' ? site.question : ''}
          </p>
        </div>
        <nav aria-label="Practice">
          {['Prayer', 'Reflection', 'Listen'].map((m) => (
            <button key={m} aria-pressed={mode === m} onClick={() => choose(m)}>
              {m}
            </button>
          ))}
        </nav>
        <div className="wayfinder">
          <button aria-label="Previous sanctuary" onClick={() => travel(id - 1)}>
            ←
          </button>
          <span>
            Sanctuary {id + 1} / {count}
          </span>
          <button aria-label="Next sanctuary" onClick={() => travel(id + 1)}>
            →
          </button>
        </div>
      </section>
    </dialog>
  )
}
