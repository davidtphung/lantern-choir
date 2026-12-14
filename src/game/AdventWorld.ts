import * as T from 'three'
import { address, columns, rows, count, sanctuary, wrap } from '../config/advent'
import { glow } from './Player'
import { batch } from './Architecture'
import sky from '../shaders/void.glsl'
import type { Tunnel } from './Tunnel'

// The 40 × 25 grid wraps. Only the 7 × 7 neighbourhood owns GPU instances.
export class AdventWorld extends T.Scene {
  private observer = new T.PerspectiveCamera(55, 1, 0.1, 133)
  private location = new T.Vector2()
  private target = new T.Vector2()
  private sites = Array.from({ length: count }, (_, id) => sanctuary(id))
  private place = this.sites[0]
  private neighbourhood = new T.Group()
  private centre = new T.Vector2()
  private flame = glow('#ffba56', 4.6)
  private core = glow('#fff5c0', 1.2)
  private sun = new T.PointLight(0xffd08b, 60, 15)
  private night = new T.Color()
  private haze = new T.Color()
  private t = 0
  private voidMaterial = new T.ShaderMaterial({
    depthWrite: false,
    side: T.BackSide,
    uniforms: { night: { value: this.night }, haze: { value: this.haze }, time: { value: 0 } },
    vertexShader:
      'varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: sky,
  })
  constructor(id: number) {
    super()
    this.place = this.sites[id]
    this.location.set(this.place.x, this.place.z)
    this.target.copy(this.location)
    this.night.set(this.place.season.night)
    this.haze.set(this.place.season.haze)
    this.fog = new T.FogExp2(this.haze, 0.033)
    this.add(new T.Mesh(new T.SphereGeometry(118, 32, 24), this.voidMaterial))
    this.add(this.neighbourhood)
    this.populate()
    this.sun.position.set(0, 4, 1)
    this.flame.position.set(0, 3.6, 0.2)
    this.core.position.copy(this.flame.position)
    this.add(this.flame, this.core, this.sun, new T.HemisphereLight(0xdce7ff, 0x664444, 1.6))
    const points = new T.BufferGeometry()
    points.setAttribute(
      'position',
      new T.Float32BufferAttribute(
        Array.from({ length: 6000 }, () => Math.random() * 60 - 30),
        3,
      ),
    )
    this.add(
      new T.Points(
        points,
        new T.PointsMaterial({ size: 0.028, color: '#ffe7ad', transparent: true, opacity: 0.77 }),
      ),
    )
  }
  private populate() {
    for (const mesh of this.neighbourhood.children) {
      if (mesh instanceof T.InstancedMesh) {
        mesh.geometry.dispose()
        mesh.material.dispose()
        mesh.dispose()
      }
    }
    this.neighbourhood.clear()
    this.centre.copy(this.location).round()
    const pillars: number[][] = [],
      hoops: number[][] = [],
      lights: number[][] = [],
      colors: T.Color[] = []
    for (let dx = -3; dx <= 3; dx++)
      for (let dz = -3; dz <= 3; dz++) {
        const s = this.sites[address(this.centre.x + dx, this.centre.y + dz)]
        colors.push(new T.Color(s.season.light))
        const x = dx * 18,
          z = dz * 18
        const radius = s.radius
        for (let i = 0; i < s.pillars; i++) {
          const theta = Math.PI * (0.09 + (0.82 * i) / (s.pillars - 1))
          const h = s.height * (0.52 + 0.46 * Math.sin(theta) + 0.18 * Math.sin(i * 2 + s.spin))
          const width = 0.21 + 0.07 * Math.cos(i + s.spin)
          pillars.push([
            x + radius * Math.cos(theta),
            h / 2 - 1,
            z - radius * Math.sin(theta),
            width,
            h,
            width,
            0,
            s.spin,
          ])
        }
        for (const r of [1.33, 1.4, 1.92 + s.incline]) {
          hoops.push([x, 3.6, z, r, r, r, s.spin, s.incline, s.incline * 0.4])
        }
        lights.push([x, 3.6, z, 0.1, 0.42, 0.1, 0, s.spin])
      }
    batch(
      this.neighbourhood,
      new T.CylinderGeometry(0.4, 1, 1, 6),
      new T.MeshStandardMaterial({ color: '#25304a', roughness: 0.51 }),
      pillars,
    )
    const rings = batch(
      this.neighbourhood,
      new T.TorusGeometry(1, 0.007, 4, 80),
      new T.MeshBasicMaterial(),
      hoops,
    )
    const sparks = batch(
      this.neighbourhood,
      new T.OctahedronGeometry(),
      new T.MeshBasicMaterial(),
      lights,
    )
    colors.forEach((light, id) => {
      for (let i = 0; i < 3; i++) rings.setColorAt(id * 3 + i, light)
      sparks.setColorAt(id, light.multiplyScalar(3))
    })
  }
  draw(renderer: T.WebGLRenderer, fx: Tunnel, id: number, dt: number, reduced: boolean, energy: number) {
    if (this.place.id !== id) {
      this.place = this.sites[id]
      this.target.x += wrap(this.place.x - this.target.x + columns / 2, columns) - columns / 2
      this.target.y += wrap(this.place.z - this.target.y + rows / 2, rows) - rows / 2
      if (this.location.distanceTo(this.target) > 2) this.location.copy(this.target)
    }
    const a = reduced ? 1 : 1 - Math.exp(-dt * 3.7)
    this.location.lerp(this.target, a)
    if (this.location.distanceTo(this.centre) > 0.71) this.populate()
    this.neighbourhood.position.set(
      (this.centre.x - this.location.x) * 18,
      0,
      (this.centre.y - this.location.y) * 18,
    )
    const { season, breath } = this.place
    this.haze.lerp(new T.Color(season.haze), a)
    this.night.lerp(new T.Color(season.night), a)
    if (this.fog) this.fog.color.copy(this.haze)
    this.t += reduced ? 0 : dt
    const swell = 0.5 + 0.5 * Math.sin((this.t * Math.PI * 2) / breath)
    this.flame.material.color.set(season.light)
    this.flame.scale.setScalar(
      (4 + swell + energy) * Math.max(0, 1 - this.target.distanceTo(this.location)),
    )
    this.core.visible = this.flame.scale.x > 2
    this.voidMaterial.uniforms.time.value = this.t
    this.observer.aspect = innerWidth / innerHeight
    // The next row's tallest colonnades can start at z=12. Widen the lens
    // on phones instead of backing the eye into a neighbouring sanctuary.
    this.observer.fov = 60 + Math.max(0, 1 - this.observer.aspect) * 15
    this.observer.updateProjectionMatrix()
    this.observer.position.set(0.42 * Math.sin(this.t * 0.14), 1.9, 11)
    this.observer.lookAt(0, 0.7, 0)
    fx.uniforms.time.value = this.t
    fx.render(renderer, this, this.observer)
  }
}
