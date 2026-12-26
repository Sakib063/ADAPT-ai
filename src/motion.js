// Motion settings and animation hooks shared by both pages.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

// Follows the system's reduced-motion setting until the visitor uses the pause button.
export function useMotion() {
  const reduced = useSyncExternalStore(
    (notify) => {
      reducedMotion.addEventListener('change', notify)
      return () => reducedMotion.removeEventListener('change', notify)
    },
    () => reducedMotion.matches,
  )
  const [choice, setChoice] = useState(null)
  const motion = choice ?? !reduced
  return [motion, () => setChoice(!motion)]
}

const SLIDE_IN = '.card, .steps li, .layer, .light, .toolkit li, .level, .phase, .values li'
const slide = [{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'none' }]
const grow = [{ width: 0, minWidth: 0 }, {}]

// Slides blocks in, and grows chart bars, as they scroll into view.
export function useScrollReveal(ref, motion) {
  useEffect(() => {
    if (!motion) return
    const observer = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach(({ target }, i) => {
        observer.unobserve(target)
        target.animate(
          target.matches('.bar') ? grow : slide,
          { duration: target.matches('.bar') ? 900 : 500, delay: i * 90, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)', fill: 'backwards' },
        )
      })
    })
    ref.current
      .querySelectorAll(`${SLIDE_IN}, .bar`)
      .forEach((el) => {
        if (el.getBoundingClientRect().top > window.innerHeight) observer.observe(el)
      })
    return () => observer.disconnect()
  }, [ref, motion])
}

// Loads a scene file (and three.js with it) and builds a scene on the canvas.
// `scene` stays null, and `failed` becomes true, without WebGL.
export function useScene(load, build, motion) {
  const canvas = useRef(null)
  const [scene, setScene] = useState(null)
  const [failed, setFailed] = useState(false)
  const setup = useRef({ load, build })
  useEffect(() => {
    let cancelled = false
    let created
    setup.current.load()
      .then((scenes) => {
        if (cancelled) return
        created = setup.current.build(scenes, canvas.current)
        setScene(created)
      })
      .catch((error) => {
        console.warn('3D view not available:', error)
        if (!cancelled) setFailed(true)
      })
    return () => {
      cancelled = true
      created?.dispose()
      setScene(null)
    }
  }, [])
  useEffect(() => { scene?.setMotion(motion) }, [scene, motion])
  return [canvas, scene, failed]
}
