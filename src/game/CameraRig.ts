import { CatmullRomCurve3, PerspectiveCamera, Vector2, Vector3 } from 'three'
import type { Input } from './Input'
import { get } from '../store/gameState'
import { tuning } from '../config/tuning'

export class CameraRig {
  camera = new PerspectiveCamera(60, 1, 0.05, 180)
  offset = new Vector2()
  progress = 0
  path!: CatmullRomCurve3
  aim = new Vector3()
  velocity = new Vector3()
  reset(bend: number, rise: number, sanctuary: boolean) {
    this.progress = 0
    this.velocity.set(0, 0, 0)
    this.offset.set(0, 0)
    this.path = new CatmullRomCurve3(
      [
        [0, 2, sanctuary ? 28 : 34],
        [bend, 2.6, 26],
        [-bend * 0.6, 3 + rise, 19],
        [0, 3, 12],
      ].map((p) => new Vector3(...p)),
    )
  }
  update(dt: number, time: number, input: Input) {
    const { camera, offset } = this,
      m = get().reduced ? 0.22 : 1
    offset.lerp(input.target, 1 - Math.exp(-dt * tuning.damping))
    if (get().phase === 'explore') {
      const key = (k: string) => Number(input.keys.has(k))
      camera.rotation.reorder('YXZ')
      camera.rotation.y += (-offset.x + key('ArrowLeft') - key('ArrowRight')) * dt * 1.3 * m
      camera.rotation.x = offset.y * 0.73 * m
      const direction = this.aim.set(
        key('KeyD') - key('KeyA'),
        key('KeyE') - key('KeyQ'),
        key('KeyS') - key('KeyW') - (input.held && !key('KeyW') ? 1 : 0),
      )
      this.velocity.lerp(
        direction.applyQuaternion(camera.quaternion).multiplyScalar(input.boost ? 12 : 5),
        1 - Math.exp(-dt * 3),
      )
      camera.position.addScaledVector(this.velocity, dt)
      return
    }
    this.progress = Math.min(1, this.progress + dt * (input.boost ? 0.22 : 0.068))
    this.path.getPointAt(this.progress, camera.position)
    camera.position.x += offset.x * 2 * m
    camera.position.y += (offset.y * 1.4 + Math.sin(time * 0.63) * 0.22) * m
    camera.lookAt(this.aim.set(offset.x * 1.3 * m, 3 + offset.y * m, -1))
    camera.rotateZ((input.target.x - offset.x) * -0.06 * m)
  }
}
