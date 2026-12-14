import * as T from 'three'
import { realms } from '../config/realms'
import { tuning } from '../config/tuning'
import { God } from './Gods'
import { Pitch } from './Pitch'
import pulse from '../shaders/pulse.glsl'
import nave from '../shaders/nave.glsl'
import { beatSeconds } from '../audio/Harmony'
import { batch, sea, orchard, throne, doorway } from './Architecture'
import { Quiet } from './Quiet'
function basilica(root: T.Group) {
  const pillars: number[][] = [],
    ribs: number[][] = [],
    lights: number[][] = []
  for (let i = 0; i < 12; i++)
    for (const side of [-1, 1]) {
      const x = side * (7 + Math.sin(i)),
        z = 32 - i * 5
      const h = i % 4 === 1 ? 4 : 13
      pillars.push([x, h / 2, z, 0.8, h, 0.8], [x, 0.7, z, 1.28, 1.4, 1.28])
      for (let k = 0; k < 10; k++) {
        const a = (k * Math.PI) / 5
        pillars.push([x + Math.sin(a) * 0.86, h / 2, z + Math.cos(a) * 0.86, 0.14, h, 0.14])
      }
      for (const y of [1.4, 1.6, h - 1, h - 0.7, h]) pillars.push([x, y, z, 1.12, 0.15, 1.12])
      for (let j = 0; j < 8; j++) {
        const t = (j + 0.5) / 8
        if (h > 5)
          ribs.push([x * (1 - t * t), h + 8 * t, z, 0.52, 1.45 + 1.2 * t, 0.84, Math.atan((x * t) / 4)])
        lights.push([
          x - side * (1.4 + Math.random()),
          Math.random() * 0.65,
          z + Math.random() * 2,
          0.034,
          0.16,
          0.034,
        ])
      }
    }
  const stone = new T.MeshStandardMaterial({ color: '#243049', roughness: 0.55 })
  batch(root, new T.CylinderGeometry(1, 1, 1, 10), stone, pillars)
  batch(root, new T.BoxGeometry(), stone, ribs)
  batch(
    root,
    new T.OctahedronGeometry(),
    new T.MeshBasicMaterial({ color: new T.Color(4, 1.3, 0.2) }),
    lights,
  )
  const stairs = Array.from({ length: 10 }, (_, i) => [
    0,
    -i * 0.093,
    -1,
    3.6 + i * 0.44,
    0.12,
    3.6 + i * 0.44,
  ])
  batch(root, new T.CylinderGeometry(1, 1, 1, 16), stone, stairs)
}
function particles(index: number) {
  const count = tuning.particles,
    positions = Float32Array.from(
      { length: count * 3 },
      (_, i) => (Math.random() - 0.5) * [43, 21, 56][i % 3],
    )
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.BufferAttribute(positions, 3))
  return new T.Points(
    g,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: index === 4 ? T.NormalBlending : T.AdditiveBlending,
      uniforms: {
        time: { value: 0 },
        kind: { value: index },
        light: { value: new T.Color(realms[index].light) },
      },
      vertexShader: `uniform float time,kind;varying float life;
    void main(){
      vec3 p=position;
      p.x+=sin(time*.55+p.z+p.y)*.75;
      p.y=mod(p.y+time*(kind==4.?-.32:.5),21.)-2.;
      p.z+=11.;
      vec4 v=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*v;
      life=(.62+.38*sin(time*2.+p.z))*smoothstep(0.,3.,-v.z);
      gl_PointSize=clamp((kind==2.?125.:37.)/max(1.,-v.z),1.,14.);
    }`,
      fragmentShader: `varying float life;uniform vec3 light;uniform float kind,time;
    void main(){
      vec2 p=gl_PointCoord-.5;
      float d=length(p);
      if(kind==2.)d=length(vec2((abs(p.x)-.18)*1.42,p.y+abs(p.x)*.74))*1.58;
      if(kind==1.)d=abs(p.x)*2.+abs(p.y);
      if(kind==3.)d=length(p*vec2(3.,1.));
      gl_FragColor=vec4(light*1.8,life*(1.-smoothstep(.05,.5,d)));
    }`,
    }),
  )
}
export class World extends T.Group {
  god: God
  motes
  pitch
  ripple
  shrine = new T.Group()
  wave = new T.PointLight(0xffb65a, 0, 24)
  age = 10
  strength = 0
  water?: ReturnType<typeof sea>
  singers: God[] = []
  finale = 0
  sanctuary?: Quiet
  private accord = { value: 0 }
  private delivering = false
  constructor(
    public index: number,
    data: Float32Array,
  ) {
    super()
    const r = realms[index]
    this.god = new God(index, data)
    this.pitch = new Pitch(r)
    this.motes = particles(index)
    if (index === 0) basilica(this)
    if (index === 1) this.water = sea(this)
    if (index === 2) orchard(this)
    if (index === 3) throne(this)
    if (index === 4) {
      doorway(this)
      this.sanctuary = new Quiet()
      this.add(this.sanctuary)
    }
    const sun = new T.DirectionalLight(r.light, 2.1)
    sun.position.set(-3, 6, -4)
    this.add(this.god, this.motes, this.wave, sun, new T.HemisphereLight(r.haze, 0x2d2440, 1.5))
    const floor = new T.Mesh(
      new T.PlaneGeometry(150, 150),
      index === 0
        ? new T.ShaderMaterial({
            uniforms: { time: this.motes.material.uniforms.time, accord: this.accord },
            vertexShader: `varying vec3 world;void main(){world=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}`,
            fragmentShader: nave,
          })
        : new T.MeshStandardMaterial({ color: r.stone, emissive: index === 4 ? '#eeeae0' : '#000000' }),
    )
    floor.rotation.x = -Math.PI / 2
    floor.position.y = index === 0 ? -0.12 : -1
    this.add(floor)
    for (let i = 0; i < r.notes.length; i++) {
      const ring = new T.Mesh(
        new T.TorusGeometry(0.66 + i * 0.17, 0.016, 6, 96),
        new T.MeshBasicMaterial({ color: r.light, transparent: true }),
      )
      this.shrine.add(ring)
    }
    this.shrine.position.set(0, 3.45, 1.8)
    this.ripple = new T.Mesh(
      new T.PlaneGeometry(2, 2),
      new T.ShaderMaterial({
        uniforms: { light: { value: new T.Color(r.light) }, life: { value: 0 } },
        vertexShader: `varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
        fragmentShader: pulse,
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
      }),
    )
    this.add(this.shrine, this.ripple)
  }
  gather(data: Map<number, Float32Array>) {
    if (this.singers.length) return
    for (const i of [0, 1, 2, 3]) {
      const vertices = data.get(i)
      if (!vertices) continue
      const singer = new God(i, vertices)
      const x = [-11, -5.5, 5.5, 11][i]
      singer.position.set(x, 0, -Math.abs(x) * 0.33)
      singer.rotation.y = -x * 0.035
      this.add(singer)
      this.singers.push(singer)
    }
    const cathedral = new T.Group()
    basilica(cathedral)
    cathedral.scale.x = 2.65
    this.add(cathedral)
    this.shrine.visible = false
  }
  sing(source: T.Vector3) {
    this.age = 0
    this.strength = this.pitch.charge
    this.god.uniforms.source.value.copy(source)
    this.delivering = this.pitch.release()
    return this.delivering
  }
  update(time: number, dt: number) {
    const p = this.pitch
    this.accord.value = p.blend * (0.68 + 0.32 * p.beat)
    if (this.water) this.water.material.uniforms.clock.value = time
    if (this.singers.length) {
      this.finale += dt
      this.singers.forEach((s, i) => {
        const amount = T.MathUtils.smoothstep(this.finale, i * 0.72, i * 0.72 + 2.6)
        s.scale.setScalar(amount * 0.59)
        s.update(time + i, amount)
      })
    }
    this.god.update(time, p.step / p.realm.notes.length + p.charge * 0.12 + this.accord.value * 0.36)
    this.god.heart.scale.multiplyScalar(1 + 0.18 * p.beat + 0.25 * p.blend)
    this.motes.material.uniforms.time.value = time
    this.shrine.children.forEach((child, i) => {
      const ring = child as T.Mesh<T.TorusGeometry, T.MeshBasicMaterial>
      ring.rotation.set(0.63 * Math.sin(time + i), Math.cos(time * 0.8 + i) * 0.8, time * 0.4)
      ring.position.set(0.24 * Math.sin(time + i), 0.16 * Math.cos(time + i), 0)
      ring.material.opacity = i < p.step ? 1 : i === p.step ? 0.55 + p.beat * 0.45 : 0.22
      ring.scale.setScalar(1 + p.beat * 0.18)
    })
    this.age += dt
    const source = this.god.uniforms.source.value,
      life = Math.min(1, this.age / 1.4)
    const travel = this.delivering ? 1 - p.flight / beatSeconds : life
    const radius = this.delivering
      ? source.distanceTo(this.shrine.position) * travel
      : life * (6 + this.strength * 42)
    this.god.uniforms.radius.value = life < 1 ? radius : -99
    this.ripple.visible = life < 1
    this.ripple.material.uniforms.life.value = life
    this.ripple.scale.setScalar(
      0.1 + (this.delivering ? 1.6 * travel + Math.max(0, this.age - beatSeconds) * 6 : radius * 0.35),
    )
    this.ripple.position.copy(source)
    if (this.delivering) this.ripple.position.lerp(this.shrine.position, travel)
    else this.ripple.position.z -= radius
    this.wave.position.copy(this.ripple.position)
    this.wave.intensity = 180 * (1 - life)
  }
}
