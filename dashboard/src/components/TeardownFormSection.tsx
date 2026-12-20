'use client'

import { useRef, useState } from 'react'
import styles from './TeardownFormSection.module.css'
import { isCompanyEmail, PERSONAL_INBOX_MESSAGE } from '@/lib/companyEmail'

const MOTIONS = ['Outbound running', 'Founder-led sales', 'Inbound led', 'None yet']
const LEAKS = ['Wrong accounts', 'Unverified data', 'Broken sending', 'Replies not converting', 'CRM mess', 'Not sure yet']

type Status = 'idle' | 'sending' | 'logged' | 'already-logged' | 'articles' | 'error'

export default function TeardownFormSection() {
  const startedAt = useRef(Date.now())
  const [website, setWebsite] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [motion, setMotion] = useState('')
  const [leak, setLeak] = useState('')
  const [context, setContext] = useState('')
  const [showContext, setShowContext] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<Status>('idle')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const next: Record<string, string> = {}
    if (!/^(https?:\/\/)?[a-z0-9-]+(\.[a-z0-9-]+)+(\/\S*)?$/i.test(website.trim())) next.website = 'Enter your company website, for example yourcompany.com.'
    if (name.trim().length < 2) next.name = 'Enter your full name.'
    if (!isCompanyEmail(email)) next.email = PERSONAL_INBOX_MESSAGE
    if (!motion) next.motion = 'Pick your current pipeline motion.'
    if (!leak) next.leak = 'Pick where pipeline leaks most.'
    setErrors(next)
    if (Object.keys(next).length) return

    setStatus('sending')
    const honeypot = new FormData(e.currentTarget).get('company_fax')
    try {
      const res = await fetch('/api/teardown', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ website, name, email, motion, leak, context, company_fax: honeypot, started_at: startedAt.current }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        if (data.field) setErrors({ [data.field]: data.error })
        setStatus('error')
        return
      }
      if (data.qualified === false) setStatus('articles')
      else setStatus(data.status === 'already-logged' ? 'already-logged' : 'logged')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="diagnostic-form" className={styles.section} aria-labelledby="teardown-form-heading">
      <div className={styles.rule} />
      <div className={styles.grid}>
        <div>
          <h2 id="teardown-form-heading" className={styles.heading}>
            Tell us<br />where to<br /><span className={styles.slab}>look first.</span>
          </h2>
          <p className={styles.sub}>Five fields. <strong>We review targeting, data, sending and CRM wiring,</strong> then send written findings in priority order.</p>
          <div className={styles.ledger}>
            <div className={styles.row}><span className={styles.num}>01</span><p><strong>Written findings.</strong> Every leak named, fix for each.</p></div>
            <div className={styles.row}><span className={styles.num}>02</span><p><strong>Company email only.</strong> No personal inboxes.</p></div>
            <div className={styles.row}><span className={styles.num}>03</span><p><strong>Your call next.</strong> Build with us, or take the findings in-house.</p></div>
          </div>
        </div>

        <form className={styles.form} onSubmit={onSubmit} noValidate>
          <h3 className={styles.formHeading}>Request a GTM teardown</h3>
          <p className={styles.hint}>No preselected answers. What you pick is what we review.</p>

          <label className={styles.label} htmlFor="tf-website">Company website <span>*</span></label>
          <input id="tf-website" className={styles.input} type="url" autoComplete="organization" placeholder="yourcompany.com" value={website} onChange={(e) => setWebsite(e.target.value)} aria-describedby={errors.website ? 'tf-website-error' : undefined} />
          {errors.website && <p id="tf-website-error" className={styles.error} role="alert">{errors.website}</p>}

          <div className={styles.two}>
            <div>
              <label className={styles.label} htmlFor="tf-name">Full name <span>*</span></label>
              <input id="tf-name" className={styles.input} type="text" autoComplete="name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} aria-describedby={errors.name ? 'tf-name-error' : undefined} />
              {errors.name && <p id="tf-name-error" className={styles.error} role="alert">{errors.name}</p>}
            </div>
            <div>
              <label className={styles.label} htmlFor="tf-email">Company email <span>*</span></label>
              <input id="tf-email" className={styles.input} type="email" autoComplete="email" placeholder="you@yourcompany.com" value={email} onChange={(e) => setEmail(e.target.value)} aria-describedby={errors.email ? 'tf-email-error' : undefined} />
              {errors.email && <p id="tf-email-error" className={styles.error} role="alert">{errors.email}</p>}
            </div>
          </div>

          <fieldset className={styles.fieldset}>
            <legend className={styles.label}>Current pipeline motion <span>*</span></legend>
            <div className={styles.chips}>
              {MOTIONS.map((m) => (
                <button key={m} type="button" className={motion === m ? styles.chipActive : styles.chip} aria-pressed={motion === m} onClick={() => setMotion(m)}>{m}</button>
              ))}
            </div>
            {errors.motion && <p className={styles.error} role="alert">{errors.motion}</p>}
          </fieldset>

          <fieldset className={styles.fieldset}>
            <legend className={styles.label}>Where pipeline leaks most <span>*</span></legend>
            <div className={styles.chips}>
              {LEAKS.map((l) => (
                <button key={l} type="button" className={leak === l ? styles.chipActive : styles.chip} aria-pressed={leak === l} onClick={() => setLeak(l)}>{l}</button>
              ))}
            </div>
            {errors.leak && <p className={styles.error} role="alert">{errors.leak}</p>}
          </fieldset>

          <button type="button" className={styles.optionalToggle} aria-expanded={showContext} onClick={() => setShowContext(!showContext)}>
            <span>Add context <small>Optional. What you sell, your CRM, anything else.</small></span>
            <span className={styles.plus}>{showContext ? '−' : '+'}</span>
          </button>
          {showContext && (
            <textarea className={styles.input} rows={4} value={context} onChange={(e) => setContext(e.target.value)} placeholder="What you sell and who you sell to. CRM in use. Anything else we should look at." aria-label="Additional context" />
          )}

          {/* Honeypot, hidden from people, filled by bots */}
          <input type="text" name="company_fax" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', opacity: 0 }} />

          <button type="submit" className={styles.cta} disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending...' : 'Start with teardown'}
          </button>
          <p className={styles.note}>Company email only. If there is no pipeline motion yet, we point you to the articles first.</p>

          {status === 'logged' && <p className={styles.success} role="status">Request logged. Written findings come next, in priority order.</p>}
          {status === 'already-logged' && <p className={styles.success} role="status">Your request is already logged. No need to send it twice.</p>}
          {status === 'articles' && <p className={styles.success} role="status">No pipeline motion yet, so a teardown slot is not the right first step. Start with the articles above, then come back when outbound is running.</p>}
          {status === 'error' && <p className={styles.error} role="alert">Submission did not go through. Check the fields and try again.</p>}
        </form>
      </div>
    </section>
  )
}
