import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import {
  AlertCircle,
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  PenLine,
  Send,
} from 'lucide-react'
import { Button } from '../ui/Button'
import { PawMark } from '../ui/PawMark'
import { Reveal } from '../ui/Reveal'
import { SectionTag } from '../ui/SectionTag'
import { mailtoHref, site, whatsappHref } from '../../config/site'
import {
  CONTACT_INTENT_EVENT,
  contactSubjects,
  copyText,
  interestOptions,
  isContactIntent,
  readContactIntent,
  type ContactIntent,
} from '../../lib/contact'
import { buildContactMessage } from '../../lib/format'
import {
  emptyContactForm,
  hasErrors,
  validateContact,
  type ContactFormErrors,
  type ContactFormValues,
} from '../../lib/validation'
import styles from './Contact.module.css'

type SubmitStatus = 'idle' | 'submitting' | 'draft' | 'sent' | 'error'

const quickIntents: Array<{ intent: ContactIntent; label: string }> = [
  { intent: 'adocao', label: 'Adoção' },
  { intent: 'apoio', label: 'Apoio' },
  { intent: 'voluntariado', label: 'Voluntariado' },
  { intent: 'outro', label: 'Outro assunto' },
]

const deliveryEnabled = Boolean(site.contact.formEndpoint)
const emailLink = mailtoHref(site.contact.email)
const whatsappLink = whatsappHref(site.contact.whatsapp)

