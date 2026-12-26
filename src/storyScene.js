// The home page story, told in 3D as the visitor scrolls. Chapters:
//   0 paperwork storm  →  1 pulled into the AI core  →  2 an ordered wall  →  3 a clock running backwards
// `at` is the current position between 0 and 3; everything below is worked out from it.
import {
  AmbientLight, BufferAttribute, BufferGeometry, DirectionalLight, DoubleSide, Euler,
  FogExp2, Group, IcosahedronGeometry, InstancedMesh, Matrix4, Mesh, MeshStandardMaterial, PlaneGeometry,
  Points, Quaternion, ShaderMaterial, Vector3,
} from 'three'
import { PAPERS, paperTexture } from './papers.js'
import { createStage, themeColors } from './stage.js'

const ROWS = 5 // one kind of paper per row once sorted
const COLUMNS = 14
const STRAYS = 5 // extra loose papers per kind, which keep the text side of wide screens alive
// Same condition as the stacked story layout in styles.css.
const STACKED = '(max-width: 820px), (max-aspect-ratio: 1/1)'

const clamp = (v) => Math.min(1, Math.max(0, v))
const smooth = (v) => { const t = clamp(v); return t * t * (3 - 2 * t) }
const mix = (a, b, t) => a + (b - a) * t
const between = (min, max) => mix(min, max, Math.random())
// Reads a value along the story: track([a, b, c, d], at) blends between chapters.
const track = (values, at) => {
  const i = Math.min(values.length - 2, Math.floor(at))
  return mix(values[i], values[i + 1], smooth(at - i))
}

const CORE_VERTEX = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vView;
  varying float vWave;
  float waves(vec3 p) {
    vec3 q = p + 0.6 * sin(p.yzx * 2.1 + uTime * 0.7);
    return sin(q.x * 3.1 + uTime) * sin(q.y * 2.7 - uTime * 0.8) * sin(q.z * 3.3 + uTime * 0.6)
      + 0.4 * sin(q.x * 6.3 - uTime * 1.3) * sin(q.y * 5.9 + uTime);
  }
  void main() {
    vWave = waves(position);
    vec4 view = modelViewMatrix * vec4(position * (1.0 + vWave * 0.13), 1.0);
    vNormal = normalize(normalMatrix * normal);
    vView = normalize(-view.xyz);
    gl_Position = projectionMatrix * view;
  }
`
const CORE_FRAGMENT = /* glsl */ `
  uniform vec3 uInk;
  uniform vec3 uRed;
  uniform vec3 uPaper;
  uniform float uHeat;
  varying vec3 vNormal;
  varying vec3 vView;
  varying float vWave;
  void main() {
    // A drop of wet ink: red where it swells, paper showing through along the veins.
    vec3 color = mix(uInk, uRed, smoothstep(0.05, 0.75, vWave) * (0.55 + uHeat * 0.45));
    color = mix(color, uPaper, smoothstep(0.07, 0.03, abs(vWave)) * (0.55 + uHeat * 0.4));
    float shine = pow(max(dot(normalize(vNormal), normalize(vec3(-0.45, 0.65, 0.7))), 0.0), 26.0);
    float rim = pow(1.0 - max(dot(vNormal, vView), 0.0), 3.0);
    color = mix(color, uPaper, shine * 0.6 + rim * 0.22);
    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
  }
`

// Every particle knows its place in each chapter, and flows from one to the next.
const DUST_VERTEX = /* glsl */ `
  uniform float uTime;
  uniform float uAt;
  uniform float uHand;
  uniform float uPixels;
  uniform vec3 uPointer;
  attribute vec3 aCore;
  attribute vec3 aDust;
  attribute vec3 aClock;
  attribute float aHand;
  attribute float aSeed;
  varying float vSeed;
  varying float vShine;
  mat2 turn(float a) { return mat2(cos(a), sin(a), -sin(a), cos(a)); }
  // One particle in four never joins in: it drifts across the whole screen in every chapter.
  float loose() { return step(0.75, fract(aSeed * 13.7)); }
  float arrive(float start) { return smoothstep(0.0, 1.0, clamp((uAt - start - aSeed * 0.3) / 0.6, 0.0, 1.0)); }
  void main() {
    vec3 cloud = position;
    cloud.xz = turn(uTime * 0.05 + aSeed) * cloud.xz;
    float free = loose();
    float toCore = arrive(0.05);
    vec3 core = aCore * (1.0 + 0.08 * sin(uTime * 2.0 + aSeed * 40.0));
    core.xz = turn(uTime * (0.3 + aSeed * 0.5) + (1.0 - toCore) * 3.0) * core.xz;
    vec3 dust = aDust + 0.25 * sin(uTime * 0.4 + aDust.yzx * 2.0);
    vec3 clock = aClock;
    if (aHand > 0.5) clock.xy = turn(aHand > 1.5 ? uHand / 12.0 : uHand) * clock.xy;
    clock += 0.018 * sin(uTime * 3.0 + aSeed * vec3(90.0, 70.0, 50.0));
    float toClock = arrive(2.1) * (1.0 - free);
    vec3 p = mix(mix(mix(cloud, core, toCore), dust, max(arrive(1.05), free)), clock, toClock);

    // The pointer parts the particles like a hand through smoke.
    vec3 away = p - uPointer;
    float reach = smoothstep(1.5, 0.0, length(away.xy));
    p += normalize(away + 0.001) * reach * 0.55 * (1.0 - toClock * 0.6);

    vec4 view = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * view;
    gl_PointSize = uPixels * (0.018 + aSeed * aSeed * 0.035) / -view.z;
    vSeed = aSeed;
    vShine = 0.55 + 0.45 * sin(uTime * (1.0 + aSeed * 2.0) + aSeed * 60.0) + toClock * 0.5;
    // Thin out while the papers are in order, so they stay clean.
    vShine -= 0.9 * smoothstep(0.6, 0.0, abs(uAt - 2.0));
  }
