'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import HCaptcha from '@hcaptcha/react-hcaptcha'
import { useI18n, type TranslationKey } from '@/lib/i18n'
import { EMAIL, LINKEDIN_URL, WEB3FORMS_ACCESS_KEY, WEB3FORMS_HCAPTCHA_SITEKEY } from '@/lib/site'
import { VISIBLE_GAMES as GAMES } from '@/lib/games'
import Reveal from '@/components/ui/Reveal'
import { CheckIcon, LinkedInIcon, MailIcon } from '@/components/ui/icons'

// Topics for players and for business, plus a catch-all
const PLAYER_TOPICS = ['support', 'feedback', 'beta', 'deletion'] as const
const BUSINESS_TOPICS = ['publishing', 'partnership', 'ads', 'press'] as const
const TOPICS = [...PLAYER_TOPICS, ...BUSINESS_TOPICS, 'other'] as const
type Topic = (typeof TOPICS)[number] | ''
const isPlayerTopic = (t: Topic) => (PLAYER_TOPICS as readonly string[]).includes(t)

type Fields = {
  name: string
  email: string
  company: string
  topic: Topic
  game: string
  device: string
  message: string
  consent: boolean
}
type Errors = Partial<Record<keyof Fields | 'captcha', TranslationKey>>
type Status = 'idle' | 'sending' | 'sent' | 'error'

const EMPTY: Fields = { name: '', email: '', company: '', topic: '', game: '', device: '', message: '', consent: false }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

// English topic names for the email subject, whatever language the visitor uses
const TOPIC_EN: Record<Exclude<Topic, ''>, string> = {
  support: 'Player support',
  feedback: 'Player feedback',
  beta: 'Beta test request',
  deletion: 'Data deletion request',
  publishing: 'Publishing',
  partnership: 'Partnership',
  ads: 'Advertising',
  press: 'Press',
  other: 'Other',
}

const SELECT_CLS =
  "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%235e5a78%22 stroke-width=%222%22><path d=%22M6 9l6 6 6-6%22/></svg>')] bg-no-repeat bg-[right_16px_center] pr-10"

const inputCls =
  'w-full h-12 px-4 rounded-xl bg-card-tint border text-[15px] text-card-ink placeholder:text-card-muted/70 outline-none transition-colors duration-150 focus:bg-white focus:border-violet'

function Field({
  id,
  label,
  optional,
  error,
  children,
}: {
  id: string
  label: string
  optional?: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[14px] font-semibold text-card-ink">
        {label}
        {optional && <span className="ml-2 font-normal text-card-muted">{optional}</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-[13px] text-[#c2183e]">
          {error}
        </p>
      )}
    </div>
  )
}

function CopyEmail({ onViolet = false }: { onViolet?: boolean }) {
  const { t } = useI18n()
  const [copied, setCopied] = useState(false)
  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={`mailto:${EMAIL}`}
        className={`text-[16px] font-semibold text-white underline underline-offset-4 ${onViolet ? 'decoration-white/40 hover:decoration-white' : 'decoration-white/30 hover:decoration-white'}`}
      >
        {EMAIL}
      </a>
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(EMAIL)
            setCopied(true)
            setTimeout(() => setCopied(false), 1800)
          } catch {
            /* clipboard blocked: the address stays visible to copy by hand */
          }
        }}
        className={`h-8 px-3 rounded-full text-[13px] font-semibold border transition-colors duration-150 ${
          onViolet
            ? 'border-[rgba(255,255,255,0.4)] text-white hover:bg-[rgba(255,255,255,0.12)]'
            : 'border-[rgba(255,255,255,0.24)] text-text-2 hover:text-white hover:border-[rgba(255,255,255,0.5)]'
        }`}
      >
        {copied ? t('contactpage.aside.copied') : t('contactpage.aside.copy')}
      </button>
    </div>
  )
}

