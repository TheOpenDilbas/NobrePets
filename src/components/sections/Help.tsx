import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, HeartHandshake, Share2 } from 'lucide-react'
import type { ContactIntent } from '../../lib/contact'
import { copyText, requestContact } from '../../lib/contact'
import { PawMark } from '../ui/PawMark'
import { Reveal } from '../ui/Reveal'
import { SectionTag } from '../ui/SectionTag'
import styles from './Help.module.css'

type HelpId = 'adotando' | 'apoiando' | 'voluntariando' | 'compartilhando'

interface HelpAction {
  id: HelpId
  index: string
  title: string
  description: string
  cta: string
  intent?: ContactIntent
  image: string
  imageAlt: string
  visualNote: string
}

const helpActions: HelpAction[] = [
  {
    id: 'adotando',
    index: '01',
    title: 'Adotando',
    description:
      'Ofereça um lar seguro, amoroso e definitivo. A adoção responsável muda duas histórias: a do animal e a sua.',
    cta: 'Quero adotar',
    intent: 'adocao',
    image: '/images/home-pets.webp',
    imageAlt: 'Casal em casa com um cão e um gato por perto.',
    visualNote: 'Um lar muda duas histórias.',
  },
  {
    id: 'apoiando',
    index: '02',
    title: 'Apoiando',
    description:
      'Contribua com os recursos que mantêm o resgate, a alimentação, o abrigo e os cuidados de saúde.',
    cta: 'Quero apoiar',
    intent: 'apoio',
    image: '/images/about-care.webp',
    imageAlt: 'Mãos humanas acariciando um gato com delicadeza.',
    visualNote: 'Cuidado também é sustentar o que protege.',
  },
  {
    id: 'voluntariando',
    index: '03',
    title: 'Voluntariando-se',
    description:
      'Dedique tempo e disposição para ajudar a causa, sempre com respeito ao bem-estar dos animais e ao trabalho da equipe.',
    cta: 'Quero ser voluntário',
    intent: 'voluntariado',
    image: '/images/pillar-health.webp',
    imageAlt: 'Profissional cuidando de um cão durante um atendimento.',
    visualNote: 'Tempo e presença também são cuidado.',
  },
  {
    id: 'compartilhando',
    index: '04',
    title: 'Compartilhando',
    description:
      'Divulgue a Nobre Pets. Quando mais pessoas conhecem esse trabalho, mais vidas encontram uma chance.',
    cta: 'Compartilhar agora',
    image: '/images/care-close.webp',
    imageAlt: 'Cão beagle com expressão alegre, olhando para a câmera.',
    visualNote: 'Uma história compartilhada chega mais longe.',
  },
]

