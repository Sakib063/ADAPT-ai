import { useState } from 'react'
import {
  brand, hero, problem, pillars, method, programme, departments, craft, prompts,
  automation, safety, results, packages, toolkit, faqs, about, team,
} from './content.js'

const nav = [
  ['what', 'What we do'],
  ['how', 'How we work'],
  ['teams', 'Use cases'],
  ['safe', 'Safe use'],
  ['packages', 'Packages'],
  ['about', 'About us'],
  ['faq', 'FAQ'],
]

function Section({ id, eyebrow, title, intro, children, tint }) {
  return (
    <section id={id} className={tint ? 'section tint' : 'section'}>
      <div className="wrap">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        {title && <h2>{title}</h2>}
        {intro && <p className="intro">{intro}</p>}
        {children}
      </div>
    </section>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="header">
      <div className="wrap header-inner">
        <a href="#top" className="logo" onClick={() => setOpen(false)}>
          <span className="logo-mark" aria-hidden="true">A</span>
          <span className="logo-text">
            {brand.name}
            <small>{brand.fullName}</small>
          </span>
        </a>
        <button
          className="menu-btn"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="site-nav" className={open ? 'nav open' : 'nav'}>
          {nav.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="btn btn-small" href="#contact" onClick={() => setOpen(false)}>Talk to us</a>
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <p className="eyebrow">{hero.eyebrow}</p>
        <h1>{hero.title}</h1>
        <p className="lead">{hero.lead}</p>
        <div className="actions">
          <a className="btn" href="#contact">Book a discovery call</a>
          <a className="btn btn-ghost" href="#how">See how it works</a>
        </div>
        <dl className="stats">
          {hero.stats.map((s) => (
            <div key={s.label}>
              <dt>{s.value}</dt>
              <dd>{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function Departments() {
  const [active, setActive] = useState(0)
  const d = departments[active]
  return (
    <div className="tabs">
      <div className="tab-list" role="tablist" aria-label="Departments">
        {departments.map((dep, i) => (
          <button
            key={dep.name}
            role="tab"
            id={`tab-${i}`}
            aria-selected={i === active}
            aria-controls="dept-panel"
            className={i === active ? 'tab active' : 'tab'}
            onClick={() => setActive(i)}
          >
            {dep.name}
          </button>
        ))}
      </div>
      <div className="tab-panel" id="dept-panel" role="tabpanel" aria-labelledby={`tab-${active}`}>
        <div>
          <h3>What {d.name.toLowerCase()} teams use AI for</h3>
          <ul className="checks">
            {d.tasks.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
        <aside className="watch">
          <strong>Watch out</strong>
          <p>{d.watch}</p>
        </aside>
      </div>
    </div>
  )
}

function PromptDemo() {
  const [strong, setStrong] = useState(true)
  return (
    <div className="prompt-demo">
      <div className="toggle" role="group" aria-label="Prompt example">
        <button className={!strong ? 'on' : ''} aria-pressed={!strong} onClick={() => setStrong(false)}>Weak prompt</button>
        <button className={strong ? 'on' : ''} aria-pressed={strong} onClick={() => setStrong(true)}>Strong prompt</button>
      </div>
      <pre className={strong ? 'prompt good' : 'prompt bad'}>{strong ? prompts.strong : prompts.weak}</pre>
      <p className="small">
        {strong
          ? 'Clear role, task, audience, format and limits. Usable on the first or second try.'
          : 'Too vague. The AI has to guess, and guesses are where mistakes come from.'}
      </p>
    </div>
  )
}

function Results() {
  const max = Math.max(...results.rows.map((r) => r.before))
  return (
    <div className="results">
      <div className="legend" aria-hidden="true">
        <span><i className="sw before" /> Before</span>
        <span><i className="sw after" /> With AI</span>
      </div>
      {results.rows.map((r) => (
        <div className="bar-row" key={r.task}>
          <span className="bar-label">{r.task}</span>
          <div className="bars">
            <div className="bar before" style={{ width: `${(r.before / max) * 100}%` }}>
              <span>{r.before} min</span>
            </div>
            <div className="bar after" style={{ width: `${(r.after / max) * 100}%` }}>
              <span>{r.after} min</span>
            </div>
          </div>
        </div>
      ))}
      <p className="small">{results.note}</p>
    </div>
  )
}

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <div className="faq">
      {faqs.map((f, i) => (
        <div className="faq-item" key={f.q}>
          <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            <span>{f.q}</span>
            <span className="plus" aria-hidden="true">{open === i ? '−' : '+'}</span>
          </button>
          {open === i && <p>{f.a}</p>}
        </div>
      ))}
    </div>
  )
}

export default function App() {
  return (
    <>
      <a className="skip" href="#what">Skip to content</a>
      <Header />
      <main>
        <Hero />

        <Section eyebrow="The problem" title={problem.title} tint>
          <div className="grid three">
            {problem.points.map((p) => (
              <div className="card" key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="what"
          eyebrow="What we do"
          title="We don’t just teach ChatGPT. We change how the work gets done."
          intro="Engineers who understand both the tools and the people using them. Three parts, always together:"
        >
          <div className="grid three">
            {pillars.map((p, i) => (
              <div className="card pillar" key={p.key}>
                <span className="num">0{i + 1}</span>
                <h3>{p.key}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="how"
          eyebrow="How we work"
          title="A simple, repeatable method"
          intro="Every engagement follows the same seven steps, starting with the work, not the tool."
          tint
        >
          <ol className="steps">
            {method.map((m, i) => (
              <li key={m.step}>
                <span className="step-num">{i + 1}</span>
                <div>
                  <strong>{m.step}</strong>
                  <p>{m.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <h3 className="sub">The full programme at a glance</h3>
          <div className="timeline">
            {programme.map((p) => (
              <div className="phase" key={p.phase}>
                <span className="when">{p.when}</span>
                <h4>{p.phase}</h4>
                <ul>
                  {p.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <p className="small">
            Two 90-minute sessions a week, mostly hands-on. Groups of 12–20. Short sessions for leadership.
          </p>
        </Section>

        <Section
          id="teams"
          eyebrow="Use cases"
          title="Built around each team’s real work"
          intro="Every department practises on its own documents, reports and emails. Pick a team:"
        >
          <Departments />
        </Section>

        <Section
          eyebrow="Skills we teach"
          title="Better prompts, better results"
          intro="One easy formula, used in every session."
          tint
        >
          <div className="craft-layout">
            <ul className="craft">
              {craft.map((c) => (
                <li key={c.letter}>
                  <span className="letter">{c.letter}</span>
                  <div>
                    <strong>{c.word}</strong>
                    <p>{c.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <PromptDemo />
          </div>
        </Section>

        <Section
          eyebrow="Automation"
          title="From a saved prompt to a workflow that runs itself"
          intro="We move teams up one level at a time, and only when the level below works. The more sensitive the data, the more the work stays in your own tools."
        >
          <div className="levels">
            {automation.map((a) => (
              <div className="level" key={a.level}>
                <span className="level-num">Level {a.level}</span>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </div>
            ))}
          </div>
          <div className="example">
            <strong>Example: monthly salary process.</strong> AI helps build the salary sheet formulas, the
            automatic mistake checks and a Word mail merge for payslips, all tested on made-up rows. Each
            month, Excel and Word do the work on the payroll officer’s own computer. The AI never sees a real
            name or salary.
          </div>
        </Section>

        <Section
          id="safe"
          eyebrow="Safe use"
          title="Responsible AI is part of every session"
          intro="Staff learn not to rely on AI blindly, not to share confidential information, and to check everything before it goes out."
          tint
        >
          <div className="lights">
            {safety.lights.map((l) => (
              <div className={`light ${l.tone}`} key={l.tone}>
                <strong>{l.label}</strong>
                <p>{l.text}</p>
              </div>
            ))}
          </div>
          <ul className="rules">
            {safety.rules.map((r) => <li key={r}>{r}</li>)}
          </ul>
        </Section>

        <Section
          eyebrow="Results"
          title="We measure the work, not just the usage"
          intro={`We track ${results.kpis.join(', ').toLowerCase()}, before the programme, at week 8 and at day 90.`}
        >
          <Results />
        </Section>

        <Section
          id="packages"
          eyebrow="Packages"
          title="Start small or go company-wide"
          tint
        >
          <div className="grid three">
            {packages.map((p) => (
              <div className={p.featured ? 'card package featured' : 'card package'} key={p.name}>
                {p.featured && <span className="badge">Most complete</span>}
                <h3>{p.name}</h3>
                <p className="pkg-meta">{p.length} · {p.for}</p>
                <ul className="checks">
                  {p.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <h3 className="sub">Every client keeps the toolkit</h3>
          <ul className="toolkit">
            {toolkit.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </Section>

        <Section id="about" eyebrow="About us" title={about.title}>
          <div className="about">
            <div className="about-text">
              {about.paragraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </div>
            <ul className="values">
              {about.values.map((v) => (
                <li key={v.title}>
                  <strong>{v.title}</strong>
                  <p>{v.text}</p>
                </li>
              ))}
            </ul>
          </div>

          <h3 className="sub">Meet the team</h3>
          <div className="team">
            {team.map((m, i) => (
              <article className="member" key={m.role}>
                <div className="avatar" aria-hidden="true">
                  {m.role.split(/[\s&]+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('')}
                </div>
                <h4>{m.name}</h4>
                <p className="member-role">{m.role}</p>
                <p className="member-bio">{m.bio}</p>
                <ul className="tags">
                  {m.focus.map((f) => <li key={f}>{f}</li>)}
                </ul>
                <span className="sr-only">Team member {i + 1} of {team.length}</span>
              </article>
            ))}
          </div>
        </Section>

        <Section id="faq" eyebrow="FAQ" title="Common questions" tint>
          <Faq />
        </Section>

        <section id="contact" className="cta">
          <div className="wrap">
            <h2>Find the two hours a week your team could get back</h2>
            <p>
              A free 30-minute discovery call. We look at one real task together and show you what an
              AI-assisted version could look like.
            </p>
            <a className="btn btn-light" href={`mailto:${brand.email}?subject=Discovery%20call`}>
              Book a discovery call
            </a>
          </div>
        </section>
      </main>

      {/* <footer className="footer">
        <div className="wrap footer-inner">
          <span>{brand.name}: {brand.fullName}</span>
          <a href={`mailto:${brand.email}`}>{brand.email}</a>
        </div>
      </footer> */}
    </>
  )
}
