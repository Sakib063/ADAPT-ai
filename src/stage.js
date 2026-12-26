// Shared by every three.js scene on the site.
import { Color, PerspectiveCamera, Scene, WebGLRenderer } from 'three'

// The site's colours, from the top of styles.css.
export function themeColors() {
  const css = getComputedStyle(document.documentElement)
  const read = (name) => new Color(css.getPropertyValue(name).trim())
  const brand = read('--brand')
  const tint = read('--tint')
  return {
    brand, accent: read('--accent'), quiet: brand.clone().lerp(tint, 0.45),
    paper: read('--bg'), surface: read('--surface'), ink: read('--ink'), line: read('--line'),
  }
}

// Shared plumbing: sizing, clean-up, and drawing only while on screen.
// `frame(dt)` updates the scene and returns true while it still has something to animate.
export function createStage(canvas, { distance, width, frame, maxPixels = 2 }) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, maxPixels))
  const scene = new Scene()
  const camera = new PerspectiveCamera(40, 1, 0.1, 100)
  let motion = false
  let onScreen = false
  let request = 0
  let last = 0

  function draw(now) {
    request = 0
    const dt = Math.min((now - last) / 1000, 0.05)
    last = now
    const busy = frame(dt, motion)
    renderer.render(scene, camera)
    if (motion || busy) wake()
  }
  function wake() {
    if (request || !onScreen) return
    request = requestAnimationFrame(draw)
  }

  const resize = new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = canvas.parentElement
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    // Step back on narrow screens so `width` units always fit across.
    const fit = width / (2 * Math.tan((camera.fov * Math.PI) / 360) * camera.aspect)
    camera.position.z = Math.max(distance, fit)
    camera.updateProjectionMatrix()
    wake()
  })
  resize.observe(canvas.parentElement)

  const seen = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting
    wake()
  })
  seen.observe(canvas)

  return {
    renderer, scene, camera, wake,
    setMotion(on) { motion = on; wake() },
    dispose() {
      cancelAnimationFrame(request)
      onScreen = false
      resize.disconnect()
      seen.disconnect()
      scene.traverse((o) => { o.geometry?.dispose(); o.material?.map?.dispose(); o.material?.dispose() })
      renderer.dispose()
    },
  }
}
