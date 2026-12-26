// The "How we work" staircase: one stair per step, inked in as a ball climbs to the current one.
import {
  AmbientLight, BufferAttribute, BufferGeometry, CanvasTexture, Color, FogExp2, Group, Mesh,
  MeshBasicMaterial, MeshStandardMaterial, PCFShadowMap, PlaneGeometry, Points, PointsMaterial,
  Raycaster, ShadowMaterial, SphereGeometry, SpotLight, SRGBColorSpace, Vector2,
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { createStage, themeColors } from './stage.js'

const ORB = 0.2
const TRAIL = 36

const smooth = (t) => t * t * (3 - 2 * t)

function drawLabel(texture, text) {
  const canvas = texture.image
  const c = canvas.getContext('2d')
  c.clearRect(0, 0, 128, 128)
  c.fillStyle = '#ffffff'
  c.font = '700 84px "Segoe UI", "Nirmala UI", "Noto Sans Bengali", sans-serif'
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.fillText(text, 64, 68)
  texture.needsUpdate = true
}

export function createStairs(canvas, labels) {
  const { surface, line, brand, accent } = themeColors()
  const white = new Color('#ffffff')
  const count = labels.length
  const middle = (count - 1) / 2
  const group = new Group()
  const stairs = labels.map((text, i) => {
    const height = 0.4 + i * 0.4
    const mesh = new Mesh(
      new RoundedBoxGeometry(1.02, height, 1.7, 4, 0.07),
      new MeshStandardMaterial({ color: line, roughness: 0.6 }),
    )
    mesh.position.set((i - middle) * 1.1, height / 2, 0)
    mesh.castShadow = true
    mesh.receiveShadow = true
    mesh.userData = { step: i, top: height }
    const canvasLabel = document.createElement('canvas')
    canvasLabel.width = 128
    canvasLabel.height = 128
    const texture = new CanvasTexture(canvasLabel)
    texture.colorSpace = SRGBColorSpace
    const label = new Mesh(new PlaneGeometry(0.42, 0.42), new MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false }))
    label.position.set(0, height / 2 - 0.24, 0.856)
    mesh.add(label)
    mesh.userData.label = label
    drawLabel(texture, text)
    group.add(mesh)
    return mesh
  })

  const orb = new Mesh(new SphereGeometry(ORB, 32, 24), new MeshStandardMaterial({ color: accent, roughness: 0.3 }))
  orb.castShadow = true
  const trailGeometry = new BufferGeometry()
  trailGeometry.setAttribute('position', new BufferAttribute(new Float32Array(TRAIL * 3), 3))
  trailGeometry.setAttribute('color', new BufferAttribute(new Float32Array(TRAIL * 3), 3))
  const trail = new Points(trailGeometry, new PointsMaterial({
    size: 0.09, vertexColors: true, transparent: true, depthWrite: false,
  }))
  trail.frustumCulled = false
  const floor = new Mesh(new PlaneGeometry(60, 60), new ShadowMaterial({ opacity: 0.28 }))
  floor.rotation.x = -Math.PI / 2
  floor.receiveShadow = true
  group.add(orb, trail, floor)
  group.position.y = -1.35

  let goal = 0
  let at = 0
  let time = 0
  let started = false
  const pointer = { x: 0, y: 0 }
  const color = new Color()

  const stage = createStage(canvas, {
    distance: 8.2,
    width: 9.2,
    maxPixels: 1.5,
    frame(dt, motion) {
      if (motion) time += dt
      if (at !== goal) {
        // Faster when there is further to go, so long trips don't drag.
        const step = motion ? dt * Math.max(1.7, Math.abs(goal - at) * 2) : count
        at = goal > at ? Math.min(goal, at + step) : Math.max(goal, at - step)
      }
      const from = stairs[Math.floor(at)]
      const to = stairs[Math.ceil(at)]
      const part = at - Math.floor(at)
      orb.position.set(
        from.position.x + (to.position.x - from.position.x) * part,
        from.userData.top + (to.userData.top - from.userData.top) * smooth(part) + ORB + 0.14
          + Math.sin(part * Math.PI) * 0.75 + (motion ? Math.sin(time * 2.2) * 0.06 : 0),
        0.15,
      )

      const { position, color: trailColor } = trailGeometry.attributes
      if (started) position.array.copyWithin(3, 0, (TRAIL - 1) * 3)
      for (let i = 0; i < (started && motion ? 1 : TRAIL); i++) orb.position.toArray(position.array, i * 3)
      for (let i = 0; i < TRAIL; i++) {
        const fade = (1 - i / TRAIL) ** 2
        color.copy(surface).lerp(accent, fade)
        trailColor.setXYZ(i, color.r, color.g, color.b)
      }
      position.needsUpdate = true
      trailColor.needsUpdate = true

      let fading = false
      const ease = motion && started ? 1 - Math.exp(-dt * 6) : 1
      started = true
      for (const stair of stairs) {
        const { step, label } = stair.userData
        const current = step === Math.round(at)
        const { material } = stair
        color.copy(current ? accent : step < at ? brand : line)
        material.color.lerp(color, ease)
        label.material.color.lerp(current || step < at ? white : brand, ease)
        if (Math.abs(material.color.r - color.r) + Math.abs(material.color.g - color.g) > 0.01) fading = true
      }

      // The camera drifts along with the climb and leans towards the pointer.
      const { camera } = stage
      const follow = motion ? 1 - Math.exp(-dt * 2.5) : 1
      const climb = at / (count - 1) - 0.5
      camera.position.x += (-2.6 + climb * 2 + (motion ? pointer.x * 1.4 : 0) - camera.position.x) * follow
      camera.position.y += (2.7 + (motion ? pointer.y * 0.7 : 0) - camera.position.y) * follow
      camera.lookAt(climb * 0.5, 0.05, 0)
      return at !== goal || fading
    },
  })
  stage.renderer.shadowMap.enabled = true
  stage.renderer.shadowMap.type = PCFShadowMap
  stage.scene.background = surface
  stage.scene.fog = new FogExp2(surface, 0.02)
  const spot = new SpotLight('#fffaf0', 150, 30, 0.7, 0.7, 1.7)
  spot.position.set(-4, 8, 6)
  spot.castShadow = true
  spot.shadow.mapSize.set(1024, 1024)
  spot.shadow.bias = -0.0005
  spot.shadow.normalBias = 0.03
  stage.scene.add(group, spot, new AmbientLight('#fff6e6', 1.6))

  const raycaster = new Raycaster()
  const mouse = new Vector2()
  const toMouse = (e) => {
    const box = canvas.getBoundingClientRect()
    mouse.set(((e.clientX - box.left) / box.width) * 2 - 1, 1 - ((e.clientY - box.top) / box.height) * 2)
  }
  const onMove = (e) => { toMouse(e); pointer.x = mouse.x; pointer.y = mouse.y }
  const onLeave = () => { pointer.x = 0; pointer.y = 0 }
  canvas.addEventListener('pointermove', onMove)
  canvas.addEventListener('pointerleave', onLeave)

  return {
    setMotion: stage.setMotion,
    goTo(step) { goal = step; stage.wake() },
    setLabels(next) {
      next.forEach((text, i) => drawLabel(stairs[i].userData.label.material.map, text))
      stage.wake()
    },
    // Which stair was clicked, or null.
    stepAt(e) {
      toMouse(e)
      raycaster.setFromCamera(mouse, stage.camera)
      return raycaster.intersectObjects(stairs, false)[0]?.object.userData.step ?? null
    },
    dispose() {
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerleave', onLeave)
      stage.dispose()
    },
  }
}
