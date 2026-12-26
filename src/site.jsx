import { createContext, useContext, useEffect, useState } from 'react'
import * as en from './content.js'
import * as bn from './content.bn.js'

const languages = { en, bn }
const LANG_KEY = 'adapt-lang'
const ContentContext = createContext(en)

// Pages are separate HTML files, so links between them are full paths.
export const HOME = import.meta.env.BASE_URL
export const BASICS = `${HOME}ai-basics/`

// All text in the current language, plus num() to write numbers in that language's digits.
export function useContent() {
  const content = useContext(ContentContext)
  const num = (n, digits = 1) => n.toLocaleString(content.ui.locale, { minimumIntegerDigits: digits })
  return { ...content, num }
}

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

export function Section({ id, eyebrow, title, intro, children, tint }) {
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

function Header({ page, lang, onLangChange }) {
  const { ui, brand } = useContent()
  const [open, setOpen] = useState(false)
  const home = page === 'home' ? '' : HOME
  return (
    <header className="header">
      <div className="wrap header-inner">
        <a href={home || '#top'} className="logo" onClick={() => setOpen(false)}>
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
          {open ? ui.close : ui.menu}
        </button>
        <nav id="site-nav" className={open ? 'nav open' : 'nav'}>
          {ui.nav.map(([id, label]) => (
            <a key={id} href={`${home}#${id}`} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a href={BASICS} aria-current={page === 'basics' ? 'page' : undefined} onClick={() => setOpen(false)}>{ui.basicsNav}</a>
          <a className="btn btn-small" href={`${home}#contact`} onClick={() => setOpen(false)}>{ui.talk}</a>
        </nav>
        <LanguageSwitch lang={lang} onChange={onLangChange} />
      </div>
    </header>
  )
}

// Page shell: language, page title and header. `page` is 'home' or 'basics'.
export function Site({ page, skipTo, children }) {
  const [lang, setLang] = useState(initialLang)
  const content = languages[lang]
  const { ui } = content
  const { pageTitle, pageDescription } = page === 'home' ? ui : content[page]

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = pageTitle
    document.querySelector('meta[name="description"]')?.setAttribute('content', pageDescription)
  }, [lang, pageTitle, pageDescription])

  // Arriving from another page at e.g. /#teams: the browser looks for the section before
  // React has drawn it, so scroll there once it exists.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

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
      <a className="skip" href={skipTo}>{ui.skip}</a>
      <Header page={page} lang={lang} onLangChange={changeLang} />
      {children}
    </ContentContext.Provider>
  )
}
