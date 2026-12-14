import { useEffect, useRef } from 'react'
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const cursor = ref.current!
    const events = new AbortController(),
      opts = { signal: events.signal }
    function update(e: PointerEvent) {
      if (e.pointerType !== 'mouse') return
      const el = e.target as HTMLElement
      cursor.style.display = el.closest('dialog') ? 'none' : 'block'
      cursor.style.transform = `translate3d(${e.clientX}px,${e.clientY}px,0)`
      cursor.className = el.closest('button') ? 'hovering' : e.buttons ? 'holding' : ''
    }
    for (const name of ['pointermove', 'pointerdown', 'pointerup'] as const)
      window.addEventListener(name, update, opts)
    document.documentElement.addEventListener(
      'pointerleave',
      () => {
        cursor.style.display = 'none'
      },
      opts,
    )
    return () => events.abort()
  }, [])
  return <div ref={ref} id="cursor" aria-hidden />
}