export function Contact() {
  const [values, setValues] = useState<ContactFormValues>(emptyContactForm)
  const [errors, setErrors] = useState<ContactFormErrors>({})
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const [draft, setDraft] = useState('')
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle')
  const formRef = useRef<HTMLFormElement>(null)
  const draftRef = useRef<HTMLDivElement>(null)
  const nameRef = useRef<HTMLInputElement>(null)

  const applyIntent = (intent: ContactIntent) => {
    setValues((current) => ({ ...current, subject: contactSubjects[intent] }))
    setErrors((current) => ({ ...current, subject: undefined }))
    setStatus('idle')
    setCopyState('idle')
  }

  useEffect(() => {
    const initial = readContactIntent()
    if (initial) applyIntent(initial)

    const handleIntent = (event: Event) => {
      const intent = (event as CustomEvent<ContactIntent>).detail
      if (isContactIntent(intent)) applyIntent(intent)
    }

    window.addEventListener(CONTACT_INTENT_EVENT, handleIntent)
    return () => window.removeEventListener(CONTACT_INTENT_EVENT, handleIntent)
  }, [])

  useEffect(() => {
    if (status === 'draft') {
      draftRef.current?.focus()
    }
  }, [status])

  const updateField = <K extends keyof ContactFormValues>(field: K, value: ContactFormValues[K]) => {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    if (status !== 'idle' && status !== 'submitting') {
      setStatus('idle')
      setCopyState('idle')
    }
  }

  const handleBlur = (field: keyof ContactFormValues) => {
    const nextErrors = validateContact(values)
    setErrors((current) => ({ ...current, [field]: nextErrors[field] }))
  }

  const resetToForm = () => {
    setStatus('idle')
    setCopyState('idle')
    window.setTimeout(() => nameRef.current?.focus(), 40)
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validateContact(values)
    setErrors(nextErrors)

    if (hasErrors(nextErrors)) {
      const firstInvalid = Object.keys(nextErrors)[0]
      const field = formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
      field?.focus()
      return
    }

    const message = buildContactMessage(values)

    if (!deliveryEnabled) {
      setDraft(message)
      setStatus('draft')
      return
    }

    setStatus('submitting')
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 15000)

    try {
      const response = await fetch(site.contact.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject,
          message: values.message.trim(),
          source: 'site-nobre-pets',
        }),
        signal: controller.signal,
      })

      if (!response.ok) throw new Error(`HTTP ${response.status}`)

      setStatus('sent')
      setValues(emptyContactForm)
      setDraft('')
    } catch {
      setStatus('error')
    } finally {
      window.clearTimeout(timeout)
    }
  }

  const handleCopyDraft = async () => {
    const copied = await copyText(draft)
    setCopyState(copied ? 'copied' : 'error')
  }

  const activeEmailLink = emailLink
    ? `${emailLink}?subject=${encodeURIComponent(
        `Contato pelo site — ${values.subject || 'Nobre Pets'}`,
      )}&body=${encodeURIComponent(draft)}`
    : null

  return (
    <section className={`section ${styles.contact}`} id="contato" aria-labelledby="contact-title">
      <div className={styles.backdrop} aria-hidden="true">
        <div className={styles.bigOrb} />
        <div className={styles.dots} />
        <span className={styles.pawOutline}>
          <PawMark size={300} />
        </span>
      </div>

      <div className={`container ${styles.inner}`}>
        <header className={styles.header}>
          <Reveal>
            <SectionTag index="06">Contato</SectionTag>
          </Reveal>
          <div className={styles.headingRow}>
            <Reveal delay={0.06}>
              <h2 id="contact-title" className={styles.title}>
                Faça parte dessa <span className="italic">transformação.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.14} className={styles.headingAside}>
              <p>
                Adotar, apoiar, voluntariar ou compartilhar: toda forma de cuidado começa
                com um primeiro passo.
              </p>
              <span className={styles.headingPaw} aria-hidden="true">
                <PawMark size={22} />
              </span>
            </Reveal>
          </div>
        </header>

        <div className={styles.body}>
          <Reveal className={styles.side} amount={0.12}>
            <div className={styles.quickBlock}>
              <p className={styles.sideLabel}>O que você quer transformar?</p>
              <div className={styles.quickGrid} role="group" aria-label="Escolher assunto da mensagem">
                {quickIntents.map(({ intent, label }) => {
                  const isActive = values.subject === contactSubjects[intent]
                  return (
                    <button
                      key={intent}
                      type="button"
                      className={`${styles.quickButton} ${isActive ? styles.quickActive : ''}`}
                      aria-pressed={isActive}
                      onClick={() => applyIntent(intent)}
                    >
                      <PawMark size={12} aria-hidden="true" />
                      {label}
                    </button>
                  )
                })}
              </div>
            </div>

            <blockquote className={styles.quote}>
              <span className={styles.quoteMark} aria-hidden="true">“</span>
              <p>Toda mensagem pode ser o começo de um novo encontro.</p>
              <cite>Nobre Pets</cite>
            </blockquote>

            <div className={styles.channels}>
              <p className={styles.channelsTitle}>Canais oficiais</p>
              {whatsappLink || emailLink || site.contact.address ? (
                <ul className={styles.channelList}>
                  {whatsappLink ? (
                    <li>
                      <a href={whatsappLink} target="_blank" rel="noreferrer">
                        <span className={styles.channelIcon} aria-hidden="true">
                          <MessageCircle size={17} strokeWidth={1.8} />
                        </span>
                        <span>
                          <strong>WhatsApp</strong>
                          <small>Conversar com a equipe</small>
                        </span>
                      </a>
                    </li>
                  ) : null}
                  {emailLink ? (
                    <li>
                      <a href={emailLink}>
                        <span className={styles.channelIcon} aria-hidden="true">
                          <Mail size={17} strokeWidth={1.8} />
                        </span>
                        <span>
                          <strong>E-mail</strong>
                          <small>{site.contact.email}</small>
                        </span>
                      </a>
                    </li>
                  ) : null}
                  {site.contact.address ? (
                    <li className={styles.address}>
                      <span className={styles.channelIcon} aria-hidden="true">
                        <MapPin size={17} strokeWidth={1.8} />
                      </span>
                      <span>
                        <strong>Onde estamos</strong>
                        <small>{site.contact.address}</small>
                      </span>
                    </li>
                  ) : null}
                </ul>
              ) : (
                <div className={styles.channelPlaceholder}>
                  <span className={styles.placeholderDot} aria-hidden="true" />
                  <p>
                    Estamos configurando nossos canais oficiais. Eles serão exibidos aqui
                    assim que estiverem prontos.
                  </p>
                </div>
              )}
            </div>

            {!deliveryEnabled ? (
              <p className={styles.sideFootnote}>
                <PenLine size={15} aria-hidden="true" />
                O envio online está em configuração. Ao concluir, sua mensagem estará
                pronta para ser copiada.
              </p>
            ) : null}
          </Reveal>

          <Reveal className={styles.formCard} delay={0.08} amount={0.1}>
            <div className={styles.formAccent} aria-hidden="true" />
            {status === 'sent' ? (
              <div className={styles.success} role="status">
                <span className={styles.successIcon} aria-hidden="true">
                  <Check size={26} strokeWidth={2.2} />
                </span>
                <p className={styles.formKicker}>Mensagem enviada</p>
                <h3 className={styles.formTitle}>Obrigado por escrever.</h3>
                <p className={styles.successText}>
                  Recebemos sua mensagem. Obrigado por fazer parte dessa transformação.
                </p>
                <Button variant="outline" onClick={resetToForm}>
                  Enviar outra mensagem
                </Button>
              </div>
            ) : status === 'draft' ? (
              <div
                className={styles.draft}
                ref={draftRef}
                tabIndex={-1}
                role="status"
                aria-live="polite"
              >
                <span className={styles.draftIcon} aria-hidden="true">
                  <PenLine size={22} strokeWidth={1.8} />
                </span>
                <p className={styles.formKicker}>Rascunho pronto</p>
                <h3 className={styles.formTitle}>Sua mensagem está pronta.</h3>
                <p className={styles.draftTextIntro}>
                  Nenhuma mensagem foi enviada. O envio online ainda não está ativo.
                  Copie o texto abaixo para não perder o que escreveu.
                </p>
                <pre className={styles.draftText}>{draft}</pre>
                <div className={styles.draftActions}>
                  <Button variant="primary" onClick={handleCopyDraft} icon={false}>
                    <Copy size={15} aria-hidden="true" />
                    Copiar mensagem
                  </Button>
                  {activeEmailLink ? (
                    <Button variant="outline" href={activeEmailLink} icon={false}>
                      <Mail size={15} aria-hidden="true" />
                      Abrir e-mail
                    </Button>
                  ) : null}
                  <Button variant="text" onClick={resetToForm} icon={false}>
                    Revisar mensagem
                  </Button>
                </div>
                <p className={styles.copyFeedback} role="status" aria-live="polite">
                  {copyState === 'copied'
                    ? 'Mensagem copiada para a área de transferência.'
                    : copyState === 'error'
                      ? 'Não foi possível copiar automaticamente. Selecione o texto acima.'
                      : ''}
                </p>
              </div>
            ) : (
              <>
                <div className={styles.formTop}>
                  <div>
                    <p className={styles.formKicker}>Fale com a Nobre Pets</p>
                    <h3 id="contact-form-title" className={styles.formTitle}>
                      Conte pra gente como quer ajudar.
                    </h3>
                  </div>
                  <span className={styles.formBadge} aria-hidden="true">
                    <PawMark size={22} />
                  </span>
                </div>

                {!deliveryEnabled ? (
                  <p className={styles.deliveryNote}>
                    <span aria-hidden="true" />
                    O envio online ainda está em configuração. Ao terminar, você poderá
                    copiar sua mensagem.
                  </p>
                ) : null}

                <form
                  ref={formRef}
                  className={styles.form}
                  onSubmit={handleSubmit}
                  noValidate
                  aria-labelledby="contact-form-title"
                >
                  <div className={styles.field}>
                    <label htmlFor="contact-name">Seu nome</label>
                    <input
                      ref={nameRef}
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Como podemos chamar você?"
                      value={values.name}
                      onChange={(event) => updateField('name', event.target.value)}
                      onBlur={() => handleBlur('name')}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      required
                    />
                    {errors.name ? (
                      <span className={styles.fieldError} id="contact-name-error">
                        <AlertCircle size={13} aria-hidden="true" />
                        {errors.name}
                      </span>
                    ) : null}
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="contact-email">Seu e-mail</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      placeholder="nome@exemplo.com"
                      value={values.email}
                      onChange={(event) => updateField('email', event.target.value)}
                      onBlur={() => handleBlur('email')}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      required
                    />
                    {errors.email ? (
                      <span className={styles.fieldError} id="contact-email-error">
                        <AlertCircle size={13} aria-hidden="true" />
                        {errors.email}
                      </span>
                    ) : null}
                  </div>

                  <div className={`${styles.field} ${styles.full}`}>
                    <label htmlFor="contact-subject">Como você quer se envolver?</label>
                    <div className={styles.selectWrap}>
                      <select
                        id="contact-subject"
                        name="subject"
                        value={values.subject}
                        onChange={(event) => updateField('subject', event.target.value)}
                      >
                        {interestOptions.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className={`${styles.field} ${styles.full}`}>
                    <label htmlFor="contact-message">Sua mensagem</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      maxLength={2000}
                      placeholder="Compartilhe sua ideia, seu interesse ou sua história."
                      value={values.message}
                      onChange={(event) => updateField('message', event.target.value)}
                      onBlur={() => handleBlur('message')}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : 'contact-message-count'}
                      required
                    />
                    <div className={styles.messageMeta}>
                      {errors.message ? (
                        <span className={styles.fieldError} id="contact-message-error">
                          <AlertCircle size={13} aria-hidden="true" />
                          {errors.message}
                        </span>
                      ) : (
                        <span />
                      )}
                      <span id="contact-message-count" className={styles.counter}>
                        {values.message.length}/2000
                      </span>
                    </div>
                  </div>

                  {status === 'error' ? (
                    <p className={styles.submitError} role="alert">
                      <AlertCircle size={15} aria-hidden="true" />
                      Não foi possível enviar agora. Tente novamente em instantes ou
                      utilize outro canal oficial.
                    </p>
                  ) : null}

                  <div className={styles.submitRow}>
                    <Button
                      type="submit"
                      size="lg"
                      disabled={status === 'submitting'}
                      icon={deliveryEnabled}
                    >
                      {status === 'submitting' ? (
                        'Enviando…'
                      ) : deliveryEnabled ? (
                        <>
                          <Send size={15} aria-hidden="true" />
                          Enviar mensagem
                        </>
                      ) : (
                        'Preparar mensagem'
                      )}
                    </Button>
                    <p className={styles.privacy}>
                      Seus dados são usados apenas para responder a este contato.
                    </p>
                  </div>
                </form>
              </>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
