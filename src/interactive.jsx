// Interactive parts of the "What is AI?" page. Everything still reads properly with motion
// switched off or without WebGL: animations add to the content, they never hide it.
import { useEffect, useRef, useState } from 'react'
import { useScene } from './motion.js'
import { useContent } from './site.jsx'
import { splitTokens } from './tokens.js'
import { nearest } from './wordmap.js'

const loadScenes = () => import('./scenes.js')

export function Network({ motion, onToggleMotion }) {
  const { ui: { motionLabels }, basics: { network } } = useContent()
  const [canvas, scene] = useScene(loadScenes, (s, el) => s.createNetwork(el), motion)
  const [turn, setTurn] = useState(0)
  const [answeredTurn, setAnsweredTurn] = useState(-1)
  const [question, answer] = network.prompts[turn % network.prompts.length]
  const animate = scene !== null && motion
  const answered = !animate || answeredTurn >= turn

  useEffect(() => {
    if (animate) scene.send(() => setAnsweredTurn(turn))
  }, [animate, scene, turn])

  return (
    <div className="network">
      <div className="network-view">
        <canvas ref={canvas} aria-hidden="true" />
      </div>
      <p className="sentence" aria-live="polite">
        {question} {answered ? <mark key={turn}>{answer}</mark> : <span className="gap" aria-hidden="true" />}
      </p>
      <p className="small">{network.caption}</p>
      <div className="network-actions">
        <button className="btn btn-small" onClick={() => setTurn(turn + 1)}>{network.ask}</button>
        <button className="btn btn-small btn-ghost" onClick={onToggleMotion}>
          {motion ? motionLabels.pause : motionLabels.play}
        </button>
      </div>
    </div>
  )
}

export function WordMap({ motion }) {
  const { basics: { wordMap } } = useContent()
  const labels = useRef([])
  const [canvas, scene] = useScene(loadScenes, (s, el) => s.createWordMap(el, () => labels.current), motion)
  const [selected, setSelected] = useState(0)
  const near = nearest(selected)

  useEffect(() => { scene?.select(selected, nearest(selected)) }, [scene, selected])

  return (
    <div className="panel">
      <h3>{wordMap.title}</h3>
      <p className="small">{wordMap.text}</p>
      <div className={scene ? 'word-map' : 'word-map flat'}>
        <canvas ref={canvas} aria-hidden="true" />
        {wordMap.words.map((word, i) => (
          <button
            key={i}
            ref={(el) => { labels.current[i] = el }}
            className={i === selected ? 'word on' : near.includes(i) ? 'word near' : 'word'}
            aria-pressed={i === selected}
            onClick={() => setSelected(i)}
          >
            {word}
          </button>
        ))}
      </div>
      <p aria-live="polite">{wordMap.closest(wordMap.words[selected], near.map((i) => wordMap.words[i]))}</p>
      <p className="small">{wordMap.note}</p>
    </div>
  )
}

export function TokenCutter() {
  const { ui, basics: { tokens }, num } = useContent()
  // Starts from the sample in the current language until the visitor types something.
  const [typed, setTyped] = useState(null)
  const text = typed ?? tokens.sample
  const pieces = splitTokens(text)
  return (
    <div className="panel">
      <h3>{tokens.title}</h3>
      <label className="small" htmlFor="token-text">{tokens.label}</label>
      <input
        id="token-text"
        className="token-input"
        value={text}
        maxLength={100}
        autoComplete="off"
        onChange={(e) => setTyped(e.target.value)}
      />
      <ul className="tokens" key={ui.locale}>
        {pieces.map((piece, i) => <li key={`${i}-${piece}`} style={{ '--i': i }}>{piece}</li>)}
      </ul>
      <p><strong>{tokens.count(num(pieces.length), pieces.length)}</strong></p>
      <p className="small">{tokens.note}</p>
    </div>
  )
}

export function Myth({ item }) {
  const { basics: { myths } } = useContent()
  const [open, setOpen] = useState(false)
  return (
    <div className={open ? 'card myth open' : 'card myth'}>
      <span className="when">{myths.mythLabel}</span>
      <h3>{item.myth}</h3>
      <button className="myth-btn" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? myths.hide : myths.show}
      </button>
      <div role="status">
        {open && <p className="fact"><strong>{myths.factLabel}:</strong> {item.fact}</p>}
      </div>
    </div>
  )
}
