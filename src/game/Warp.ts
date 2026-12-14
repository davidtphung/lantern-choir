import * as T from 'three'
import { gsap } from 'gsap'
import { CustomEase } from 'gsap/CustomEase'
import type { Tunnel } from './Tunnel'
import type { Player } from './Player'
import { tuning } from '../config/tuning'
import { get } from '../store/gameState'
gsap.registerPlugin(CustomEase)
const reveal = CustomEase.create('reveal', 'M0,0 C0.32,0 0.3,1 1,1')
const launch = gsap.parseEase('power4.in'),
  land = gsap.parseEase('expo.out')
const ramp = (t: number, a: number, b: number) => T.MathUtils.smoothstep(t, a, b)
function streaks() {
  const g = new T.BufferGeometry(),
    data = []
  for (let i = 0; i < tuning.streaks; i++) {
    const angle = Math.random() * Math.PI * 2,
      depth = Math.random(),
      size = Math.random()
    data.push(angle, depth, size, 0, angle, depth, size, 1)
  }
  g.setAttribute('position', new T.Float32BufferAttribute(data, 4))
  const mesh = new T.LineSegments(
    g,
    new T.ShaderMaterial({
      depthTest: false,
      depthWrite: false,
      transparent: true,
      blending: T.AdditiveBlending,
      uniforms: { speed: { value: 0 }, time: { value: 0 }, extent: { value: 1 } },
      vertexShader: `uniform float time,speed,extent;varying float alpha;
     void main(){
       float z=fract(position.y+time*(.65+position.z*.4));
       float r=.08+z*z*1.6;
       float head=mod(float(gl_VertexID),2.);
       vec2 p=vec2(cos(position.x),sin(position.x))*r*(1.+head*speed*extent*.35);
       gl_Position=vec4(p.x*projectionMatrix[0][0]/projectionMatrix[1][1],p.y,0.,1.);
       alpha=speed*z*position.z*(1.-head*.85);
     }`,
      fragmentShader: `varying float alpha;void main(){gl_FragColor=vec4(2.,1.37,.85,alpha);}`,
    }),
  )
  mesh.frustumCulled = false
  mesh.renderOrder = 10
  return mesh
}
export class Warp {
  t = 0
  speed = 0
  lines = streaks()
  update(
    dt: number,
    time: number,
    camera: T.PerspectiveCamera,
    player: Player,
    fx: Tunnel,
    boost: boolean,
    ready: boolean,
  ) {
    const { phase, reduced, gentle } = get(),
      u = fx.uniforms
    this.t =
      phase === 'warp' ? Math.min(ready ? 8.5 : 4.9, this.t + (dt * 8.5) / tuning.warpDuration) : 0
    const t = this.t
    const rush =
      launch(T.MathUtils.clamp(t - 1, 0, 1)) * (1 - land(T.MathUtils.clamp((t - 5) / 3.5, 0, 1)))
    this.speed = reduced ? 0 : Math.max(rush, boost ? 0.43 : 0)
    u.speed.value = this.speed
    u.halo.value = reduced || t >= 2 ? 0 : 0.57 * reveal(Math.min(1, t)) + 0.43 * ramp(t, 1, 2)
    u.trip.value = reduced ? 0 : ramp(t, 2.65, 3.94) * (1 - ramp(t, 5.22, 6.7))
    u.flash.value = gentle || reduced ? 0 : ramp(t, 1.82, 2) * (1 - ramp(t, 2, 2.33))
    u.fade.value = reduced ? ramp(t, 0, 3) * (1 - ramp(t, 5.1, 8.5)) : 0
    u.time.value = time
    u.focus.value = camera.position.z
    camera.fov = 60 + this.speed * (tuning.maxFov - 60)
    camera.updateProjectionMatrix()
    this.lines.visible = this.speed > 0
    const uni = this.lines.material.uniforms
    uni.speed.value = this.speed
    uni.time.value = time
    uni.extent.value = tuning.streakLength
    player.scale.setScalar(1 - ramp(t, 0, 1.4) + ramp(t, 6.1, 8.5))
    if (!reduced && t > 0) {
      if (t < 5) {
        camera.position.x += Math.sin(Math.min(t, 2) * 1.57) * 1.9
        camera.lookAt(0, 3.45, 0)
        camera.translateZ(-camera.position.z * 0.93 * launch(T.MathUtils.clamp(t - 1, 0, 1)))
      } else camera.position.y += 3 * (1 - ramp(t, 5, 8.5))
      camera.rotateZ(Math.sin(time * 65) * rush * 0.012)
    }
    if (t > 0)
      document.documentElement.style.setProperty(
        '--bars',
        `${ramp(t, 0, 1) * (1 - ramp(t, 6, 8.5)) * 8}vh`,
      )
  }
}
