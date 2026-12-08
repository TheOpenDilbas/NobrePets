import {
  ArrowUpRight,
  HeartHandshake,
  House,
  Leaf,
  Megaphone,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { PawMark } from '../ui/PawMark'
import { Reveal } from '../ui/Reveal'
import { SectionTag } from '../ui/SectionTag'
import styles from './Pillars.module.css'

export function Pillars() {
  const reduceMotion = useReducedMotion()

  const reveal = (delay: number) => ({
    initial: { opacity: 0, y: reduceMotion ? 0 : 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  })

  return (
    <section
      className={`section ${styles.section}`}
      id="impacto"
      aria-labelledby="pillars-title"
    >
      <div className={styles.bgRing} aria-hidden="true" />
      <div className={styles.bgPaw} aria-hidden="true">
        <PawMark size={440} />
      </div>

      <div className={`container ${styles.inner}`}>
        <header className={styles.header}>
          <Reveal>
            <SectionTag index="02" tone="light">Nosso trabalho</SectionTag>
          </Reveal>
          <div className={styles.headingRow}>
            <Reveal delay={0.06}>
              <h2 id="pillars-title" className={styles.title}>
                O cuidado acontece <span className={styles.titleAccent}>em camadas.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.14} className={styles.intro}>
              <p>
                Nenhum resgate acontece sozinho. Cada animal passa por uma rede de gestos
                que envolve proteção, saúde, acolhimento e a busca por um novo lar.
              </p>
              <span className={styles.frente}>
                <span aria-hidden="true">06</span>
                frentes de cuidado
              </span>
            </Reveal>
          </div>
        </header>

        <div className={styles.grid}>
          <motion.article
            className={`${styles.tile} ${styles.rescue}`}
            {...reveal(0.02)}
          >
            <img
              className={styles.rescueImage}
              src="/images/pillar-rescue.webp"
              srcSet="/images/pillar-rescue-480.webp 480w, /images/pillar-rescue-900.webp 900w"
              sizes="(max-width: 980px) 100vw, 56vw"
              alt="Cão caramelo com expressão alegre, cercado por vegetação."
              width={1000}
              height={750}
              loading="lazy"
              decoding="async"
            />
            <div className={styles.rescueOverlay} aria-hidden="true" />
            <div className={styles.tileTop}>
              <span className={styles.tileNumber}>01</span>
              <span className={`${styles.iconBadge} ${styles.iconLight}`} aria-hidden="true">
                <ShieldCheck size={19} strokeWidth={1.8} />
              </span>
            </div>
            <div className={styles.rescueContent}>
              <h3 className={styles.tileTitle}>Resgate e proteção</h3>
              <p className={styles.tileText}>
                Retiramos animais de situações de abandono, perigo e vulnerabilidade,
                com respeito ao tempo e ao espaço de cada um.
              </p>
              <span className={styles.rescueTag}>
                <PawMark size={13} />
                Uma nova chance começa aqui
              </span>
            </div>
          </motion.article>

          <motion.article
            className={`${styles.tile} ${styles.shelter}`}
            {...reveal(0.08)}
          >
            <div className={styles.tileTop}>
              <span className={styles.tileNumber}>02</span>
              <span className={`${styles.iconBadge} ${styles.iconSky}`} aria-hidden="true">
                <House size={19} strokeWidth={1.8} />
              </span>
            </div>
            <div className={styles.shelterContent}>
              <h3 className={styles.tileTitle}>Abrigo e acolhimento</h3>
              <p className={styles.tileText}>
                Um lugar seguro para descansar, se recuperar e voltar a confiar. Aqui,
                ninguém precisa enfrentar o mundo sozinho.
              </p>
            </div>
            <div className={styles.archArt} aria-hidden="true">
              <span className={styles.archSun} />
              <span className={styles.archShape}>
                <PawMark size={28} />
              </span>
              <span className={styles.archLine} />
            </div>
            <p className={styles.shelterNote} aria-hidden="true">um teto, um afeto</p>
          </motion.article>

          <motion.article
            className={`${styles.tile} ${styles.health}`}
            {...reveal(0.04)}
          >
            <div className={styles.tileTop}>
              <span className={styles.tileNumber}>03</span>
              <span className={`${styles.iconBadge} ${styles.iconGreen}`} aria-hidden="true">
                <Stethoscope size={19} strokeWidth={1.8} />
              </span>
            </div>
            <h3 className={styles.tileTitle}>Saúde e vacinação</h3>
            <p className={styles.tileText}>
              Cuidados básicos e vacinação para melhorar a qualidade de vida e preparar
              cada animal para uma nova etapa.
            </p>
            <div className={styles.healthPhoto}>
              <img
                src="/images/pillar-health.webp"
                srcSet="/images/pillar-health-480.webp 480w, /images/pillar-health-900.webp 900w"
                sizes="(max-width: 980px) 50vw, 28vw"
                alt="Profissional de saúde examinando um cão golden retriever."
                width={1000}
                height={750}
                loading="lazy"
                decoding="async"
              />
            </div>
          </motion.article>

          <motion.article
            className={`${styles.tile} ${styles.adoption}`}
            {...reveal(0.1)}
          >
            <div className={styles.tileTop}>
              <span className={styles.tileNumber}>04</span>
              <span className={`${styles.iconBadge} ${styles.iconInk}`} aria-hidden="true">
                <HeartHandshake size={19} strokeWidth={1.8} />
              </span>
            </div>
            <h3 className={styles.tileTitle}>Adoção responsável</h3>
            <p className={`${styles.tileText} ${styles.adoptionText}`}>
              Encontros cuidadosos entre animais e pessoas dispostas a oferecer um lar
              seguro, amoroso e definitivo.
            </p>
            <a className={styles.tileLink} href="#adocao">
              Conhecer a adoção
              <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
            </a>
            <div className={styles.adoptionPhoto} aria-hidden="true">
              <img
                src="/images/pillar-adoption.webp"
                alt=""
                width={1000}
                height={750}
                loading="lazy"
                decoding="async"
              />
            </div>
          </motion.article>

          <motion.article
            className={`${styles.tile} ${styles.preservation}`}
            {...reveal(0.16)}
          >
            <div className={styles.tileTop}>
              <span className={styles.tileNumber}>05</span>
              <span className={`${styles.iconBadge} ${styles.iconSky}`} aria-hidden="true">
                <Leaf size={19} strokeWidth={1.8} />
              </span>
            </div>
            <h3 className={styles.tileTitle}>Preservação da vida animal</h3>
            <p className={styles.tileText}>
              A vida em todas as suas formas. Valorizamos a fauna e o bem-estar de cada
              ser vivo.
            </p>
            <span className={styles.leafOrbit} aria-hidden="true" />
            <span className={styles.wingMark} aria-hidden="true">
              <svg viewBox="0 0 64 40" fill="none">
                <path d="M3 33C18 28 31 17 38 3c5 14 11 23 23 30-17 3-34 3-58 0Z" stroke="currentColor" strokeWidth="1.2" />
                <path d="M38 3c-2 10-6 18-15 26" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
            </span>
          </motion.article>

          <motion.article
            className={`${styles.tile} ${styles.abandonment}`}
            {...reveal(0.06)}
          >
            <div className={styles.tileTop}>
              <span className={styles.tileNumber}>06</span>
              <span className={`${styles.iconBadge} ${styles.iconLight}`} aria-hidden="true">
                <Megaphone size={19} strokeWidth={1.8} />
              </span>
            </div>
            <div className={styles.abandonmentContent}>
              <h3 className={`${styles.tileTitle} ${styles.abandonmentTitle}`}>
                Nenhum animal deveria precisar sobreviver sozinho.
              </h3>
              <p className={styles.tileText}>
                Combater o abandono também é falar sobre ele. Conscientizamos sobre
                maus-tratos e os riscos que animais desamparados enfrentam nas ruas.
              </p>
            </div>
            <span className={styles.abandonmentMark} aria-hidden="true">×</span>
          </motion.article>

          <motion.article
            className={`${styles.tile} ${styles.quoteTile}`}
            {...reveal(0.12)}
          >
            <span className={styles.quoteMark} aria-hidden="true">“</span>
            <p className={styles.quoteText}>
              Proteger não é um gesto isolado. É uma escolha diária.
            </p>
            <div className={styles.quoteBottom}>
              <span className={styles.quoteLabel}>Nossa filosofia</span>
              <span className={styles.quotePaw} aria-hidden="true">
                <PawMark size={27} />
              </span>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  )
}
