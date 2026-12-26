// Interactive parts of the home page. As on the "What is AI?" page, the scenes only illustrate:
// all the text is there without motion or WebGL.
import { useEffect, useRef, useState } from 'react'
import { useScene } from './motion.js'
import { useContent } from './site.jsx'

const loadStory = () => import('./storyScene.js')
const loadStairs = () => import('./homeScenes.js')

// The pinned story needs room for its text; a phone held sideways does not have it.
const TALL = '(min-height: 560px)'
function useTallScreen() {
  const [tall, setTall] = useState(() => window.matchMedia(TALL).matches)
  useEffect(() => {
    const query = window.matchMedia(TALL)
    const update = () => setTall(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  return tall
}

// Hero: a full-screen scene that plays out as the visitor scrolls. When paused, or without
// WebGL, it becomes an ordinary section with all four chapters visible.
export function Story({ motion, onToggleMotion }) {
  const { ui, hero } = useContent()
  const { story } = hero
  const section = useRef(null)
  const [canvas, scene, failed] = useScene(loadStory, (s, el) => s.createStory(el), motion)
  const [chapter, setChapter] = useState(0)
  const last = story.chapters.length
  const tall = useTallScreen()
  const live = motion && !failed && tall

  useEffect(() => {
    if (!live) {
      scene?.goTo(0)
      return
    }
    const follow = () => {
      const { top, height } = section.current.getBoundingClientRect()
      const at = Math.min(1, Math.max(0, -top / (height - window.innerHeight))) * last
      // Rest on each chapter for a while instead of sliding straight through it.
      const step = Math.min(last - 1, Math.floor(at))
      const part = Math.min(1, Math.max(0, (at - step - 0.18) / 0.64))
      scene?.goTo(step + part)
      setChapter(Math.round(at))
    }
    follow()
    window.addEventListener('scroll', follow, { passive: true })
    window.addEventListener('resize', follow)
    return () => {
      window.removeEventListener('scroll', follow)
      window.removeEventListener('resize', follow)
    }
  }, [scene, live, last])

  function goTo(index) {
    const { top, height } = section.current.getBoundingClientRect()
    window.scrollTo({ top: window.scrollY + top + ((height - window.innerHeight) * index) / last, behavior: 'smooth' })
  }

  function toggle() {
    // The section changes height, so start it again from the top.
    onToggleMotion()
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const chapterProps = (index) => ({
    className: chapter === index ? 'chapter on' : 'chapter',
    // Tabbing to a link in a faded-out chapter brings that chapter back.
    onFocus: () => { if (live && chapter !== index) goTo(index) },
  })

  return (
    <section className={live ? 'story' : 'story still'} id="top" ref={section}>
      <div className={scene ? 'story-stage ready' : 'story-stage'}>
        <canvas ref={canvas} aria-hidden="true" />
        <div className="story-text">
          <div className="wrap">
            <div {...chapterProps(0)}>
              <p className="eyebrow">{hero.eyebrow}</p>
              <h1>{hero.title}</h1>
              <p>{hero.lead}</p>
              <div className="actions">
                <a className="btn" href="#contact">{ui.bookCall}</a>
                <a className="btn btn-ghost" href="#how">{ui.seeHow}</a>
              </div>
            </div>
            {story.chapters.map((c, i) => (
              <div key={c.title} {...chapterProps(i + 1)}>
                <h2>{c.title}</h2>
                <p>{c.text}</p>
                {i === last - 1 && live && (
                  <div className="actions"><a className="btn" href="#contact">{ui.bookCall}</a></div>
                )}
              </div>
            ))}
          </div>
        </div>
        {live && (
          <nav className="story-nav" aria-label={story.nav}>
            {story.names.map((name, i) => (
              <button
                key={name}
                aria-label={name}
                aria-current={chapter === i ? 'step' : undefined}
                className={chapter === i ? 'on' : undefined}
                onClick={() => goTo(i)}
              >
                {name}
              </button>
            ))}
          </nav>
        )}
        {!failed && (
          <div className="story-foot wrap">
            <p className={chapter > 0 ? 'gone' : undefined}>↓ {story.scroll}</p>
            <button className="btn btn-small btn-ghost" onClick={toggle}>
              {motion ? ui.motionLabels.pause : ui.motionLabels.play}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

// The seven steps as a staircase. Climbs by itself until the visitor picks a step.
export function MethodStairs({ motion }) {
  const { method, num, ui } = useContent()
  const labels = method.map((_, i) => num(i + 1))
  const [step, setStep] = useState(0)
  const [picked, setPicked] = useState(false)
  const pick = (i) => { setPicked(true); setStep(i) }
  const [canvas, scene, failed] = useScene(loadStairs, (s, el) => s.createStairs(el, labels), motion)

  useEffect(() => {
    if (!scene || !motion || picked) return
    const timer = setInterval(() => setStep((s) => (s + 1) % method.length), 2600)
    return () => clearInterval(timer)
  }, [scene, motion, picked, method.length])
  useEffect(() => { scene?.goTo(step) }, [scene, step])
  // Redraw the numbers on the stairs in the current language.
  useEffect(() => {
    scene?.setLabels(method.map((_, i) => (i + 1).toLocaleString(ui.locale)))
  }, [scene, method, ui.locale])

  return (
    <>
      <div className={failed ? 'no-3d' : 'stairs-view'}>
        <canvas
          ref={canvas}
          aria-hidden="true"
          onClick={(e) => {
            const hit = scene?.stepAt(e.nativeEvent)
            if (hit != null) pick(hit)
          }}
        />
      </div>
      <ol className="steps pick">
        {method.map((m, i) => (
          <li key={m.step} className={i === step ? 'on' : undefined}>
            <button aria-current={i === step ? 'step' : undefined} onClick={() => pick(i)}>
              <span className="step-num">{num(i + 1)}</span>
              <span>
                <strong>{m.step}</strong>
                <span>{m.text}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </>
  )
}
