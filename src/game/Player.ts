import * as T from 'three'
export function glow(color: string, size: number) {
  const map = document.createElement('canvas')
  map.height = map.width = 128
  const ctx = map.getContext('2d')!,
    g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  for (const [i, a] of [1, 0.41, 0.16, 0.07, 0.026, 0].entries())
    g.addColorStop(i / 5, `rgba(255,255,255,${a})`)
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 128, 128)
  const s = new T.Sprite(
    new T.SpriteMaterial({
      map: new T.CanvasTexture(map),
      color,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
    }),
  )
  s.scale.setScalar(size)
  return s
}
export class Player extends T.Group {
  aura = glow('#ff932f', 1.45)
  constructor() {
    super()
    const gold = new T.MeshBasicMaterial({ color: 0xdb9d4a })
    const core = new T.Mesh(
      new T.CylinderGeometry(0.069, 0.062, 0.22, 6),
      new T.MeshBasicMaterial({ color: new T.Color(4, 2.6, 0.85) }),
    )
    this.add(this.aura, core)
    for (const side of [-1, 1]) {
      const cap = new T.Mesh(new T.ConeGeometry(0.105, 0.114, 6), gold)
      cap.position.y = 0.16 * side
      cap.scale.y = side
      this.add(cap)
      const trim = new T.Mesh(new T.TorusGeometry(0.09, 0.008, 6, 24), gold)
      trim.position.y = side * 0.109
      trim.rotation.x = 1.57
      this.add(trim)
      const bead = new T.Mesh(new T.OctahedronGeometry(0.024), gold)
      bead.scale.y = 2
      bead.position.y = side * 0.24
      this.add(bead)
    }
    for (let i = 0; i < 6; i++) {
      const rib = new T.Mesh(new T.CylinderGeometry(0.005, 0.006, 0.22, 4), gold)
      rib.position.set(Math.cos((i * Math.PI) / 3) * 0.072, 0, Math.sin((i * Math.PI) / 3) * 0.072)
      this.add(rib)
    }
  }
  update(time: number, offset: T.Vector2, aspect: number, charge: number) {
    this.position.set(
      offset.x * Math.min(0.96, aspect * 1.3),
      -0.79 + 0.33 * offset.y + 0.044 * Math.sin(time * 2),
      -3.4,
    )
    this.rotation.set(0, time * 0.54, -offset.x * 0.17)
    this.aura.scale.setScalar(1.27 + charge * 1.35 + 0.13 * Math.sin(time * 3))
  }
}
