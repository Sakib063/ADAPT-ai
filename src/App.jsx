import { useRef, useState } from 'react'
import * as en from './content.js'
import { MethodStairs, Story } from './homeInteractive.jsx'
import { useMotion, useScrollReveal } from './motion.js'
import { BASICS, Section, Site, useContent } from './site.jsx'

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
      <div className="tab-panel" key={active} id="dept-panel" role="tabpanel" aria-labelledby={`tab-${active}`}>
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

function Content() {
  const {
    ui, brand, hero, problem, pillars, programme, craft, automation, safety, results,
    packages, toolkit, about, team, num,
  } = useContent()
  const [motion, toggleMotion] = useMotion()
  const main = useRef(null)
  useScrollReveal(main, motion)
  return (
    <>
      <main ref={main} className={motion ? 'motion' : undefined}>
        <Story motion={motion} onToggleMotion={toggleMotion} />
        <div className="wrap">
          <dl className="stats">
            {hero.stats.map((s) => (
              <div key={s.label}>
                <dt>{s.value}</dt>
                <dd>{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <Section {...ui.sections.problem} title={problem.title} tint>
          <div className="grid three">
            {problem.points.map((p) => (
              <div className="card" key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
          <p className="guide-link"><a href={BASICS}>{ui.basicsLink}</a></p>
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
          <MethodStairs motion={motion} />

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
    </>
  )
}

export default function App() {
  return (
    <Site page="home" skipTo="#what">
      <Content />
    </Site>
  )
}
