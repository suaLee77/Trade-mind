import { useEffect, useState } from 'react'
import { content } from './content'
import Waitlist from './components/Waitlist'
import { EMAIL_PATTERN, registerEmail } from './waitlist'
import './App.css'

function Header() {
  const [headerEmail, setHeaderEmail] = useState('')
  const [headerStatus, setHeaderStatus] = useState('')
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('trademind_theme') === 'dark' ? 'dark' : 'light'
    } catch {
      return 'light'
    }
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(nextTheme)
    try {
      localStorage.setItem('trademind_theme', nextTheme)
    } catch {
      return
    }
  }

  function handleHeaderSubmit(event) {
    event.preventDefault()
    const normalizedEmail = headerEmail.trim().toLowerCase()

    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setHeaderStatus(content.waitlist.error)
      return
    }

    try {
      registerEmail(normalizedEmail)
      setHeaderStatus(content.waitlist.done)
      setHeaderEmail('')
    } catch {
      setHeaderStatus(content.waitlist.done)
    }
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#top" aria-label={content.brand}>
          <span className="brand-mark" aria-hidden="true">
            TM
          </span>
          <span>{content.brand}</span>
        </a>
        <nav aria-label={content.navLabel}>
          {content.nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <form className="header-waitlist" onSubmit={handleHeaderSubmit} noValidate>
            <label className="sr-only" htmlFor="header-waitlist-email">
              {content.waitlist.ariaLabel}
            </label>
            <input
              id="header-waitlist-email"
              type="email"
              value={headerEmail}
              placeholder={content.waitlist.placeholder}
              aria-label={content.waitlist.ariaLabel}
              onChange={(event) => {
                setHeaderEmail(event.target.value)
                setHeaderStatus('')
              }}
            />
            <button type="submit">{content.waitlist.button}</button>
          </form>
          <button
            className="theme-toggle"
            type="button"
            aria-label={theme === 'dark' ? content.theme.lightLabel : content.theme.darkLabel}
            title={theme === 'dark' ? content.theme.lightLabel : content.theme.darkLabel}
            onClick={toggleTheme}
          >
            <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
          </button>
        </div>
        <p className="header-status sr-only" role="status" aria-live="polite">
          {headerStatus}
        </p>
      </div>
    </header>
  )
}

function App() {
  return (
    <div id="top">
      <Header />

      <main>
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">{content.hero.eyebrow}</p>
            <h1 id="hero-title">{content.hero.title}</h1>
            <p className="hero-description">{content.hero.description}</p>
            <a className="text-link" href="#waitlist">
              {content.hero.link}
              <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="visual-window">
              <div className="window-bar">
                <span />
                <span />
                <span />
              </div>
              <div className="chart-area">
                <div className="chart-grid" />
                <svg viewBox="0 0 440 230" role="presentation">
                  <path
                    className="chart-line"
                    d="M20 180 C70 170 75 120 125 145 C175 170 180 70 235 105 C285 138 300 58 350 82 C380 96 405 60 420 45"
                  />
                  <path
                    className="chart-fill"
                    d="M20 180 C70 170 75 120 125 145 C175 170 180 70 235 105 C285 138 300 58 350 82 C380 96 405 60 420 45 L420 230 L20 230 Z"
                  />
                </svg>
                <div className="chart-badge">{content.hero.chartLabel} <strong>{content.hero.chartCount}</strong></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section habits-section" id={content.habits.id} aria-labelledby="habits-title">
          <div className="section-heading">
            <h2 id="habits-title">{content.habits.title}</h2>
            <p>{content.habits.description}</p>
          </div>
          <div className="habit-grid">
            {content.habits.cards.map((card) => (
              <article className="habit-card" key={card.title}>
                <span className="card-number">{card.icon}</span>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section solution-section" id={content.solution.id} aria-labelledby="solution-title">
          <div className="section-heading">
            <p className="section-kicker">패턴을 발견하는 힘</p>
            <h2 id="solution-title">{content.solution.title}</h2>
            <p>{content.solution.description}</p>
          </div>
          <div className="solution-grid">
            {content.solution.cards.map((card) => (
              <article className="solution-card" key={card.title}>
                <div className={`solution-icon ${card.icon}`} aria-hidden="true">
                  {card.icon === 'chart' && <span className="bar chart-bar" />}
                  {card.icon === 'loss' && <span className="trend loss-trend" />}
                  {card.icon === 'report' && <span className="report-lines" />}
                </div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section process-section" id={content.process.id} aria-labelledby="process-title">
          <div className="section-heading">
            <h2 id="process-title">{content.process.title}</h2>
          </div>
          <ol className="process-list">
            {content.process.steps.map((step, index) => (
              <li key={step.title}>
                <span className="step-number">{index + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="process-notice">{content.process.notice}</p>
        </section>

        <section className="section faq-section" id={content.faq.id} aria-labelledby="faq-title">
          <div className="section-heading">
            <h2 id="faq-title">{content.faq.title}</h2>
          </div>
          <div className="faq-list">
            {content.faq.items.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="launch-section" id={content.launch.id} aria-labelledby="launch-title">
          <div>
            <h2 id="launch-title">{content.launch.title}</h2>
            <p>{content.launch.description}</p>
          </div>
        </section>

        <Waitlist />
      </main>

      <footer>
        <span className="brand-mark" aria-hidden="true">TM</span>
        <span>{content.footer}</span>
      </footer>
    </div>
  )
}

export default App
