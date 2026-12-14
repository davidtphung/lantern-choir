import * as T from 'three'
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js'
import { read } from 'ktx-parse'
import fragmentShader from '../shaders/composite.glsl'
import { tuning } from '../config/tuning'

const vertexShader = `varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`
export class Tunnel {
  base: T.WebGLRenderTarget
  bright: T.WebGLRenderTarget
  grain = new T.DataTexture()
  extract: FullScreenQuad
  composite: FullScreenQuad
  uniforms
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
    }
    this.extract = new FullScreenQuad(
      new T.ShaderMaterial({
        vertexShader,
        uniforms: { base: this.uniforms.base },
        fragmentShader: `varying vec2 vUv;uniform sampler2D base;
      void main(){vec3 c=texture2D(base,vUv).rgb;gl_FragColor=vec4(c*smoothstep(.74,1.35,max(max(c.r,c.g),c.b)),1.);}`,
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
  render(renderer: T.WebGLRenderer, scene: T.Scene, camera: T.Camera) {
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
