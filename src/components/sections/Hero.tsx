import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { Button } from '../ui/Button'
import { PawMark } from '../ui/PawMark'
import { Scribble } from '../ui/Scribble'
import { OrbitStamp } from '../ui/OrbitStamp'
import { StatCounter } from '../ui/StatCounter'
import { site } from '../../config/site'
import styles from './Hero.module.css'

const headlineLines = [
  { text: 'Toda vida', emphasis: false },
  { text: 'merece uma', emphasis: false },
  { text: 'nova chance.', emphasis: true },
]

export function Hero() {
  const reduceMotion = useReducedMotion()
  const visualRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: visualRef,
    offset: ['start start', 'end start'],
  })
  const orbY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const smallY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%'])

  return (
    <section className={styles.hero} id="inicio" aria-labelledby="hero-title">
      <div className={styles.backdrop} aria-hidden="true">
        <div className={styles.bigOrb} />
        <div className={styles.dotField} />
        <span className={styles.cornerPaw}><PawMark size={26} /></span>
        <span className={styles.cornerPawTwo}><PawMark size={16} /></span>
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.grid}>
          <div className={styles.copy}>
            <motion.p
              className={styles.kicker}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className={styles.kickerPaw}><PawMark size={15} /></span>
              Cuidado que começa no resgate
            </motion.p>

            <h1 className={styles.headline} id="hero-title">
              {headlineLines.map((line, index) => (
                <span className={styles.lineMask} key={line.text}>
                  <motion.span
                    className={styles.line}
                    initial={{ y: reduceMotion ? 0 : '112%', opacity: reduceMotion ? 0 : 1 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.95,
                      delay: 0.08 + index * 0.085,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {line.emphasis ? (
                      <span className={styles.chance}>
                        nova <span className="italic">chance.</span>
                        <Scribble className={styles.underline} />
                      </span>
                    ) : (
                      line.text
                    )}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              className={styles.lead}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            >
              Resgatamos, acolhemos e cuidamos de animais que precisam de uma oportunidade.
              Na Nobre Pets, cada vida importa — e cada gesto de carinho pode transformar
              uma história.
            </motion.p>

            <motion.div
              className={styles.actions}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.54, ease: [0.22, 1, 0.36, 1] }}
            >
              <Button href="#quem-somos" size="lg">
                Conheça nosso trabalho
              </Button>
              <Button href="#como-ajudar" variant="text" size="lg">
                Quero transformar uma vida
              </Button>
            </motion.div>

            <motion.div
              className={styles.microNote}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.75 }}
            >
              <span className={styles.microLine} aria-hidden="true" />
              <p>Uma iniciativa de cuidado, respeito e novas chances.</p>
            </motion.div>
          </div>

          <motion.div
            className={styles.visual}
            ref={visualRef}
            initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className={styles.halo}
              style={reduceMotion ? undefined : { y: orbY }}
              aria-hidden="true"
            />
            <div className={styles.archLine} aria-hidden="true" />

            <div className={styles.mainPhoto}>
              <picture>
                <source
                  media="(max-width: 700px)"
                  srcSet="/images/hero-companion-720.webp 720w, /images/hero-companion-1280.webp 1280w"
                  sizes="(max-width: 700px) 92vw, 40vw"
                />
                <img
                  src="/images/hero-companion.webp"
                  srcSet="/images/hero-companion-720.webp 720w, /images/hero-companion-1280.webp 1280w"
                  sizes="(max-width: 700px) 92vw, 40vw"
                  alt="Pessoa abraçando um cachorro caramelo ao ar livre, em um gesto de carinho."
                  width={1200}
                  height={1500}
                  fetchPriority="high"
                  decoding="async"
                />
              </picture>
              <span className={styles.photoTag}>
                <span className={styles.tagDot} aria-hidden="true" />
                Cada abraço conta
              </span>
            </div>

            <motion.div
              className={styles.catFrame}
              style={reduceMotion ? undefined : { y: smallY }}
            >
              <img
                src="/images/hero-cat.webp"
                srcSet="/images/hero-cat-360.webp 360w, /images/hero-cat-720.webp 720w"
                sizes="(max-width: 700px) 34vw, 15vw"
                alt="Gato de pelagem clara usando lenço amarelo, sentado em casa."
                width={720}
                height={720}
                loading="lazy"
                decoding="async"
              />
            </motion.div>

            <div className={styles.note} aria-hidden="true">
              <PawMark size={17} />
              <span>todo encontro<br />importa</span>
              <svg viewBox="0 0 120 70" fill="none" className={styles.noteArrow}>
                <path
                  d="M8 9c32 4 58 20 64 49"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeDasharray="3 6"
                />
                <path d="m65 56 7 5 4-8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>

            <OrbitStamp className={styles.stamp} />
          </motion.div>

          <motion.div
            className={styles.impact}
            initial={{ opacity: 0, y: reduceMotion ? 0 : 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            aria-labelledby="impact-title"
          >
            <div className={styles.impactHeader}>
              <div>
                <p className={styles.impactEyebrow}>
                  <PawMark size={14} />
                  Nosso impacto
                </p>
                <h2 id="impact-title" className={styles.impactTitle}>
                  Cada número é uma vida.
                </h2>
              </div>
              <p className={styles.impactStatus}>
                <span aria-hidden="true" />
                Registros oficiais em consolidação
              </p>
            </div>

            <div className={styles.stats}>
              <StatCounter
                value={site.stats.rescuedTotal}
                label="animais resgatados"
                position="first"
              />
              <StatCounter
                value={site.stats.availableForAdoption}
                label="esperando por uma família"
                position="second"
              />
            </div>

            <div className={styles.impactFooter}>
              <p>{site.stats.note}</p>
              <div className={styles.journey} aria-label="Caminho de cada animal na Nobre Pets">
                <span>Resgate</span>
                <i aria-hidden="true">→</i>
                <span>Cuidado</span>
                <i aria-hidden="true">→</i>
                <span>Adoção</span>
              </div>
            </div>
            <div className={styles.impactPaw} aria-hidden="true">
              <PawMark size={150} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
