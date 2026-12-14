import * as T from 'three'
import { realms } from '../config/realms'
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
  private satellites = new T.Group()
  private energy = { value: 0 }
  private clock = { value: 0 }
  constructor() {
    super()
    const gold = new T.MeshBasicMaterial({ color: 0xdb9d4a })
    this.add(this.satellites)
    for (const realm of realms.slice(0, 4)) {
      const lamp = new T.Group()
      const glass = new T.Mesh(
        new T.CylinderGeometry(0.031, 0.026, 0.096, 6),
        new T.MeshBasicMaterial({ color: new T.Color(realm.light).multiplyScalar(2.5) }),
      )
      lamp.add(glass, glow(realm.light, 0.38))
      for (const sign of [-1, 1]) {
        const cap = new T.Mesh(new T.ConeGeometry(0.05, 0.066, 6), gold)
        cap.scale.y = sign
        cap.position.y = sign * 0.078
        lamp.add(cap)
      }
      lamp.visible = false
      this.satellites.add(lamp)
    }
    const seeds = new T.BufferGeometry()
    seeds.setAttribute(
      'position',
      new T.Float32BufferAttribute(
        Array.from({ length: 420 }, () => Math.random()),
        3,
      ),
    )
    const sparks = new T.Points(
      seeds,
      new T.ShaderMaterial({
        uniforms: { energy: this.energy, clock: this.clock },
        transparent: true,
        blending: T.AdditiveBlending,
        depthWrite: false,
        vertexShader: `uniform float energy,clock;varying float life;
        void main(){
          float f=fract(position.y+clock*(.5+position.z*.46));
          float a=position.x*6.283+clock*1.5+f*3.;
          float r=(.105+position.z*.27)*(.55+energy*.6)*(1.-.44*f);
          vec3 p=vec3(r*cos(a),f*(.4+.74*energy)-.2,r*sin(a));
          life=sin(f*3.14159)*smoothstep(position.z*.82,position.z*.82+.18,energy);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
          gl_PointSize=1.+life*4.;
        }`,
        fragmentShader: `varying float life;void main(){
        float d=length(gl_PointCoord-.5);
        gl_FragColor=vec4(1.8,.84,.16,life*(1.-smoothstep(.045,.49,d)));
      }`,
      }),
    )
    this.add(sparks)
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
  ensemble(awake: number, energy: number, beat: number, time: number, still: boolean) {
    this.energy.value = energy
    this.clock.value = still ? 0 : time
    this.satellites.quaternion.copy(this.quaternion).invert()
    this.satellites.children.forEach((lamp, i) => {
      lamp.visible = Boolean(awake & (1 << i))
      const side = i % 2 === 0 ? -1 : 1
      const rise = i < 2 ? -0.17 : 0.16
      lamp.position.set(
        side * (0.31 + energy * 0.072),
        rise + (still ? 0 : 0.046 * Math.sin(time * 1.6 + i)),
        0.1,
      )
      lamp.scale.setScalar(0.84 + (still ? 0 : beat * 0.17) + energy * 0.2)
    })
  }
  update(time: number, offset: T.Vector2, aspect: number, charge: number, blend = 0, beat = 0) {
    this.position.set(
      offset.x * Math.min(0.96, aspect * 1.3),
      -0.79 + 0.33 * offset.y + 0.044 * Math.sin(time * 2),
      -3.4,
    )
    this.rotation.set(0, time * 0.54, -offset.x * 0.17)
    this.aura.scale.setScalar(1.08 + charge * 0.86 + beat * (0.25 + blend * 0.62))
    this.aura.material.color.setRGB(1, 0.29 + blend * 0.42, 0.03 + blend * 0.38)
  }
}
