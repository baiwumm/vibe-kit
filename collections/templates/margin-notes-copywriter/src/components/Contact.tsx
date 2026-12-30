import { useState, type ChangeEvent, type FormEvent } from 'react'
import { motion } from 'motion/react'
import { ArrowRight, Check } from 'lucide-react'

import { content } from '../content'
import {
  EMPTY_CONTACT,
  hasErrors,
  validateContact,
  validateEmail,
  type ContactErrors,
  type ContactField,
  type ContactValues,
  type EmailError,
  type NeedId,
} from '../lib/forms'
import { cx } from '../lib/cx'
import { usePrefersReducedMotion } from '../lib/usePrefersReducedMotion'
import { Container } from './Container'
import { Rich, STROKE_BOX } from './Rich'
import { Reveal } from './Reveal'

const FIELD =
  'w-full rounded-md border border-ink/25 bg-paper px-3.5 py-2.5 text-[15px] leading-snug text-ink transition-colors duration-150 placeholder:text-muted/55 focus:border-ink focus:outline-hidden focus:ring-2 focus:ring-ink'
const FIELD_INVALID = 'border-ink'
const LABEL = 'block text-[14px] font-medium text-ink'
const HEADING =
  'font-display text-[36px] font-black leading-[1.05] tracking-[-0.015em] text-ink sm:text-[42px] lg:text-[44px]'
const PILL_BUTTON =
  'inline-flex items-center gap-2 rounded-full bg-ink px-6 text-[15px] font-semibold text-paper transition-colors duration-150 hover:bg-ink/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:opacity-60'

type FieldErrorProps = {
  id: string
  message: string
}

/** Inline validation note that sits directly under its field and announces itself. */
function FieldError({ id, message }: FieldErrorProps) {
  return (
    <p id={id} role="alert" className="mt-1.5 flex items-start gap-2 font-mono text-[12px] leading-snug text-ink">
      <span aria-hidden="true" className="mt-[0.42em] size-1.5 shrink-0 rounded-full bg-ink" />
      <span>{message}</span>
    </p>
  )
}

type FormSuccessProps = {
  text: string
}

/** Marker-backed confirmation that fades in over 200ms (instantly with reduced motion). */
function FormSuccess({ text }: FormSuccessProps) {
  const reduced = usePrefersReducedMotion()

  return (
    <motion.p
      role="status"
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={reduced ? { duration: 0 } : { duration: 0.2, ease: 'easeOut' }}
      className="mt-4 border-l-2 border-ink bg-marker px-3.5 py-2.5 text-[14px] font-medium leading-snug text-ink"
    >
      {text}
    </motion.p>
  )
}

/** Newsletter sign-up: one email field, inline error, local-only success note. */
function Newsletter() {
  const { newsletter } = content.contact
  const [email, setEmail] = useState('')
  const [error, setError] = useState<EmailError>(null)
  const [done, setDone] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextError = validateEmail(email)

    if (nextError) {
      setError(nextError)
      setDone(false)
      return
    }

    setError(null)
    setDone(true)
    setEmail('')
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const value = event.target.value
    setEmail(value)
    if (done) setDone(false)
    if (error) setError(validateEmail(value))
  }

  const errorMessage =
    error === 'required' ? newsletter.errors.required : error === 'invalid' ? newsletter.errors.invalid : null

  return (
    <div>
      <h2 id="newsletter-title" className={HEADING}>
        <Rich text={newsletter.title} boxClass={STROKE_BOX.heading} />
      </h2>
      <p className="mt-4 max-w-[48ch] text-[16px] leading-relaxed text-muted">{newsletter.body}</p>

      <form noValidate onSubmit={handleSubmit} className="mt-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
          <div className="min-w-0 flex-1">
            <label htmlFor="newsletter-email" className="sr-only">
              {newsletter.emailLabel}
            </label>
            <input
              id="newsletter-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder={newsletter.emailPlaceholder}
              value={email}
              onChange={handleChange}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? 'newsletter-email-error' : undefined}
              className={cx(FIELD, 'h-11.5', error && FIELD_INVALID)}
            />
            {errorMessage ? <FieldError id="newsletter-email-error" message={errorMessage} /> : null}
          </div>
          <button type="submit" className={cx(PILL_BUTTON, 'h-11.5 shrink-0 justify-center')}>
            {newsletter.submit}
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
        {done ? <FormSuccess text={newsletter.success} /> : null}
      </form>
    </div>
  )
}

