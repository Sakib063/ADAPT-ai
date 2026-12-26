// The two three.js scenes on the "What is AI?" page. Loaded on demand,
// so the text appears first.
import {
  BufferAttribute, BufferGeometry, Color, Group, InstancedMesh, LineBasicMaterial, LineSegments,
  Matrix4, MeshBasicMaterial, SphereGeometry, Vector3,
} from 'three'
import { createStage, themeColors } from './stage.js'
import { WORD_POSITIONS } from './wordmap.js'

function lines(points, colors, opacity) {
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(points, 3))
  geometry.setAttribute('color', new BufferAttribute(colors, 3))
  return new LineSegments(geometry, new LineBasicMaterial({ vertexColors: true, transparent: true, opacity }))
}

// Hero: rings of connected dots. send() runs a wave of light through them, left to right.
export function createNetwork(canvas) {
  const rings = [6, 9, 11, 9, 6]
  const gap = 1.35
  const nodes = []
  const edges = []
  let previous = []
  rings.forEach((count, ring) => {
    const current = Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2 + ring * 0.4
      const radius = 0.6 + count * 0.13
      nodes.push(new Vector3((ring - 2) * gap, Math.cos(angle) * radius, Math.sin(angle) * radius))
      return nodes.length - 1
    })
    for (const to of current) {
      previous
        .toSorted((a, b) => nodes[a].distanceTo(nodes[to]) - nodes[b].distanceTo(nodes[to]))
        .slice(0, 3)
        .forEach((from) => edges.push([from, to]))
    }
    previous = current
  })

  const START = -4.2
  const END = 4.2
  const colors = themeColors()
  let wave = null
  let arrived = null
  let time = 0
  const pointer = { x: 0, y: 0 }
  const group = new Group()
  const dots = new InstancedMesh(new SphereGeometry(0.1, 16, 12), new MeshBasicMaterial(), nodes.length)
  const wires = lines(
    new Float32Array(edges.flatMap(([a, b]) => [...nodes[a].toArray(), ...nodes[b].toArray()])),
    new Float32Array(edges.length * 6),
    0.55,
  )
  group.add(wires, dots)

  const matrix = new Matrix4()
  const color = new Color()
  const glow = (x) => (wave === null ? 0 : Math.exp(-((x - wave) ** 2) / 0.5))

  const stage = createStage(canvas, {
    distance: 8,
    width: 6.8,
    frame(dt, motion) {
      if (motion) time += dt
      if (wave !== null) {
        wave += dt * 4
        if (wave > END) {
          wave = null
          arrived?.()
          arrived = null
        }
      }
      nodes.forEach((node, i) => {
        const lit = glow(node.x)
        const size = 1 + lit * 0.9 + Math.sin(time * 1.6 + i * 1.7) * 0.12
        dots.setMatrixAt(i, matrix.makeScale(size, size, size).setPosition(node))
        dots.setColorAt(i, color.copy(colors.brand).lerp(colors.accent, lit))
      })
      dots.instanceMatrix.needsUpdate = true
      dots.instanceColor.needsUpdate = true
      const wireColors = wires.geometry.attributes.color
      edges.flat().forEach((node, i) => {
        color.copy(colors.quiet).lerp(colors.accent, glow(nodes[node].x))
        wireColors.setXYZ(i, color.r, color.g, color.b)
      })
      wireColors.needsUpdate = true
      const ease = Math.min(dt * 4, 1)
      group.rotation.x += (Math.sin(time * 0.35) * 0.25 + pointer.y * 0.35 - group.rotation.x) * ease
      group.rotation.y += (-0.45 + Math.sin(time * 0.25) * 0.2 + pointer.x * 0.5 - group.rotation.y) * ease
      return wave !== null
    },
  })
  group.rotation.y = -0.45
  stage.scene.add(group)

  const onMove = (e) => {
    const box = canvas.getBoundingClientRect()
    pointer.x = ((e.clientX - box.left) / box.width) * 2 - 1
    pointer.y = ((e.clientY - box.top) / box.height) * 2 - 1
  }
  const onLeave = () => { pointer.x = 0; pointer.y = 0 }
  canvas.addEventListener('pointermove', onMove)
  canvas.addEventListener('pointerleave', onLeave)

  return {
    setMotion: stage.setMotion,
    send(onArrive) {
      wave = START
      arrived = onArrive
      stage.wake()
    },
    dispose() {
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerleave', onLeave)
      stage.dispose()
    },
  }
}