export function Help() {
  const [active, setActive] = useState(0)
  const [shareStatus, setShareStatus] = useState('')
  const reduceMotion = useReducedMotion()
  const activeAction = helpActions[active]

  useEffect(() => {
    if (!shareStatus) return
    const timer = window.setTimeout(() => setShareStatus(''), 6000)
    return () => window.clearTimeout(timer)
  }, [shareStatus])

  const handleShare = async () => {
    const url = `${window.location.origin}${window.location.pathname}`
    const shareData = {
      title: 'Nobre Pets',
      text: 'Conheça a Nobre Pets, uma iniciativa de proteção, acolhimento e adoção responsável de animais.',
      url,
    }

    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(shareData)
        setShareStatus('Obrigado por compartilhar essa causa.')
        return
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return
      }
    }

    const copied = await copyText(url)
    setShareStatus(
      copied
        ? 'Link copiado. Obrigado por espalhar essa causa.'
        : 'Não foi possível copiar automaticamente. Você pode copiar o endereço da página.',
    )
  }

  const handleIntent = (intent?: ContactIntent) => {
    if (intent) requestContact(intent)
  }

  return (
    <section className={`section ${styles.help}`} id="como-ajudar" aria-labelledby="help-title">
      <span className={styles.bgWord} aria-hidden="true">ajudar</span>
      <span className={styles.bgPaw} aria-hidden="true"><PawMark size={290} /></span>
      <div className="container">
        <header className={styles.header}>
          <Reveal>
            <SectionTag index="04" tone="light">Como ajudar</SectionTag>
          </Reveal>
          <div className={styles.headingRow}>
            <Reveal delay={0.06}>
              <h2 id="help-title" className={styles.title}>
                Existe um jeito de ajudar <span className={styles.titleAccent}>que começa em você.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.14} className={styles.headingAside}>
              <p>
                A transformação da vida dos animais também depende da comunidade. Escolha
                o gesto que faz sentido para você e venha fazer parte.
              </p>
              <span className={styles.headingPaw} aria-hidden="true">
                <PawMark size={22} />
              </span>
            </Reveal>
          </div>
        </header>

        <div className={styles.body}>
          <Reveal className={styles.visualColumn} amount={0.1}>
            <div className={styles.visualSticky}>
              <div className={styles.visualFrame}>
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeAction.id}
                    src={activeAction.image}
                    alt={activeAction.imageAlt}
                    width={1000}
                    height={950}
                    initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.045 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  />
                </AnimatePresence>
                <div className={styles.visualOverlay} aria-hidden="true" />
                <div className={styles.visualCaption}>
                  <span>{activeAction.index}</span>
                  <p>{activeAction.visualNote}</p>
                </div>
              </div>

              <div className={styles.visualBadge}>
                <HeartHandshake size={18} strokeWidth={1.7} aria-hidden="true" />
                <span>
                  pequenos gestos,
                  <br />
                  grandes recomeços
                </span>
              </div>

              <p className={styles.visualSideNote} aria-hidden="true">
                toda ajuda
                <br />
                cabe em um gesto
              </p>
            </div>
          </Reveal>

          <div className={styles.actionsColumn}>
            <ul className={styles.actionsList}>
              {helpActions.map((action, index) => {
                const isShare = action.id === 'compartilhando'
                const rowContent = (
                  <>
                    <span className={styles.actionIndex}>{action.index}</span>
                    <span className={styles.actionText}>
                      <span className={styles.actionTitle}>{action.title}</span>
                      <span className={styles.actionDescription}>{action.description}</span>
                    </span>
                    <span className={styles.actionThumb} aria-hidden="true">
                      <img src={action.image} alt="" width={200} height={200} loading="lazy" />
                    </span>
                    <span className={styles.actionCta}>
                      {action.cta}
                      {isShare ? (
                        <Share2 size={15} strokeWidth={2} aria-hidden="true" />
                      ) : (
                        <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
                      )}
                    </span>
                  </>
                )

                return (
                  <li
                    key={action.id}
                    className={`${styles.actionRow} ${active === index ? styles.activeRow : ''}`}
                    onMouseEnter={() => setActive(index)}
                    onFocus={() => setActive(index)}
                  >
                    {isShare ? (
                      <button type="button" className={styles.actionLink} onClick={handleShare}>
                        {rowContent}
                      </button>
                    ) : (
                      <a
                        className={styles.actionLink}
                        href="#contato"
                        onClick={(event) => {
                          event.preventDefault()
                          handleIntent(action.intent)
                        }}
                      >
                        {rowContent}
                      </a>
                    )}
                  </li>
                )
              })}
            </ul>

            <Reveal delay={0.06} className={styles.actionsFooter}>
              <span className={styles.footerPaw} aria-hidden="true">
                <PawMark size={17} />
              </span>
              <p>
                Os canais oficiais para cada forma de apoio são apresentados pela equipe
                durante o contato. Sem valores, contas ou campanhas inventadas.
              </p>
            </Reveal>

            <div className={styles.shareFeedback} role="status" aria-live="polite">
              {shareStatus}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
