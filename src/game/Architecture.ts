import * as T from 'three'
import { Reflector } from 'three/addons/objects/Reflector.js'
import { glow } from './Player'

export function batch(
  root: T.Group,
  geometry: T.BufferGeometry,
  material: T.Material,
  instances: number[][],
) {
  const mesh = new T.InstancedMesh(geometry, material, instances.length),
    o = new T.Object3D()
  instances.forEach(([x, y, z, w, h, d, roll = 0, yaw = 0, tilt = 0], i) => {
    o.position.set(x, y, z)
    o.scale.set(w, h, d)
    o.rotation.set(tilt, yaw, roll)
    o.updateMatrix()
    mesh.setMatrixAt(i, o.matrix)
  })
  root.add(mesh)
  return mesh
}
export function sea(root: T.Group) {
  const water = new Reflector(new T.PlaneGeometry(170, 170), {
    color: 0x64859f,
    textureWidth: 768,
    textureHeight: 512,
    clipBias: 0.001,
  }) as Reflector & { material: T.ShaderMaterial }
  water.rotation.x = -Math.PI / 2
  water.position.y = -0.73
  water.material.uniforms.clock = { value: 0 }
  water.material.fragmentShader =
    'uniform float clock;\n' +
    water.material.fragmentShader.replace(
      'texture2DProj( tDiffuse, vUv )',
      `texture2DProj(tDiffuse,vUv+vec4(.025*sin(vUv.y*113.+clock),.035*cos(vUv.x*6.+vUv.y*32.+clock),0.,0.))`,
    )
  root.add(water)
  const glass: number[][] = []
  for (let i = 0; i < 38; i++) {
    const x = (i % 2 ? 1 : -1) * (7 + Math.random() * 22),
      y = Math.random() * 10,
      z = 30 - i * 1.6
    for (let j = 0; j < 18; j++) {
      glass.push([
        x + Math.sin(j) * 2,
        y + Math.cos(j * 3) * 0.55,
        z + Math.cos(j) * 2,
        0.66,
        0.8 + Math.random() * 3,
        0.62,
        0.26 * Math.sin(j),
        j,
      ])
    }
  }
  const prisms = batch(
    root,
    new T.OctahedronGeometry(),
    new T.MeshStandardMaterial({ metalness: 0.26, roughness: 0.21, transparent: true, opacity: 0.88 }),
    glass,
  )
  glass.forEach((_, i) =>
    prisms.setColorAt(i, new T.Color().setHSL(0.44 + 0.5 * Math.random(), 0.8, 0.53)),
  )
  return water
}
export function orchard(root: T.Group) {
  const bones: number[][] = []
  function grow(x: number, y: number, z: number, h: number, roll: number, depth: number) {
    const dx = -Math.sin(roll) * h,
      dy = Math.cos(roll) * h
    bones.push([x + dx / 2, y + dy / 2, z, h * 0.074, h * 1.07, h * 0.07, roll])
    if (depth > 0)
      for (const sign of [-1, 1]) {
        grow(
          x + dx,
          y + dy,
          z + Math.random() * 0.36,
          h * (0.59 + Math.random() * 0.24),
          roll * 0.77 + sign * (0.18 + Math.random() * 0.7),
          depth - 1,
        )
      }
  }
  for (let i = 0; i < 62; i++) {
    const x = (i % 2 ? 1 : -1) * (6 + Math.random() * 16)
    grow(x, -1, 33 - i, 3 + Math.random() * 5, Math.sin(i) * 0.23, 5)
  }
  grow(0, -1, -9, 8, 0, 7)
  batch(
    root,
    new T.CylinderGeometry(0.62, 1.36, 1, 6),
    new T.MeshStandardMaterial({ color: '#e6e3cb' }),
    bones,
  )
}
export function throne(root: T.Group) {
  const sun = new T.Mesh(
    new T.SphereGeometry(5, 64, 32),
    new T.MeshBasicMaterial({ color: new T.Color(2.4, 0.94, 0.25) }),
  )
  sun.position.set(0, 5, -6)
  const corona = glow('#ff8920', 33)
  corona.position.copy(sun.position)
  root.add(sun, corona)
  const links: number[][] = [],
    pipes: number[][] = []
  for (const sign of [-1, 1]) {
    for (let i = 0; i < 36; i++) {
      const x = i * 0.64
      pipes.push([sign * (6 + x * 0.59), 1, -6 - i * 0.48, 0.43, 10 + Math.sin(x) * 6, 0.43])
      for (const slope of [-0.28, 0.58, 1.4]) {
        links.push([
          sign * (1.6 + x),
          3.4 + x * slope + Math.sin(x * 0.3) * 0.42,
          -i * 0.09,
          0.46,
          0.26,
          0.28,
          sign * Math.atan(slope),
          0,
          (i % 2) * 1.42,
        ])
      }
    }
  }
  const bronze = new T.MeshStandardMaterial({ color: '#713317', metalness: 0.48, roughness: 0.38 })
  batch(root, new T.TorusGeometry(1, 0.22, 6, 16), bronze, links)
  batch(root, new T.CylinderGeometry(1, 1, 1, 8), bronze, pipes)
}
export function doorway(root: T.Group) {
  const frames: number[][] = []
  for (let j = 0; j < 12; j++) {
    for (const sign of [-1, 1]) frames.push([sign * (4 + j * 0.6), 5, -3 - j * 2, 0.12, 12, 0.2])
    frames.push([0, 11, -3 - j * 2, 8 + j * 1.2, 0.12, 0.2])
  }
  batch(root, new T.BoxGeometry(), new T.MeshBasicMaterial({ color: '#c6ac81' }), frames)
}