// Word map: dots and lines are drawn here; the words are real buttons moved to match the dots.
export function createWordMap(canvas, getLabels) {
  const box = canvas.parentElement
  const points = WORD_POSITIONS.map((p) => new Vector3(...p))
  const group = new Group()
  const colors = themeColors()
  let selected = { index: 0, near: [] }
  let hover = false
  let drag = null
  let turn = { x: 0.25, y: 0.4 }

  const dots = new InstancedMesh(new SphereGeometry(0.07, 16, 12), new MeshBasicMaterial(), points.length)
  const links = lines(new Float32Array(3 * 6), new Float32Array(3 * 6), 1)
  links.frustumCulled = false
  group.add(dots, links)

  const matrix = new Matrix4()
  const spot = new Vector3()

  function paint() {
    points.forEach((p, i) => {
      const on = i === selected.index
      const size = on ? 1.9 : selected.near.includes(i) ? 1.4 : 1
      dots.setMatrixAt(i, matrix.makeScale(size, size, size).setPosition(p))
      dots.setColorAt(i, on || selected.near.includes(i) ? colors.accent : colors.brand)
    })
    dots.instanceMatrix.needsUpdate = true
    dots.instanceColor.needsUpdate = true
    const { position, color } = links.geometry.attributes
    selected.near.forEach((n, i) => {
      position.setXYZ(i * 2, ...points[selected.index].toArray())
      position.setXYZ(i * 2 + 1, ...points[n].toArray())
    })
    for (let i = 0; i < color.count; i++) color.setXYZ(i, colors.accent.r, colors.accent.g, colors.accent.b)
    position.needsUpdate = true
    color.needsUpdate = true
  }

  const stage = createStage(canvas, {
    distance: 9,
    width: 7.2,
    frame(dt, motion) {
      if (motion && !hover && !drag) turn.y += dt * 0.18
      group.rotation.set(turn.x, turn.y, 0)
      group.updateMatrixWorld()
      const { camera } = stage
      camera.updateMatrixWorld()
      getLabels().forEach((label, i) => {
        if (!label) return
        spot.copy(points[i]).applyMatrix4(group.matrixWorld)
        const depth = spot.z
        spot.project(camera)
        // Keep every label fully inside the box.
        const side = label.offsetWidth / 2 + 4
        const x = Math.min(box.clientWidth - side, Math.max(side, ((spot.x + 1) / 2) * box.clientWidth))
        const y = Math.max(label.offsetHeight * 1.35 + 4, ((1 - spot.y) / 2) * box.clientHeight)
        label.style.transform = `translate(-50%, -135%) translate(${x}px, ${y}px)`
        label.style.zIndex = String(i === selected.index ? 200 : Math.round(100 + depth * 10))
        label.style.opacity = String(i === selected.index ? 1 : Math.min(1, Math.max(0.6, 0.85 + depth * 0.1)))
      })
      return false
    },
  })
  paint()
  stage.scene.add(group)

  // Drag to turn. Small movements still count as a click on a word.
  const onDown = (e) => { drag = { x: e.clientX, y: e.clientY, turn: { ...turn }, moved: false } }
  const onMove = (e) => {
    if (!drag) return
    const dx = e.clientX - drag.x
    const dy = e.clientY - drag.y
    if (!drag.moved && Math.hypot(dx, dy) < 6) return
    if (!drag.moved) box.setPointerCapture(e.pointerId)
    drag.moved = true
    turn = {
      x: Math.min(0.8, Math.max(-0.8, drag.turn.x + dy * 0.008)),
      y: drag.turn.y + dx * 0.008,
    }
    stage.wake()
  }
  const onUp = () => { drag = null }
  const onEnter = () => { hover = true }
  const onLeave = () => { hover = false }
  const events = {
    pointerdown: onDown, pointermove: onMove, pointerup: onUp, pointercancel: onUp,
    pointerenter: onEnter, pointerleave: onLeave, focusin: onEnter, focusout: onLeave,
  }
  for (const [name, fn] of Object.entries(events)) box.addEventListener(name, fn)

  return {
    setMotion: stage.setMotion,
    select(index, near) { selected = { index, near }; paint(); stage.wake() },
    refresh: stage.wake,
    dispose() {
      for (const [name, fn] of Object.entries(events)) box.removeEventListener(name, fn)
      stage.dispose()
    },
  }
}
