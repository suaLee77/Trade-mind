import { useState } from 'react'
import { content } from '../content'
import { EMAIL_PATTERN, readWaitlist, registerEmail } from '../waitlist'

function Waitlist() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('')
  const [registeredCount, setRegisteredCount] = useState(() => readWaitlist().length)

  function handleSubmit(event) {
    event.preventDefault()

    const normalizedEmail = email.trim().toLowerCase()
    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setStatus(content.waitlist.error)
      return
    }

    try {
      const nextEmails = registerEmail(normalizedEmail)
      setRegisteredCount(nextEmails.length)
    } catch {
      setStatus(content.waitlist.done)
      return
    }

    setStatus(content.waitlist.done)
    setEmail('')
  }

  return (
    <section
      className="waitlist-section"
      id={content.waitlist.id}
      aria-labelledby="waitlist-title"
    >
      <div className="waitlist-copy">
        <h2 id="waitlist-title">{content.waitlist.title}</h2>
        <p>{content.waitlist.description}</p>
      </div>

      <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
        <label className="sr-only" htmlFor="waitlist-email">
          {content.waitlist.ariaLabel}
        </label>
        <input
          id="waitlist-email"
          type="email"
          value={email}
          placeholder={content.waitlist.placeholder}
          aria-label={content.waitlist.ariaLabel}
          onChange={(event) => {
            setEmail(event.target.value)
            setStatus('')
          }}
        />
        <button type="submit">{content.waitlist.button}</button>
      </form>

      <p className="waitlist-status" role="status" aria-live="polite">
        {status}
      </p>
      <p className="waitlist-count">
        {content.waitlist.countPrefix} {registeredCount}
        {content.waitlist.countSuffix}
      </p>
    </section>
  )
}

export default Waitlist
