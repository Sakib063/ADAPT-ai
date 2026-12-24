import { createContext, useContext, useEffect, useState } from 'react'
import * as en from './content.js'
import * as bn from './content.bn.js'

const languages = { en, bn }
const LANG_KEY = 'adapt-lang'
const ContentContext = createContext(en)
const useContent = () => useContext(ContentContext)

// A saved choice wins, then the browser's language, then English.
function initialLang() {
  try {
    const saved = localStorage.getItem(LANG_KEY)
    if (Object.hasOwn(languages, saved)) return saved
  } catch {
    // Storage can be blocked; fall through to the browser's language.
  }
  return navigator.language?.toLowerCase().startsWith('bn') ? 'bn' : 'en'
}

function LanguageSwitch({ lang, onChange }) {
  const { ui } = useContent()
  return (
    <div className="toggle lang-switch" role="group" aria-label={ui.language}>
      {[['en', 'EN', 'English'], ['bn', 'বাংলা', 'বাংলা']].map(([code, label, name]) => (
        <button
          key={code}
          lang={code}
          aria-label={name}
          className={lang === code ? 'on' : ''}
          aria-pressed={lang === code}
          onClick={() => onChange(code)}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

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

function Header({ lang, onLangChange }) {
  const { ui, brand } = useContent()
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
        <LanguageSwitch lang={lang} onChange={onLangChange} />
        <button
          className="menu-btn"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? ui.close : ui.menu}
        </button>
        <nav id="site-nav" className={open ? 'nav open' : 'nav'}>
          {ui.nav.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="btn btn-small" href="#contact" onClick={() => setOpen(false)}>{ui.talk}</a>
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  const { ui, hero } = useContent()
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <p className="eyebrow">{hero.eyebrow}</p>
        <h1>{hero.title}</h1>
        <p className="lead">{hero.lead}</p>
        <div className="actions">
          <a className="btn" href="#contact">{ui.bookCall}</a>
          <a className="btn btn-ghost" href="#how">{ui.seeHow}</a>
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
  const { ui, departments } = useContent()
  const [active, setActive] = useState(0)
  const d = departments[active]
  return (
    <div className="tabs">
      <div className="tab-list" role="tablist" aria-label={ui.departments}>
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
          <h3>{ui.departmentHeading(d.name)}</h3>
          <ul className="checks">
            {d.tasks.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
        <aside className="watch">
          <strong>{ui.watchOut}</strong>
          <p>{d.watch}</p>
        </aside>
      </div>
    </div>
  )
}

function PromptDemo() {
  const { ui, prompts } = useContent()
  const [strong, setStrong] = useState(true)
  return (
    <div className="prompt-demo">
      <div className="toggle" role="group" aria-label={ui.promptExample}>
        <button className={!strong ? 'on' : ''} aria-pressed={!strong} onClick={() => setStrong(false)}>{ui.weakPrompt}</button>
        <button className={strong ? 'on' : ''} aria-pressed={strong} onClick={() => setStrong(true)}>{ui.strongPrompt}</button>
      </div>
      <pre className={strong ? 'prompt good' : 'prompt bad'}>{strong ? prompts.strong : prompts.weak}</pre>
      <p className="small">
        {strong ? ui.strongNote : ui.weakNote}
      </p>
    </div>
  )
}

function Results() {
  const { ui, results } = useContent()
  const max = Math.max(...results.rows.map((r) => r.before))
  return (
    <div className="results">
      <div className="legend" aria-hidden="true">
        <span><i className="sw before" /> {ui.before}</span>
        <span><i className="sw after" /> {ui.withAi}</span>
      </div>
      {results.rows.map((r) => (
        <div className="bar-row" key={r.task}>
          <span className="bar-label">{r.task}</span>
          <div className="bars">
            <div className="bar before" style={{ width: `${(r.before / max) * 100}%` }}>
              <span>{r.before.toLocaleString(ui.locale)} {ui.minutes}</span>
            </div>
            <div className="bar after" style={{ width: `${(r.after / max) * 100}%` }}>
              <span>{r.after.toLocaleString(ui.locale)} {ui.minutes}</span>
            </div>
          </div>
        </div>
      ))}
      <p className="small">{results.note}</p>
    </div>
  )
}

function Faq() {
  const { faqs } = useContent()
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
  const [lang, setLang] = useState(initialLang)
  const content = languages[lang]
  const {
    ui, brand, problem, pillars, method, programme, craft, automation, safety, results,
    packages, toolkit, about, team,
  } = content
  const num = (n, digits = 1) => n.toLocaleString(ui.locale, { minimumIntegerDigits: digits })

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = ui.pageTitle
    document.querySelector('meta[name="description"]')?.setAttribute('content', ui.pageDescription)
  }, [lang, ui])

  function changeLang(next) {
    setLang(next)
    try {
      localStorage.setItem(LANG_KEY, next)
    } catch {
      // Storage can be blocked; the switch still works for this visit.
    }
  }

  return (
    <ContentContext.Provider value={content}>
      <a className="skip" href="#what">{ui.skip}</a>
      <Header lang={lang} onLangChange={changeLang} />
      <main>
        <Hero />

        <Section {...ui.sections.problem} title={problem.title} tint>
          <div className="grid three">
            {problem.points.map((p) => (
              <div className="card" key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="what" {...ui.sections.what}>
          <div className="grid three">
            {pillars.map((p, i) => (
              <div className="card pillar" key={p.key}>
                <span className="num">{num(i + 1, 2)}</span>
                <h3>{p.key}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="how" {...ui.sections.how} tint>
          <ol className="steps">
            {method.map((m, i) => (
              <li key={m.step}>
                <span className="step-num">{num(i + 1)}</span>
                <div>
                  <strong>{m.step}</strong>
                  <p>{m.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <h3 className="sub">{ui.programmeTitle}</h3>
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
          <p className="small">{ui.programmeNote}</p>
        </Section>

        <Section id="teams" {...ui.sections.teams}>
          <Departments />
        </Section>

        <Section {...ui.sections.skills} tint>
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

        <Section {...ui.sections.automation}>
          <div className="levels">
            {automation.map((a) => (
              <div className="level" key={a.level}>
                <span className="level-num">{ui.level} {num(a.level)}</span>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </div>
            ))}
          </div>
          <div className="example">
            <strong>{ui.exampleTitle}</strong> {ui.exampleText}
          </div>
        </Section>

        <Section id="safe" {...ui.sections.safe} tint>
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

        <Section {...ui.sections.results} intro={ui.resultsIntro(results.kpis)}>
          <Results />
        </Section>

        <Section id="packages" {...ui.sections.packages} tint>
          <div className="grid three">
            {packages.map((p) => (
              <div className={p.featured ? 'card package featured' : 'card package'} key={p.name}>
                {p.featured && <span className="badge">{ui.mostComplete}</span>}
                <h3>{p.name}</h3>
                <p className="pkg-meta">{p.length} · {p.for}</p>
                <ul className="checks">
                  {p.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <h3 className="sub">{ui.toolkitTitle}</h3>
          <ul className="toolkit">
            {toolkit.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </Section>

        <Section id="about" {...ui.sections.about} title={about.title}>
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

          <h3 className="sub">{ui.teamTitle}</h3>
          <div className="team">
            {team.map((m, i) => (
              <article className="member" key={m.role}>
                <div className="avatar" aria-hidden="true">
                  {/* English initials in both languages: Bangla letters don't abbreviate well */}
                  {en.team[i].role.split(/[\s&]+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('')}
                </div>
                <h4>{m.name}</h4>
                <p className="member-role">{m.role}</p>
                <p className="member-bio">{m.bio}</p>
                <ul className="tags">
                  {m.focus.map((f) => <li key={f}>{f}</li>)}
                </ul>
                <span className="sr-only">{ui.teamMember(num(i + 1), num(team.length))}</span>
              </article>
            ))}
          </div>
        </Section>

        <Section id="faq" {...ui.sections.faq} tint>
          <Faq />
        </Section>

        <section id="contact" className="cta">
          <div className="wrap">
            <h2>{ui.ctaTitle}</h2>
            <p>{ui.ctaText}</p>
            <a className="btn btn-light" href={`mailto:${brand.email}?subject=${encodeURIComponent(ui.mailSubject)}`}>
              {ui.bookCall}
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
    </ContentContext.Provider>
  )
}
