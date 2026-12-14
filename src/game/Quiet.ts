import * as T from 'three'
import { batch } from './Architecture'

const centreZ = 10,
  radius = 23,
  clearance = 3.9
const normal = new T.Vector3()
// Reserve enough space for the lantern, which flies 3.4 units ahead of the eye.
export function confine(position: T.Vector3, velocity: T.Vector3) {
  const reach = radius - clearance
  normal.set(position.x, 0, position.z - centreZ)
  const distance = normal.length()
  if (distance > reach) {
    normal.normalize()
    position.x = normal.x * reach
    position.z = centreZ + normal.z * reach
    velocity.addScaledVector(normal, -Math.max(0, velocity.dot(normal)))
  }
  if (position.y < 1.65 || position.y > 9.4) {
    position.y = T.MathUtils.clamp(position.y, 1.65, 9.4)
    velocity.y = 0
  }
  return Math.max(
    T.MathUtils.smoothstep(distance, reach - 4, reach),
    1 - T.MathUtils.smoothstep(position.y, 1.65, 2.45),
    T.MathUtils.smoothstep(position.y, 8.4, 9.4),
  )
}

export class Quiet extends T.Group {
  private metal = new T.MeshStandardMaterial({
    color: '#bb955b',
    roughness: 0.38,
    metalness: 0.24,
    emissive: '#f5b756',
  })
  private rim = new T.MeshBasicMaterial({ color: '#ad7734', transparent: true })
  constructor() {
    super()
    this.position.z = centreZ
    const pipes: number[][] = [],
      bands: number[][] = []
    for (let i = 0; i < 160; i++) {
      const a = (i * Math.PI) / 80
      const x = Math.sin(a) * radius,
        z = Math.cos(a) * radius
      const height = 2.7 + 5.5 * Math.pow(Math.cos(8 * a), 4)
      pipes.push([x, height * 0.5 - 1, z, 0.16, height, 0.16])
      bands.push([x, height - 1, z, 0.21, 0.12, 0.21], [x, 0.26, z, 0.2, 0.2, 0.2])
    }
    batch(this, new T.CylinderGeometry(1, 1, 1, 12, 1, true), this.metal, pipes)
    batch(this, new T.CylinderGeometry(1, 1, 1, 12), this.rim, bands)
    for (const [r, y, thickness] of [
      [radius, 0.25, 0.065],
      [radius, 12, 0.06],
      [radius, 12.25, 0.018],
      [22, -0.86, 0.075],
      [18, -0.86, 0.035],
      [12, -0.86, 0.028],
      [6, -0.86, 0.04],
    ]) {
      const hoop = new T.Mesh(new T.TorusGeometry(r, thickness, 6, 192), this.rim)
      hoop.rotation.x = Math.PI / 2
      hoop.position.y = y
      this.add(hoop)
    }
  }
  update(energy: number, edge: number, beat: number) {
    this.rim.opacity = 0.56 + edge * 0.44
    this.metal.emissiveIntensity = 0.02 + energy * (0.35 + 0.15 * beat) + 0.12 * edge
    this.metal.color.setRGB(0.48 + energy * 0.38, 0.29 + energy * 0.16, 0.095)
  }
}
