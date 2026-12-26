import { useRef, useState } from 'react'
import { Myth, Network, TokenCutter, WordMap } from './interactive.jsx'
import { useMotion, useScrollReveal } from './motion.js'
import { HOME, Section, Site, useContent } from './site.jsx'

function Steps({ items }) {
  const { num } = useContent()
  return (
    <ol className="steps">
      {items.map((s, i) => (
        <li key={s.step}>
          <span className="step-num">{num(i + 1)}</span>
          <div>
            <strong>{s.step}</strong>
            <p>{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

// Nested boxes: each layer sits inside the one before it.
function Layers({ items }) {
  const [first, ...rest] = items
  return (
    <div className="layer">
      <strong>{first.name}</strong>
      <p>{first.text}</p>
      {rest.length > 0 && <Layers items={rest} />}
    </div>
  )
}

function NextWordDemo() {
  const { ui, basics: { demo } } = useContent()
  const [step, setStep] = useState(0)
  const done = step >= demo.steps.length
  const added = demo.steps.slice(0, step).map(([[word]]) => word)
  return (
    <div className="panel">
      <h3>{demo.title}</h3>
      <p className="small">{demo.text}</p>
      <p className="sentence" aria-live="polite">
        {demo.start}
        {added.map((word, i) => (
          <span key={i}> {i === step - 1 ? <mark>{word}</mark> : word}</span>
        ))}
        {!done && <span className="gap" aria-hidden="true" />}
      </p>
      {done ? (
        <p className="demo-done">{demo.done}</p>
      ) : (
        <ul className="guesses" aria-label={demo.options}>
          {demo.steps[step].map(([word, chance]) => (
            <li key={`${step}-${word}`}>
              <span>{word}</span>
              <span className="guess-track" aria-hidden="true"><i style={{ width: `${chance * 100}%` }} /></span>
              <span>{chance.toLocaleString(ui.locale, { style: 'percent' })}</span>
            </li>
          ))}
        </ul>
      )}
      <button className="btn btn-small" onClick={() => setStep(done ? 0 : step + 1)}>
        {done ? demo.restart : demo.next}
      </button>
      <p className="small">{demo.note}</p>
    </div>
  )
}

function Content() {
  const { basics } = useContent()
  const { ai, llm, how, wrong, terms, trust, myths, cta } = basics
  const [motion, toggleMotion] = useMotion()
  const main = useRef(null)
  useScrollReveal(main, motion)
  return (
    <main ref={main} className={motion ? 'motion' : undefined}>
      <section className="hero basics-hero" id="top">
        <div className="wrap">
          <div>
            <p className="eyebrow">{basics.eyebrow}</p>
            <h1>{basics.title}</h1>
            <p className="lead">{basics.lead}</p>
            <p className="example"><strong>{basics.ruleTitle}:</strong> {basics.rule}</p>
          </div>
          <Network motion={motion} onToggleMotion={toggleMotion} />
        </div>
      </section>

      <Section id="ai" eyebrow={ai.eyebrow} title={ai.title} intro={ai.intro} tint>
        <h3>{ai.layersTitle}</h3>
        <Layers items={ai.layers} />
      </Section>

      <Section id="llm" eyebrow={llm.eyebrow} title={llm.title} intro={llm.intro}>
        <div className="grid three">
          {llm.words.map((w) => (
            <div className="card" key={w.word}>
              <h3>{w.word}</h3>
              <p>{w.text}</p>
            </div>
          ))}
        </div>
        <WordMap motion={motion} />
        <h3 className="sub">{llm.toolsTitle}</h3>
        <ul className="toolkit">
          {llm.tools.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </Section>

      <Section id="how-it-works" eyebrow={how.eyebrow} title={how.title} intro={how.intro} tint>
        <h3>{how.trainTitle}</h3>
        <Steps items={how.train} />
        <h3 className="sub">{how.answerTitle}</h3>
        <Steps items={how.answer} />
        <TokenCutter />
        <NextWordDemo />
        <div className="watch">
          <strong>{wrong.title}</strong>
          <p>{wrong.text}</p>
        </div>
      </Section>

      <Section id="words" eyebrow={terms.eyebrow} title={terms.title}>
        <dl className="grid two terms">
          {terms.items.map((t) => (
            <div className="card" key={t.word}>
              <dt>{t.word}</dt>
              <dd>{t.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="trust" eyebrow={trust.eyebrow} title={trust.title} tint>
        <div className="grid two">
          <div className="light green">
            <h3>{trust.goodTitle}</h3>
            <ul>{trust.good.map((g) => <li key={g}>{g}</li>)}</ul>
          </div>
          <div className="light amber">
            <h3>{trust.checkTitle}</h3>
            <ul>{trust.check.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
        </div>
      </Section>

      <Section id="myths" eyebrow={myths.eyebrow} title={myths.title}>
        <div className="grid two">
          {myths.items.map((m) => <Myth key={m.myth} item={m} />)}
        </div>
      </Section>

      <section className="cta">
        <div className="wrap">
          <h2>{cta.title}</h2>
          <p>{cta.text}</p>
          <a className="btn btn-light" href={`${HOME}#what`}>{cta.button}</a>
        </div>
      </section>
    </main>
  )
}

export default function BasicsPage() {
  return (
    <Site page="basics" skipTo="#ai">
      <Content />
    </Site>
  )
}
