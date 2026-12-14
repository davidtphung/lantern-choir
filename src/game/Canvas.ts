import * as T from 'three'
import { Input } from './Input'
import { Player } from './Player'
import { CameraRig } from './CameraRig'
import sky from '../shaders/void.glsl'
import { get, set, useGame } from '../store/gameState'
import { updateGauge } from '../components/HUD'
import { tuning } from '../config/tuning'
import { realms } from '../config/realms'
import { sculpture } from './Gods'
import { World } from './Realms'
import { Tunnel } from './Tunnel'
import { Warp } from './Warp'
import { audio, stopAudio } from '../audio/AudioEngine'
import { Reflector } from 'three/addons/objects/Reflector.js'
import { AdventWorld } from './AdventWorld'
import { confine } from './Quiet'

export function dispose(root: T.Object3D) {
  root.traverse((obj) => {
    if (obj instanceof Reflector) obj.getRenderTarget().dispose()
    if (obj instanceof T.InstancedMesh) obj.dispose()
    if (obj instanceof T.Mesh || obj instanceof T.Points || obj instanceof T.Sprite) {
      if (!(obj instanceof T.Sprite)) obj.geometry.dispose()
      for (const m of [obj.material].flat()) {
        m.map?.dispose()
        m.dispose()
      }
    }
  })
  root.removeFromParent()
}
export function run(canvas: HTMLCanvasElement) {
  const renderer = new T.WebGLRenderer({ canvas, powerPreference: 'high-performance' })
  const scene = new T.Scene(),
    rig = new CameraRig(),
    camera = rig.camera,
    player = new Player()
  const skyMat = new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    uniforms: {
      time: { value: 0 },
      night: { value: new T.Color('#050507') },
      haze: { value: new T.Color('#384e73') },
    },
    vertexShader: `varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: sky,
  })
  const dome = new T.Mesh(new T.SphereGeometry(95, 32, 20), skyMat)
  scene.add(dome, camera)
  camera.add(player)
  const fx = new Tunnel(renderer),
    warp = new Warp()
  const archive = new Map<number, Float32Array>()
  scene.add(warp.lines)
  let world: World,
    dead = false,
    stage: World | undefined,
    loading = false,
    landed = false
  let low = matchMedia('(pointer:coarse)').matches,
    elapsed = 0,
    frames = 0,
    fast = 0
  function detail() {
    if (world) {
      const density = world.index === 2 ? 0.21 : 1
      world.motes.geometry.setDrawRange(0, Math.floor(tuning.particles * density * (low ? 0.44 : 1)))
      world.water?.getRenderTarget().setSize(low ? 384 : 768, low ? 256 : 512)
    }
    warp.lines.geometry.setDrawRange(0, 2 * Math.floor(tuning.streaks * (low ? 0.42 : 1)))
  }
  function install(next: World) {
    if (world) dispose(world)
    const index = next.index
    const r = realms[index]
    world = next
    scene.add(world)
    fx.uniforms.quiet.value = Number(index === 4)
    scene.fog = new T.FogExp2(r.haze, r.fog)
    skyMat.uniforms.night.value.set(r.night)
    skyMat.uniforms.haze.value.set(r.haze)
    rig.reset(r.path[0], r.path[1], !!world.sanctuary)
    input.reset()
    detail()
    set({ realm: index })
  }
  const failed = () => set({ error: 'The realm could not be loaded. Check your connection and reload.' })
  const art = new Image()
  art.src = innerWidth > innerHeight ? './nave.webp' : './portrait.webp'
  let completed = 0
  function complete() {
    if (!dead) set({ load: ++completed * 20 })
  }
  const track = <T>(task: Promise<T>) =>
    task.then((result) => {
      complete()
      return result
    })
  Promise.all([
    track(sculpture(0)),
    track(fx.load()),
    track(art.decode()),
    track(document.fonts.load('600 56px "Plus Jakarta Sans Variable"')),
  ])
    .then(([data]) => {
      if (dead) return
      archive.set(0, data)
      install(new World(0, data))
      rig.update(0, 0, input)
      player.update(0, rig.offset, camera.aspect, 0)
      world.update(0, 0)
      fx.render(renderer, scene, camera)
      complete()
    })
    .catch(failed)
  function resize() {
    camera.aspect = innerWidth / innerHeight
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(Math.min(devicePixelRatio, low ? 1 : get().quality === 'High' ? 2 : 1.65))
    renderer.setSize(innerWidth, innerHeight)
    fx.resize(canvas.width, canvas.height, low)
    detail()
  }
  resize()
  window.addEventListener('resize', resize)
  let last = performance.now(),
    time = 0,
    worldTime = 0
  const input = new Input(canvas, () => {
    if (!world || world.pitch.flight) return
    const { sounding, held, resonant, powered } = world.pitch
    const hit = world.sing(player.getWorldPosition(new T.Vector3()))
    canvas.dataset.resonant = 'false'
    audio?.release(sounding, hit || resonant, held, powered)
  })
  const unsubscribe = useGame.subscribe((state, prev) => {
    if (state.menu && !prev.menu) {
      input.reset()
      if (world) world.pitch.charge = world.pitch.held = 0
      audio?.singer.sing(293.66, 0)
      audio?.harmony.silence()
    }
    if (state.quality !== prev.quality) {
      low =
        state.quality === 'Low' || (state.quality === 'Auto' && matchMedia('(pointer:coarse)').matches)
      resize()
    }
  })
  let gui: import('lil-gui').GUI | undefined
  function debug(event: KeyboardEvent) {
    if (event.code !== 'Backquote') return
    if (gui) {
      gui.show(gui._hidden)
      return
    }
    void import('lil-gui').then(({ GUI }) => {
      if (dead) return
      gui = new GUI({ title: 'Cantor · live tuning' })
      gui.add(tuning, 'warpDuration', 6, 9)
      gui.add(tuning, 'maxFov', 60, 125)
      gui.add(tuning, 'streakLength', 0.1, 4)
      gui.add(tuning, 'bloom', 0, 2)
      gui.add(tuning, 'damping', 1, 9)
      gui.add(tuning, 'pitchTolerance', 0.03, 0.4)
      gui.add(tuning, 'voice', 0, 0.3)
      gui.add(tuning, 'stems', 0, 0.35)
    })
  }
  if (import.meta.env.DEV) window.addEventListener('keydown', debug)
  let vigil: AdventWorld | undefined
  renderer.setAnimationLoop((now) => {
    const dt = T.MathUtils.clamp((now - last) * 0.001, 0, 0.32)
    last = now
    const reflection = get().reflection
    if (vigil && reflection === undefined) {
      dispose(vigil)
      vigil = undefined
    }
    if (
      !world ||
      get().menu ||
      get().phase === 'warning' ||
      (get().phase === 'intro' && reflection === undefined) ||
      document.hidden
    )
      return
    if (get().quality === 'Auto') {
      frames++
      elapsed += dt
      if (elapsed >= 2) {
        const fps = frames / elapsed
        fast = fps > 56 ? fast + 1 : 0
        if ((!low && fps < 44) || (low && fast >= 5)) {
          low = !low
          resize()
          fast = 0
        }
        frames = elapsed = 0
      }
    }
    if (reflection !== undefined) {
      vigil ??= new AdventWorld(reflection)
      vigil.draw(renderer, fx, reflection, dt, get().reduced, audio?.spectrum.sample().y ?? 0)
      return
    }
    const dest = get().destination
    if (dest !== undefined) {
      install(new World(dest, archive.get(dest)!))
      set({ destination: undefined })
    }
    if (get().phase === 'warp' && !loading) {
      loading = true
      const index = world.index + 1
      sculpture(index)
        .then((data) => {
          if (dead) return
          archive.set(index, data)
          stage = new World(index, data)
        })
        .catch(failed)
    }
    time += dt
    input.tick(dt)
    const pitch = world.pitch
    if (pitch.advanceWave(dt) && pitch.complete && get().phase === 'drift') {
      input.reset()
      audio?.harmony.silence()
      if (world.index === 4) world.gather(archive)
      set({
        phase: world.index === 4 ? 'choir' : get().warned ? 'warp' : 'warning',
        awake: get().awake | (1 << world.index),
      })
    }
    pitch.update(
      audio?.ctx.currentTime ?? time,
      dt,
      input.held,
      input.held && audio ? audio.pitch(input.pitch) : input.pitch,
    )
    const settling = warp.t >= 5 && warp.t < 8.5
    const tempo = settling ? 0.28 + 0.72 * T.MathUtils.smoothstep(warp.t, 5, 8.5) : 1
    worldTime += dt * tempo * (get().reduced ? 0.46 : 1)
    world.update(worldTime, dt)
    if (canvas.dataset.step !== String(pitch.step)) canvas.dataset.step = String(pitch.step)
    if (canvas.dataset.resonant !== String(pitch.resonant))
      canvas.dataset.resonant = String(pitch.resonant)
    rig.update(dt * tempo, worldTime, input)
    if (get().phase === 'choir') {
      const settle = T.MathUtils.smoothstep(world.finale, 0, 6)
      camera.position.z = T.MathUtils.lerp(
        camera.position.z,
        T.MathUtils.clamp(15 / camera.aspect, 19, 28),
        settle,
      )
      camera.lookAt(0, 3.3, 0)
    }
    if (world.sanctuary) {
      const edge = confine(camera.position, rig.velocity)
      if (get().phase === 'explore') {
        camera.position.y = Math.max(camera.position.y, 0.48 - 3.4 * Math.sin(camera.rotation.x))
        const guide = document.getElementById('explore-guide')
        if (guide) guide.dataset.edge = String(edge > 0.66)
      }
      world.sanctuary.update(get().phase === 'choir' ? 0.72 : pitch.energy, edge, pitch.beat)
    }
    player.update(worldTime, rig.offset, camera.aspect, pitch.charge, pitch.blend, pitch.beat)
    player.ensemble(get().awake, pitch.energy, pitch.beat, worldTime, get().reduced || get().gentle)
    canvas.dataset.power = String(pitch.powered)
    player.visible = get().phase !== 'choir' || world.finale < 2
    if (get().phase === 'choir') player.position.y -= T.MathUtils.smoothstep(world.finale, 0, 2) * 1.7
    if (get().phase === 'drift') {
      const yScale = innerHeight / (2 * Math.tan(Math.PI / 6) * 3.4)
      updateGauge(
        canvas,
        pitch,
        innerWidth / 2 + yScale * player.position.x,
        innerHeight / 2 - yScale * player.position.y,
      )
    }
    warp.update(dt, time, camera, player, fx, input.boost, !!stage || landed)
    if (audio)
      fx.uniforms.bands.value.copy(
        audio.update(world.index, camera.position, warp.t, pitch, rig.offset.x),
      )
    fx.link(player, world.shrine, camera, pitch, get().phase === 'drift', get().reduced || get().gentle)
    if (warp.t >= 5 && stage) {
      install(stage)
      stage = undefined
      landed = true
    }
    if (warp.t >= 8.5) {
      set({ phase: 'drift' })
      loading = landed = false
    }
    if (canvas.dataset.realm !== String(world.index)) canvas.dataset.realm = String(world.index)
    if (canvas.dataset.phase !== get().phase) canvas.dataset.phase = get().phase
    skyMat.uniforms.time.value = worldTime
    fx.render(renderer, scene, camera)
  })
  return () => {
    dead = true
    unsubscribe()
    gui?.destroy()
    window.removeEventListener('keydown', debug)
    stopAudio()
    renderer.setAnimationLoop(null)
    input.dispose()
    window.removeEventListener('resize', resize)
    dispose(scene)
    if (vigil) dispose(vigil)
    if (stage) dispose(stage)
    fx.dispose()
    renderer.dispose()
  }
}
