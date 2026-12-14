import * as T from 'three'
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js'
import { read } from 'ktx-parse'
import fragmentShader from '../shaders/composite.glsl'
import { tuning } from '../config/tuning'
import type { Pitch } from './Pitch'
import { beatSeconds } from '../audio/Harmony'

const vertexShader = `varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`
export class Tunnel {
  base: T.WebGLRenderTarget
  bright: T.WebGLRenderTarget
  grain = new T.DataTexture()
  extract: FullScreenQuad
  composite: FullScreenQuad
  uniforms
  private projection = new T.Vector3()
  constructor(renderer: T.WebGLRenderer) {
    const type = renderer.extensions.has('EXT_color_buffer_float') ? T.HalfFloatType : T.UnsignedByteType
    this.base = new T.WebGLRenderTarget(1, 1, { type, depthTexture: new T.DepthTexture(1, 1) })
    this.bright = new T.WebGLRenderTarget(1, 1, {
      type,
      depthBuffer: false,
      generateMipmaps: true,
      minFilter: T.LinearMipmapLinearFilter,
    })
    this.uniforms = {
      base: { value: this.base.texture },
      depthMap: { value: this.base.depthTexture },
      bright: { value: this.bright.texture },
      grain: { value: this.grain },
      resolution: { value: new T.Vector2() },
      bands: { value: new T.Vector3() },
      time: { value: 0 },
      quality: { value: 4 },
      bloom: { value: 0 },
      speed: { value: 0 },
      trip: { value: 0 },
      halo: { value: 0 },
      flash: { value: 0 },
      fade: { value: 0 },
      focus: { value: 14 },
      quiet: { value: 0 },
      lantern: { value: new T.Vector2() },
      shrine: { value: new T.Vector2() },
      chord: { value: new T.Color() },
      lock: { value: 0 },
      beat: { value: 0 },
      flight: { value: 0 },
      still: { value: 0 },
      nearFar: { value: new T.Vector2(0.05, 180) },
    }
    this.extract = new FullScreenQuad(
      new T.ShaderMaterial({
        vertexShader,
        uniforms: { base: this.uniforms.base },
        fragmentShader: `varying vec2 vUv;uniform sampler2D base;
      void main(){
        vec2 d=.45/vec2(textureSize(base,0));
        vec3 c=(texture2D(base,vUv+d).rgb+texture2D(base,vUv-d).rgb+
          texture2D(base,vUv+vec2(d.x,-d.y)).rgb+texture2D(base,vUv+vec2(-d.x,d.y)).rgb)*.25;
        gl_FragColor=vec4(min(c,vec3(3.))*smoothstep(.69,1.28,max(max(c.r,c.g),c.b)),1.);
      }`,
      }),
    )
    this.composite = new FullScreenQuad(
      new T.ShaderMaterial({ vertexShader, fragmentShader, uniforms: this.uniforms }),
    )
  }
  async load() {
    const { levels, pixelWidth, pixelHeight } = read(
      new Uint8Array(await (await fetch('./grain.ktx2')).arrayBuffer()),
    )
    Object.assign(this.grain, {
      image: { data: levels[0].levelData, width: pixelWidth, height: pixelHeight },
      format: T.RedFormat,
      wrapS: T.RepeatWrapping,
      wrapT: T.RepeatWrapping,
    })
    this.grain.needsUpdate = true
  }
  resize(w: number, h: number, low: boolean) {
    const scale = low ? 4 : 2
    this.base.setSize(w, h)
    this.bright.setSize(Math.ceil(w / scale), Math.ceil(h / scale))
    this.uniforms.resolution.value.set(w, h)
    this.uniforms.quality.value = low ? 2 : 4
  }
  link(
    player: T.Object3D,
    shrine: T.Object3D,
    camera: T.PerspectiveCamera,
    p: Pitch,
    active: boolean,
    still: boolean,
  ) {
    const u = this.uniforms
    u.lock.value = active ? p.blend : 0
    u.beat.value = still ? 0.5 : p.beat
    u.still.value = Number(still)
    u.flight.value = active && p.flight ? 1 - p.flight / beatSeconds : 0
    u.chord.value.set(p.realm.light)
    if (!active) return
    camera.updateMatrixWorld()
    const a = player.getWorldPosition(this.projection).project(camera)
    u.lantern.value.set(a.x * camera.aspect * 0.5, a.y * 0.5)
    const b = shrine.getWorldPosition(this.projection).project(camera)
    u.shrine.value.set(b.x * camera.aspect * 0.5, b.y * 0.5)
  }
  render(renderer: T.WebGLRenderer, scene: T.Scene, camera: T.PerspectiveCamera) {
    this.uniforms.nearFar.value.set(camera.near, camera.far)
    this.uniforms.bloom.value = tuning.bloom * (1 - this.uniforms.quiet.value)
    renderer.setRenderTarget(this.base)
    renderer.render(scene, camera)
    renderer.setRenderTarget(this.bright)
    this.extract.render(renderer)
    renderer.setRenderTarget(null)
    this.composite.render(renderer)
  }
  dispose() {
    for (const q of [this.extract, this.composite]) {
      q.material.dispose()
      q.dispose()
    }
    this.base.dispose()
    this.bright.dispose()
    this.grain.dispose()
  }
}