`
const DUST_FRAGMENT = /* glsl */ `
  uniform vec3 uInk;
  uniform vec3 uRed;
  varying float vSeed;
  varying float vShine;
  void main() {
    // Crisp round dots, like halftone printing.
    float spot = smoothstep(0.5, 0.36, length(gl_PointCoord - 0.5));
    vec3 color = mix(uInk, uRed, step(0.72, fract(vSeed * 7.3)));
    gl_FragColor = vec4(color, spot * clamp(0.3 + vShine * 0.45, 0.0, 0.9));
    #include <colorspace_fragment>
  }
`

function createDust(count, colors) {
  const names = { position: 3, aCore: 3, aDust: 3, aClock: 3, aHand: 1, aSeed: 1 }
  const data = Object.fromEntries(Object.entries(names).map(([k, size]) => [k, new Float32Array(count * size)]))
  const direction = new Vector3()
  for (let i = 0; i < count; i++) {
    const pick = () => direction.randomDirection()
    pick().multiplyScalar(between(2, 11)).toArray(data.position, i * 3)
    pick().multiplyScalar(1.5 + Math.random() ** 4 * 1.6).toArray(data.aCore, i * 3)
    data.aDust.set([between(-12, 8), between(-4.6, 4.6), between(-3.5, 4)], i * 3)
    // Clock: rim, twelve marks, a minute hand and an hour hand (drawn pointing up, then turned).
    const part = i / count
    const thin = () => between(-0.035, 0.035)
    let point
    let hand = 0
    if (part < 0.42) {
      const a = Math.random() * Math.PI * 2
      const r = 2.85 + thin()
      point = [Math.sin(a) * r, Math.cos(a) * r, thin()]
    } else if (part < 0.66) {
      const mark = Math.floor(Math.random() * 12)
      const a = (mark / 12) * Math.PI * 2
      const r = between(mark % 3 ? 2.45 : 2.2, 2.65)
      point = [Math.sin(a) * r + thin(), Math.cos(a) * r + thin(), thin()]
    } else if (part < 0.83) {
      hand = 1
      point = [thin(), between(-0.3, 2.1), thin()]
    } else if (part < 0.96) {
      hand = 2
      point = [thin() * 1.6, between(-0.2, 1.35), thin()]
    } else {
      point = pick().multiplyScalar(0.13).toArray()
    }
    data.aClock.set(point, i * 3)
    data.aHand[i] = hand
    data.aSeed[i] = Math.random()
  }
  const geometry = new BufferGeometry()
  for (const [name, size] of Object.entries(names)) geometry.setAttribute(name, new BufferAttribute(data[name], size))
  const material = new ShaderMaterial({
    vertexShader: DUST_VERTEX,
    fragmentShader: DUST_FRAGMENT,
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 }, uAt: { value: 0 }, uHand: { value: 0 }, uPixels: { value: 1 },
      uPointer: { value: new Vector3(99, 99, 0) }, uInk: { value: colors.ink }, uRed: { value: colors.accent },
    },
  })
  const points = new Points(geometry, material)
  points.frustumCulled = false
  return points
}

function createPapers() {
  const geometry = new PlaneGeometry(0.95, 1.19)
  const meshes = Object.values(PAPERS).map((draw) => {
    const material = new MeshStandardMaterial({ map: paperTexture(draw), side: DoubleSide, alphaTest: 0.5, roughness: 0.75 })
    const mesh = new InstancedMesh(geometry, material, COLUMNS + STRAYS)
    mesh.frustumCulled = false
    return mesh
  })
  const papers = Array.from({ length: ROWS * COLUMNS }, (_, i) => {
    const row = i % ROWS
    const column = Math.floor(i / ROWS)
    const bend = (column - (COLUMNS - 1) / 2) * 0.145
    const place = (i / (ROWS * COLUMNS)) * Math.PI * 2
    return {
      row, column,
      angle: i * 2.4,
      radius: between(3, 6.8),
      height: between(-3.8, 3.8),
      late: Math.random(),
      spin: new Vector3(between(-0.5, 0.5), between(-0.6, 0.6), between(-0.4, 0.4)),
      tilt: new Vector3(between(0, 6), between(0, 6), between(0, 6)),
      wall: new Vector3(Math.sin(bend) * 9, (2 - row) * 1.38, 7.2 - Math.cos(bend) * 9),
      wallTurn: new Quaternion().setFromEuler(new Euler(0, -bend, 0)),
      rim: new Vector3(Math.sin(place) * 3.45, Math.cos(place) * 3.45, 0),
      rimTurn: new Quaternion().setFromEuler(new Euler(0, 0, -place)),
    }
  })
  const strays = Array.from({ length: ROWS * STRAYS }, (_, i) => ({
    row: i % ROWS,
    slot: COLUMNS + Math.floor(i / ROWS),
    start: (i * 0.618) % 1,
    pace: between(0.035, 0.055),
    // Above or below the text, as a share of half the screen height.
    lane: (i % 2 ? 1 : -1) * between(0.55, 1),
    depth: between(-1.5, 0.6),
    size: between(0.5, 0.85),
    tilt: new Vector3(between(0, 6), between(0, 6), between(0, 6)),
  }))
  const position = new Vector3()
  const turn = new Quaternion()
  const euler = new Euler()
  const size = new Vector3()
  const matrix = new Matrix4()

  // Loose papers cross the text side: into the core while AI works, and drifting past the clock.
  // `left` and `top` are the edges of the view, in the story's own units.
  function updateStrays(at, time, show, left, top) {
    const amount = show * track([1, 1, 0, 0.7], at)
    const end = track([-3, 0, 0, -4.4], at)
    const funnel = track([0, 1, 1, 0], at)
    for (const p of strays) {
      const along = (p.start + time * p.pace) % 1
      const x = mix(left - 1, end, along)
      const narrowing = 1 - funnel * smooth((x + 4.2) / 4.2)
      position.set(x, p.lane * top * narrowing + Math.sin(time * 0.5 + p.start * 20) * 0.12, p.depth * narrowing)
      euler.set(p.tilt.x + time * 0.3, p.tilt.y + time * 0.25, p.tilt.z + time * 0.15)
      const visible = smooth(along / 0.12) * smooth((1 - along) / 0.2)
      matrix.compose(position, turn.setFromEuler(euler), size.setScalar(Math.max(0.0001, p.size * visible * amount)))
      meshes[p.row].setMatrixAt(p.slot, matrix)
    }
  }

  function update(at, time) {
    papers.forEach((p, i) => {
      const pulled = smooth((at - p.late * 0.35) / 0.62)
      const sorted = smooth((at - 1.08 - p.column * 0.022 - p.row * 0.05) / 0.42)
      const rim = smooth((at - 2.12 - (i / papers.length) * 0.35) / 0.5)
      // Storm: circling the core, then spiralling in.
      const angle = p.angle + time * (0.9 / p.radius) + pulled * 5
      const radius = p.radius * (1 - pulled)
      position.set(Math.cos(angle) * radius, p.height * (1 - pulled) + Math.sin(time * 0.6 + p.angle) * 0.25 * (1 - pulled), Math.sin(angle) * radius * 0.85 - 0.6)
      euler.set(p.tilt.x + time * p.spin.x + pulled * 4, p.tilt.y + time * p.spin.y, p.tilt.z + time * p.spin.z)
      turn.setFromEuler(euler)
      let scale = mix(1, 0.02, pulled)
      // Wall: flung out of the core in an arc, with a ripple that never quite stops.
      position.lerp(p.wall, sorted)
      position.z += Math.sin(sorted * Math.PI) * 2.6 + Math.sin(time * 1.1 - p.column * 0.55 + p.row * 0.4) * 0.09 * sorted * (1 - rim)
      turn.slerp(p.wallTurn, sorted)
      scale = mix(scale, 1, sorted)
      // Clock: the wall folds up into the rim.
      position.lerp(p.rim, rim)
      position.z += Math.sin(rim * Math.PI) * 1.6
      turn.slerp(p.rimTurn, rim)
      scale = mix(scale, 0.27, rim)
      matrix.compose(position, turn, size.setScalar(scale))
      meshes[p.row].setMatrixAt(p.column, matrix)
    })
    for (const mesh of meshes) mesh.instanceMatrix.needsUpdate = true
  }
  return { meshes, update, updateStrays }
}

export function createStory(canvas) {
  const small = window.matchMedia('(max-width: 820px)').matches
  const colors = themeColors()
  const world = new Group()
  const papers = createPapers()
  const dust = createDust(small ? 5000 : 11000, colors)
  const core = new Mesh(
    new IcosahedronGeometry(1, small ? 24 : 48),
    new ShaderMaterial({
      vertexShader: CORE_VERTEX,
      fragmentShader: CORE_FRAGMENT,
      uniforms: {
        uTime: { value: 0 }, uHeat: { value: 0 },
        uInk: { value: colors.ink }, uRed: { value: colors.accent }, uPaper: { value: colors.paper },
      },
    }),
  )
  world.add(...papers.meshes, dust, core)

  const stacked = window.matchMedia(STACKED)
  let goal = 0
  let at = 0
  let time = 8
  let hand = 0
  const pointer = { x: 0, y: 0, active: false }
  const lean = { x: 0, y: 0 }

  const stage = createStage(canvas, {
    distance: 11,
    width: 0,
    maxPixels: 1.5,
    frame(dt, motion) {
      if (motion) time += dt
      at = motion ? at + (goal - at) * (1 - Math.exp(-dt * 4.5)) : goal
      if (Math.abs(goal - at) < 0.0005) at = goal
      const { camera, renderer } = stage
      const wide = !stacked.matches
      const follow = 1 - Math.exp(-dt * 3)
      lean.x += ((motion ? pointer.x : 0) - lean.x) * follow
      lean.y += ((motion ? pointer.y : 0) - lean.y) * follow

      // Text sits on the left of wide screens and at the bottom of narrow ones.
      world.position.set(wide ? track([2.6, 2.3, 2.2, 2.2], at) : 0, wide ? 0 : track([2.3, 2.3, 2.1, 2.7], at), 0)
      world.rotation.y = track([0, 0, -0.16, -0.3], at)
      const back = wide ? 1 : track([1.45, 1.45, 1.45, Math.max(1.45, 0.86 / camera.aspect)], at)
      camera.position.set(lean.x * 0.9, track([0.4, 0, 0.5, 0], at) - lean.y * 0.6, track([11, 8.4, 11.2, 11.6], at) * back)
      camera.lookAt(0, 0, 0)

      const heat = Math.max(0, 1 - Math.abs(at - 1) * 1.3)
      core.scale.setScalar(track([0.6, 1.3, 0.35, 0.0001], at) * (1 + heat * 0.04 * Math.sin(time * 6)))
      core.rotation.y = time * 0.2
      core.material.uniforms.uTime.value = time
      core.material.uniforms.uHeat.value = heat

      const halfHeight = Math.tan((camera.fov * Math.PI) / 360) * camera.position.z
      papers.updateStrays(at, time, wide && motion ? 1 : 0, -halfHeight * camera.aspect - world.position.x, halfHeight)
      papers.update(at, time)

      // Backwards: the clock gives time back.
      if (motion) hand += dt * 1.5
      const u = dust.material.uniforms
      u.uTime.value = time
      u.uAt.value = at
      u.uHand.value = 0.9 + hand
      u.uPixels.value = renderer.domElement.height * 1.35
      if (pointer.active && motion) {
        u.uPointer.value.set(pointer.x * halfHeight * camera.aspect - world.position.x, -pointer.y * halfHeight - world.position.y, 0)
      } else {
        u.uPointer.value.set(99, 99, 0)
      }
      return at !== goal
    },
  })
  stage.scene.background = colors.paper
  stage.scene.fog = new FogExp2(colors.paper, 0.032)
  const key = new DirectionalLight('#fffaf0', 2.2)
  key.position.set(4, 6, 8)
  stage.scene.add(world, key, new AmbientLight('#fff6e6', 1.25))

  const onMove = (e) => {
    const box = canvas.getBoundingClientRect()
    pointer.x = ((e.clientX - box.left) / box.width) * 2 - 1
    pointer.y = ((e.clientY - box.top) / box.height) * 2 - 1
    pointer.active = e.pointerType === 'mouse' && Math.abs(pointer.y) <= 1
  }
  window.addEventListener('pointermove', onMove)

  return {
    setMotion: stage.setMotion,
    goTo(position) { goal = position; stage.wake() },
    dispose() {
      window.removeEventListener('pointermove', onMove)
      stage.dispose()
    },
  }
}
