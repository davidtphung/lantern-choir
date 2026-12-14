import * as T from 'three'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { realms } from '../config/realms'
import { glow } from './Player'
import vertexShader from '../shaders/god.vert.glsl'
import fragmentShader from '../shaders/god.frag.glsl'

const COUNT = 958
export async function sculpture(index: number) {
  const [file] = await Promise.all([fetch(`./${index}.meshopt`), MeshoptDecoder.ready])
  if (!file.ok) throw Error('Could not load sculpture')
  const vertices = new Int16Array(COUNT * 6)
  MeshoptDecoder.decodeVertexBuffer(
    new Uint8Array(vertices.buffer),
    COUNT,
    12,
    new Uint8Array(await file.arrayBuffer()),
  )
  return Float32Array.from(vertices, (v) => v / 512)
}
export class God extends T.Group {
  uniforms
  heart
  constructor(index: number, data: Float32Array) {
    super()
    const r = realms[index]
    this.uniforms = {
      stone: { value: new T.Color(r.stone) },
      light: { value: new T.Color(r.light) },
      wake: { value: 0 },
      time: { value: 0 },
      source: { value: new T.Vector3() },
      radius: { value: -99 },
    }
    const body = new T.InstancedMesh(
      new T.OctahedronGeometry(),
      new T.ShaderMaterial({ uniforms: this.uniforms, vertexShader, fragmentShader }),
      COUNT,
    )
    const obj = new T.Object3D()
    for (let i = 0; i < COUNT; i++) {
      const j = i * 6
      obj.position.fromArray(data, j)
      obj.scale.set(data[j + 3], data[j + 4], data[j + 3])
      obj.rotation.z = data[j + 5]
      obj.updateMatrix()
      body.setMatrixAt(i, obj.matrix)
    }
    this.add(body)
    const gold = new T.MeshBasicMaterial({ color: new T.Color(r.light).multiplyScalar(1.45) })
    for (const radius of [1.6, 1.68, 2.35, 3.28]) {
      const halo = new T.Mesh(new T.TorusGeometry(radius, 0.012, 5, 144), gold)
      halo.position.set(0, 5.5, -0.95)
      this.add(halo)
    }
    const rays = new T.InstancedMesh(new T.OctahedronGeometry(), gold, 108)
    for (let i = 0; i < 108; i++) {
      const a = (i * Math.PI) / 54
      obj.position.set(-Math.sin(a) * 2.64, 5.5 + 2.64 * Math.cos(a), -1)
      obj.rotation.z = a
      obj.scale.set(0.018, i % 6 ? 0.18 : 0.6, 0.018)
      obj.updateMatrix()
      rays.setMatrixAt(i, obj.matrix)
    }
    this.add(rays)
    this.heart = glow(r.light, 2.5)
    this.heart.position.set(0, 3.45, 1.6)
    const jewel = new T.Mesh(new T.OctahedronGeometry(0.165), gold)
    jewel.position.copy(this.heart.position)
    jewel.scale.y = 2.45
    this.add(this.heart, jewel)
  }
  update(time: number, wake: number) {
    this.position.y = 0.1 * Math.sin(time)
    this.uniforms.time.value = time
    this.uniforms.wake.value = wake
    this.heart.scale.setScalar(2 + 4 * wake + 0.4 * Math.sin(2 * time))
  }
}