/** Project enquiry form with required name, email, at least one need and a 20+ char note. */
function ContactForm() {
  const { form } = content.contact
  const [values, setValues] = useState<ContactValues>(EMPTY_CONTACT)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [done, setDone] = useState(false)
  const [sentName, setSentName] = useState('')

  function update<K extends keyof ContactValues>(key: K, value: ContactValues[K]) {
    const next = { ...values, [key]: value }
    setValues(next)

    if (done) setDone(false)

    // Only re-check fields that already show an error, so untouched fields stay quiet.
    if (hasErrors(errors)) {
      const fresh = validateContact(next)
      const kept: ContactErrors = {}
      for (const field of Object.keys(errors) as ContactField[]) {
        if (fresh[field]) kept[field] = fresh[field]
      }
      setErrors(kept)
    }
  }

  function toggleNeed(id: NeedId) {
    const needs = values.needs.includes(id)
      ? values.needs.filter((item) => item !== id)
      : [...values.needs, id]
    update('needs', needs)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validateContact(values)
    setErrors(nextErrors)

    if (hasErrors(nextErrors)) {
      setDone(false)
      return
    }

    setSentName(values.name.trim())
    setDone(true)
    setValues(EMPTY_CONTACT)
  }

  const nameError = errors.name ? form.errors.name : null
  const emailError =
    errors.email === 'required' ? form.errors.emailRequired : errors.email === 'invalid' ? form.errors.emailInvalid : null
  const needsError = errors.needs ? form.errors.needs : null
  const messageError =
    errors.message === 'required'
      ? form.errors.messageRequired
      : errors.message === 'tooShort'
        ? form.errors.messageTooShort
        : null
  const messageCount = Math.min(values.message.trim().length, 20)

  return (
    <div>
      <h2 id="contact-form-title" className={HEADING}>
        <Rich text={form.title} boxClass={STROKE_BOX.heading} />
      </h2>
      <p className="mt-4 max-w-[46ch] text-[16px] leading-relaxed text-muted">{form.body}</p>

      <form noValidate onSubmit={handleSubmit} className="mt-6 space-y-5">
        <div>
          <label htmlFor="contact-name" className={LABEL}>
            {form.nameLabel}
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder={form.namePlaceholder}
            value={values.name}
            onChange={(event) => update('name', event.target.value)}
            aria-invalid={nameError ? true : undefined}
            aria-describedby={nameError ? 'contact-name-error' : undefined}
            className={cx(FIELD, 'mt-1.5', nameError && FIELD_INVALID)}
          />
          {nameError ? <FieldError id="contact-name-error" message={nameError} /> : null}
        </div>

        <div>
          <label htmlFor="contact-email" className={LABEL}>
            {form.emailLabel}
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder={form.emailPlaceholder}
            value={values.email}
            onChange={(event) => update('email', event.target.value)}
            aria-invalid={emailError ? true : undefined}
            aria-describedby={emailError ? 'contact-email-error' : undefined}
            className={cx(FIELD, 'mt-1.5', emailError && FIELD_INVALID)}
          />
          {emailError ? <FieldError id="contact-email-error" message={emailError} /> : null}
        </div>

        <fieldset aria-describedby={needsError ? 'contact-needs-error' : undefined}>
          <legend className={LABEL}>{form.needsLegend}</legend>
          <div className="mt-2.5 flex flex-col gap-2.5">
            {form.needs.map((option) => {
              const checked = values.needs.includes(option.id)
              return (
                <label key={option.id} className="group flex cursor-pointer items-center gap-3 text-[15px] text-ink">
                  <input
                    type="checkbox"
                    name="needs"
                    value={option.id}
                    checked={checked}
                    onChange={() => toggleNeed(option.id)}
                    className="peer sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={cx(
                      'flex size-4.5 shrink-0 items-center justify-center rounded-xs border transition-colors duration-150 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink',
                      checked
                        ? 'border-ink bg-ink text-paper'
                        : 'border-ink/40 bg-paper text-transparent group-hover:border-ink',
                    )}
                  >
                    <Check size={12} strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span>{option.label}</span>
                </label>
              )
            })}
          </div>
          {needsError ? <FieldError id="contact-needs-error" message={needsError} /> : null}
        </fieldset>

        <fieldset>
          <legend className={LABEL}>
            {form.budgetLegend}{' '}
            <span className="ml-1 font-mono text-[11px] font-normal uppercase tracking-[0.14em] text-muted">
              {form.budgetHint}
            </span>
          </legend>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {form.budget.map((option) => {
              const checked = values.budget === option.id
              return (
                <label key={option.id} className="cursor-pointer">
                  <input
                    type="radio"
                    name="budget"
                    value={option.id}
                    checked={checked}
                    onChange={() => update('budget', option.id)}
                    className="peer sr-only"
                  />
                  <span
                    className={cx(
                      'inline-flex rounded-full border px-3.5 py-1.5 text-[14px] font-medium transition-colors duration-150 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink',
                      checked
                        ? 'border-ink bg-ink text-paper'
                        : 'border-ink/20 text-muted hover:border-ink/40 hover:text-ink',
                    )}
                  >
                    {option.label}
                  </span>
                </label>
              )
            })}
          </div>
        </fieldset>

        <div>
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
            <label htmlFor="contact-message" className={LABEL}>
              {form.messageLabel}
            </label>
            <span className="font-mono text-[11px] tracking-[0.04em] text-muted">
              {form.messageHint.replace('{count}', String(messageCount))}
            </span>
          </div>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            placeholder={form.messagePlaceholder}
            value={values.message}
            onChange={(event) => update('message', event.target.value)}
            aria-invalid={messageError ? true : undefined}
            aria-describedby={messageError ? 'contact-message-error' : undefined}
            className={cx(FIELD, 'mt-1.5 min-h-32 resize-y', messageError && FIELD_INVALID)}
          />
          {messageError ? <FieldError id="contact-message-error" message={messageError} /> : null}
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1">
          <button type="submit" className={cx(PILL_BUTTON, 'justify-center px-7 py-3')}>
            {form.submit}
            <ArrowRight size={16} aria-hidden="true" />
          </button>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{form.sampleNote}</span>
        </div>

        {done ? <FormSuccess text={form.success.replace('{name}', sentName)} /> : null}
      </form>
    </div>
  )
}

/** Newsletter and contact: two columns fading up 90ms apart. */
export function Contact() {
  const { contact } = content

  return (
    <section id="contact" aria-labelledby="contact-kicker" className="py-16 md:py-24">
      <Container>
        <Reveal>
          <p id="contact-kicker" className="font-mono text-[12px] font-medium uppercase tracking-[0.2em] text-muted">
            {contact.kicker}
          </p>
        </Reveal>
        <div className="mt-6 grid gap-12 lg:grid-cols-2">
          <Reveal>
            <Newsletter />
          </Reveal>
          <Reveal delay={0.09}>
            <ContactForm />
          </Reveal>
        </div>
      </Container>
    </section>
  )
}