export default function ContactPage() {
  const { t, lang } = useI18n()
  const [f, setF] = useState<Fields>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [sentTo, setSentTo] = useState('')
  const [captchaToken, setCaptchaToken] = useState('')
  const captchaRef = useRef<HCaptcha>(null)
  const botRef = useRef<HTMLInputElement>(null)

  // Preselect topic and game from the link, e.g. /contact/?topic=beta&game=justatire
  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    const topic = q.get('topic')
    const game = q.get('game')
    setF((prev) => ({
      ...prev,
      topic: topic && (TOPICS as readonly string[]).includes(topic) ? (topic as Topic) : prev.topic,
      game: game && GAMES.some((g) => g.id === game) ? game : prev.game,
    }))
  }, [])

  const player = isPlayerTopic(f.topic)

  const set = <K extends keyof Fields>(k: K, v: Fields[K]) => {
    setF((prev) => ({ ...prev, [k]: v }))
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: undefined }))
  }

  function validate(): Errors {
    const e: Errors = {}
    if (!f.name.trim()) e.name = 'contactpage.err.required'
    if (!f.topic) e.topic = 'contactpage.err.required'
    if (!f.email.trim()) e.email = 'contactpage.err.required'
    else if (!EMAIL_RE.test(f.email.trim())) e.email = 'contactpage.err.email'
    if (!f.message.trim()) e.message = 'contactpage.err.required'
    if (!f.consent) e.consent = 'contactpage.err.consent'
    if (!captchaToken) e.captcha = 'contactpage.err.captcha'
    return e
  }

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.values(e).some(Boolean)) return

    setStatus('sending')
    try {
      const topicEn = TOPIC_EN[f.topic as Exclude<Topic, ''>]
      const gameName = player ? GAMES.find((g) => g.id === f.game)?.name ?? (f.game ? 'Other' : '') : ''
      const payload = {
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: `[houneteam.com] ${topicEn}${gameName ? ` · ${gameName}` : ''}: ${f.name.trim()}`,
        from_name: 'houneteam.com contact form',
        name: f.name.trim(),
        email: f.email.trim(), // Web3Forms uses this as reply-to
        topic: topicEn,
        ...(player ? { game: gameName || '-' } : {}),
        ...(f.topic === 'support' ? { device: f.device.trim() || '-' } : {}),
        ...(player ? {} : { company: f.company.trim() || '-' }),
        message: f.message.trim(),
        language: lang,
        botcheck: botRef.current?.checked ?? false,
        'h-captcha-response': captchaToken,
      }
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      })
      const json = await res.json().catch(() => ({}))
      if (res.ok && json?.success) {
        setSentTo(f.email.trim())
        setF(EMPTY)
        setStatus('sent')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    } finally {
      captchaRef.current?.resetCaptcha()
      setCaptchaToken('')
    }
  }

  const err = (k: keyof Errors) => (errors[k] ? t(errors[k] as TranslationKey) : undefined)
  const aria = (k: keyof Fields) =>
    errors[k] ? { 'aria-invalid': true as const, 'aria-describedby': `${k}-error` } : {}
  const borderFor = (k: keyof Fields) => (errors[k] ? 'border-[#c2183e]' : 'border-card-line')

  return (
    <>
      <header className="surface-violet">
        <div className="max-w-[1240px] mx-auto px-6 pt-32 pb-16 md:pt-40 md:pb-20">
          <Reveal>
            <span className="tag">{t('contactpage.kicker')}</span>
            <h1 className="display mt-6 text-[44px] md:text-[64px] text-white">{t('contactpage.title')}</h1>
            <p className="mt-4 text-[17px] md:text-[19px] text-white max-w-[40rem]">{t('contactpage.desc')}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="text-[16px] text-white">{t('contactpage.direct')}</span>
              <CopyEmail onViolet />
            </div>
          </Reveal>
        </div>
      </header>

      <div className="max-w-[1240px] mx-auto px-6 py-16 md:py-24 grid lg:grid-cols-[1.4fr_1fr] gap-10 lg:gap-16 items-start">
        {/* Form */}
        <div className="card-white p-6 md:p-10">
          {status === 'sent' ? (
            <div role="status" className="py-6">
              <span className="w-12 h-12 rounded-full bg-violet text-white flex items-center justify-center">
                <CheckIcon size={22} />
              </span>
              <h2 className="mt-5 text-[24px] font-bold text-card-ink">{t('contactpage.ok.title')}</h2>
              <p className="mt-2 text-[16px] text-card-muted">
                {t('contactpage.ok.desc')} <span className="text-card-ink font-semibold">{sentTo}</span>
              </p>
              <button type="button" onClick={() => setStatus('idle')} className="btn-ink mt-8">
                {t('contactpage.ok.again')}
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <Field id="name" label={t('contactpage.f.name')} error={err('name')}>
                  <input
                    id="name"
                    name="name"
                    autoComplete="name"
                    value={f.name}
                    onChange={(e) => set('name', e.target.value)}
                    className={`${inputCls} ${borderFor('name')}`}
                    {...aria('name')}
                  />
                </Field>
                <Field id="email" label={t('contactpage.f.email')} error={err('email')}>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={f.email}
                    onChange={(e) => set('email', e.target.value)}
                    className={`${inputCls} ${borderFor('email')}`}
                    {...aria('email')}
                  />
                </Field>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <Field id="topic" label={t('contactpage.f.topic')} error={err('topic')}>
                  <select
                    id="topic"
                    name="topic"
                    value={f.topic}
                    onChange={(e) => set('topic', e.target.value as Topic)}
                    className={`${inputCls} ${borderFor('topic')} ${f.topic ? '' : 'text-card-muted'} ${SELECT_CLS}`}
                    {...aria('topic')}
                  >
                    <option value="" disabled>
                      {t('contactpage.f.topic.choose')}
                    </option>
                    <optgroup label={t('contactpage.group.players')}>
                      {PLAYER_TOPICS.map((tp) => (
                        <option key={tp} value={tp}>
                          {t(`contactpage.topic.${tp}` as TranslationKey)}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label={t('contactpage.group.business')}>
                      {BUSINESS_TOPICS.map((tp) => (
                        <option key={tp} value={tp}>
                          {t(`contactpage.topic.${tp}` as TranslationKey)}
                        </option>
                      ))}
                    </optgroup>
                    <option value="other">{t('contactpage.topic.other')}</option>
                  </select>
                </Field>

                {player ? (
                  <Field id="game" label={t('contactpage.f.game')} optional={t('contactpage.f.optional')}>
                    <select
                      id="game"
                      name="game"
                      value={f.game}
                      onChange={(e) => set('game', e.target.value)}
                      className={`${inputCls} border-card-line ${SELECT_CLS}`}
                    >
                      <option value="">{t('contactpage.f.game.other')}</option>
                      {GAMES.map((g) => (
                        <option key={g.id} value={g.id}>
                          {g.name}
                        </option>
                      ))}
                    </select>
                  </Field>
                ) : (
                  <Field
                    id="company"
                    label={t('contactpage.f.company')}
                    optional={t('contactpage.f.optional')}
                  >
                    <input
                      id="company"
                      name="company"
                      autoComplete="organization"
                      value={f.company}
                      onChange={(e) => set('company', e.target.value)}
                      className={`${inputCls} border-card-line`}
                    />
                  </Field>
                )}
              </div>

              {f.topic === 'support' && (
                <Field id="device" label={t('contactpage.f.device')} optional={t('contactpage.f.optional')}>
                  <input
                    id="device"
                    name="device"
                    placeholder={t('contactpage.f.device.ph')}
                    value={f.device}
                    onChange={(e) => set('device', e.target.value)}
                    className={`${inputCls} border-card-line`}
                  />
                </Field>
              )}

              <Field id="message" label={t('contactpage.f.message')} error={err('message')}>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  maxLength={5000}
                  placeholder={t('contactpage.f.message.ph')}
                  value={f.message}
                  onChange={(e) => set('message', e.target.value)}
                  className={`${inputCls} h-auto py-3 resize-y min-h-[150px] ${borderFor('message')}`}
                  {...aria('message')}
                />
              </Field>

              {/* Honeypot for bots (Web3Forms `botcheck`): hidden from people and screen readers */}
              <input ref={botRef} type="checkbox" name="botcheck" tabIndex={-1} aria-hidden="true" className="hidden" style={{ display: 'none' }} />

              <div className="flex flex-col gap-2">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={f.consent}
                    onChange={(e) => set('consent', e.target.checked)}
                    className="mt-1 w-4 h-4 accent-violet flex-shrink-0"
                    {...aria('consent')}
                  />
                  <span className="text-[14px] leading-[1.5] text-card-muted">
                    {t('contactpage.f.consent1')}{' '}
                    <Link href="/privacy/#contact-form" className="text-violet underline underline-offset-2" target="_blank">
                      {t('contactpage.f.consent2')}
                    </Link>
                    {t('contactpage.f.consent3')}
                  </span>
                </label>
                {errors.consent && (
                  <p id="consent-error" className="text-[13px] text-[#c2183e]">{err('consent')}</p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <HCaptcha
                  ref={captchaRef}
                  sitekey={WEB3FORMS_HCAPTCHA_SITEKEY}
                  reCaptchaCompat={false}
                  languageOverride={lang}
                  onVerify={(token) => {
                    setCaptchaToken(token)
                    setErrors((prev) => ({ ...prev, captcha: undefined }))
                  }}
                  onExpire={() => setCaptchaToken('')}
                />
                {errors.captcha && <p className="text-[13px] text-[#c2183e]">{err('captcha')}</p>}
              </div>

              {status === 'error' && (
                <p role="alert" className="text-[14px] text-[#c2183e]">
                  {t('contactpage.err.send')} <span className="font-semibold">{EMAIL}</span>
                </p>
              )}

              <div>
                <button type="submit" disabled={status === 'sending'} className="btn-ink !h-12 !px-6 !text-[15px] disabled:opacity-60">
                  {status === 'sending' ? t('contactpage.btn.sending') : t('contactpage.btn.send')}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Other ways to reach us */}
        <aside className="flex flex-col gap-8">
          <h2 className="display text-[28px] md:text-[32px] text-white">{t('contactpage.aside.title')}</h2>
          <div className="flex flex-col gap-3">
            <p className="flex items-center gap-2 text-[14px] font-semibold text-text-2">
              <MailIcon /> {t('contactpage.aside.email')}
            </p>
            <CopyEmail />
          </div>
          <div className="flex flex-col gap-3">
            <p className="flex items-center gap-2 text-[14px] font-semibold text-text-2">
              <LinkedInIcon /> LinkedIn
            </p>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="link text-[16px] w-fit">
              linkedin.com/company/houneteam
            </a>
          </div>
          <p className="text-[14px] leading-[1.6] text-text-2 border-t border-hairline pt-6">{t('contactpage.aside.support')}</p>
          <p className="text-[14px] text-text-3">
            Houne Team · {t('company.location')}
          </p>
        </aside>
      </div>
    </>
  )
}
