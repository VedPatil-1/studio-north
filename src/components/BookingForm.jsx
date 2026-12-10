import { useRef, useState } from 'react'
import { CalendarDays, ChevronDown, CircleCheck, LoaderCircle } from 'lucide-react'

const formName = 'project-inquiry'
const live = import.meta.env.VITE_FORM_MODE === 'netlify'
const services = ['Web Design', 'Web Development', 'UI/UX Design', 'Digital Strategy', 'Other']
const budgets = ['Below ₹10,000', '₹10,000–₹25,000', '₹25,000–₹50,000', '₹50,000+']

function validate(data) {
  const errors = {}
  const email = data.get('email')
  const phone = data.get('phone')
  const digitCount = phone.replace(/\D/g, '').length

  if (!data.get('full-name')) errors['full-name'] = 'Enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Enter a valid email address.'
  if (!/^\+?[\d().\s-]+$/.test(phone) || digitCount < 7 || digitCount > 15) {
    errors.phone = 'Enter a phone number with 7 to 15 digits.'
  }
  if (!data.get('description')) errors.description = 'Tell us a little about your project.'
  return errors
}

async function sendInquiry(data) {
  if (!live) {
    await new Promise(resolve => setTimeout(resolve, 250))
    sessionStorage.setItem('studio-north:last-demo-inquiry', JSON.stringify({
      ...Object.fromEntries(data), savedAt: new Date().toISOString(),
    }))
    return
  }

  const setup = await fetch('/', { cache: 'no-store', signal: AbortSignal.timeout(12000) })
  if (!setup.ok) throw new Error('Form setup unavailable')
  const page = new DOMParser().parseFromString(await setup.text(), 'text/html')
  // Netlify injects this input when it registers the static form.
  if (!page.querySelector('form[name="project-inquiry"] input[name="form-name"][value="project-inquiry"]')) {
    throw new Error('Netlify form detection is not active')
  }

  const response = await fetch('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams(data),
    signal: AbortSignal.timeout(12000),
  })
  if (!response.ok) throw new Error('Form submission failed')
}

function Field({ name, label, required = false, error, wide = false, children }) {
  return (
    <div className={wide ? 'field field-wide' : 'field'}>
      <label htmlFor={name}>{label} {required && <span aria-hidden="true">*</span>}</label>
      {children({
        id: name,
        name,
        required,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': error ? `${name}-error` : undefined,
      })}
      {error && <p className="field-error" id={`${name}-error`}>{error}</p>}
    </div>
  )
}

function Select({ settings, placeholder, options }) {
  return <div className="select-wrap"><select {...settings} defaultValue=""><option value="">{placeholder}</option>{options.map(option => <option key={option}>{option}</option>)}</select><ChevronDown size={16} aria-hidden="true" /></div>
}

export default function BookingForm() {
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const pending = useRef(false)
  const busy = status === 'submitting'

  async function onSubmit(event) {
    event.preventDefault()
    if (pending.current) return

    const form = event.currentTarget
    const data = new FormData(form)
    for (const [key, value] of data) data.set(key, value.trim())
    const issues = validate(data)
    const firstError = Object.keys(issues)[0]
    setErrors(issues)
    if (firstError) {
      setStatus('invalid')
      requestAnimationFrame(() => form.elements.namedItem(firstError)?.focus())
      return
    }

    pending.current = true
    setStatus('submitting')
    try {
      if (data.get('bot-field')) throw new Error('Unexpected data')
      await sendInquiry(data)
      form.reset()
      setStatus('success')
    } catch {
      setStatus('error')
    } finally {
      pending.current = false
    }
  }

  function clearFieldError(event) {
    const { name } = event.target
    if (errors[name]) setErrors(current => ({ ...current, [name]: undefined }))
    if (status === 'success') setStatus('idle')
  }

  return (
    <section id="contact" className="contact" tabIndex={-1} aria-labelledby="contact-title">
      <div className="shell contact-grid">
        <div className="contact-copy" data-reveal>
          <p className="eyebrow"><span /> Consultation</p>
          <h2 id="contact-title">Let’s make your next move.</h2>
          <p>Tell us what you’re building and where you’d like help. We’ll review your brief before we get in touch to arrange a free consultation.</p>
          <div className="contact-note"><CalendarDays size={22} aria-hidden="true" /><div><strong>Free consultation</strong><p>Suggest a date that works for you.</p></div></div>
        </div>
        <form className="booking-form" data-reveal name={formName} method="post" noValidate onSubmit={onSubmit} onChange={clearFieldError}>
          <input type="hidden" name="form-name" value={formName} />
          <div hidden><label>Leave this blank <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></div>
          <h3>Tell us about your project</h3>
          <p className="form-intro">Fields marked with an asterisk are required.</p>
          {!live && <p className="demo-note"><strong>Demo mode.</strong> Your inquiry stays in this browser tab. Use sample details.</p>}
          <fieldset disabled={busy} className="fields" aria-label="Project inquiry details">
            <Field name="full-name" label="Full Name" required error={errors['full-name']}>
              {settings => <input {...settings} autoComplete="name" placeholder="e.g. Aditi Shah" maxLength={120} />}
            </Field>
            <Field name="email" label="Email Address" required error={errors.email}>
              {settings => <input {...settings} type="email" autoComplete="email" placeholder="you@example.com" maxLength={254} />}
            </Field>
            <Field name="phone" label="Phone Number" required error={errors.phone}>
              {settings => <input {...settings} type="tel" autoComplete="tel" placeholder="+91 98765 43210" maxLength={40} />}
            </Field>
            <Field name="company" label="Company Name">
              {settings => <input {...settings} autoComplete="organization" placeholder="Your company (optional)" maxLength={160} />}
            </Field>
            <Field name="service" label="Service Required">
              {settings => <Select settings={settings} placeholder="Select a service" options={services} />}
            </Field>
            <Field name="budget" label="Project Budget">
              {settings => <Select settings={settings} placeholder="Select a budget range" options={budgets} />}
            </Field>
            <Field name="consultation-date" label="Preferred Consultation Date" wide>
              {settings => <input {...settings} type="date" />}
            </Field>
            <Field name="description" label="Project Description" required wide error={errors.description}>
              {settings => <textarea {...settings} rows={4} maxLength={3000} placeholder="What are you building? Share your goals, scope or ideal timeline." />}
            </Field>
          </fieldset>
          <button className="button submit" disabled={busy} type="submit">
            {busy && <LoaderCircle className="spinner" size={17} aria-hidden="true" />}
            {busy ? 'Submitting…' : 'Submit Project Inquiry'}
          </button>
          <div role="status" aria-atomic="true">
            {status === 'success' && <p className="form-status success"><CircleCheck size={20} aria-hidden="true" />{live ? 'Your inquiry was submitted. We’ll be in touch to discuss next steps.' : 'Demo inquiry saved in this tab. No inquiry was sent.'}</p>}
          </div>
          <div role="alert" aria-atomic="true">
            {status === 'invalid' && <p className="form-status failure">Review the highlighted fields and try again.</p>}
            {status === 'error' && <p className="form-status failure">{live ? 'We couldn’t confirm your submission. Your details are still here. Please try again.' : 'Your browser couldn’t save the demo inquiry. Enable session storage and try again.'}</p>}
          </div>
        </form>
      </div>
    </section>
  )
}
