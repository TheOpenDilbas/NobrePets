import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { SectionTag } from '../ui/SectionTag'
import { PawMark } from '../ui/PawMark'
import styles from './Philosophy.module.css'

export function Philosophy() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ['-4%', '4%'])

  return (
    <section
      className={styles.philosophy}
      id="filosofia"
      aria-labelledby="philosophy-title"
      ref={sectionRef}
    >
      <motion.div
        className={styles.media}
        style={reduceMotion ? undefined : { y: imageY }}
        aria-hidden="true"
      >
        <img
          src="/images/philosophy.webp"
          srcSet="/images/philosophy-1000.webp 1000w, /images/philosophy-1800.webp 1800w"
          sizes="100vw"
          alt=""
          width={2000}
          height={1250}
          loading="lazy"
          decoding="async"
        />
      </motion.div>
      <div className={styles.overlay} aria-hidden="true" />
      <span className={styles.bigQuote} aria-hidden="true">“</span>

      <div className={`container ${styles.inner}`}>
        <div className={styles.topRow}>
          <SectionTag index="05" tone="light">Nossa filosofia</SectionTag>
          <p className={styles.topNote}>Uma pausa para lembrar por quê.</p>
        </div>

        <div className={styles.quoteWrap}>
          <span className={styles.eyebrowMark} aria-hidden="true">
            <PawMark size={18} />
          </span>
          <h2 id="philosophy-title" className={styles.quote}>
            Eles não precisam de um mundo perfeito.
            <span className={styles.quoteSecond}>
              Precisam de alguém que <em>não desista deles.</em>
            </span>
          </h2>
          <div className={styles.signature}>
            <span className={styles.signatureLine} aria-hidden="true" />
            <span>Nobre Pets</span>
          </div>
        </div>

        <div className={styles.bottomRow}>
          <p className={styles.bottomNote}>
            Por cada vida que ainda espera.
            <br />
            Por cada história que pode recomeçar.
          </p>
          <a href="#contato" className={styles.philosophyLink}>
            <span>Faça parte dessa transformação</span>
            <span className={styles.linkIcon} aria-hidden="true">
              <ArrowUpRight size={16} strokeWidth={2} />
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
