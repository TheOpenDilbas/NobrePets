import { PawMark } from '../ui/PawMark'
import { Reveal } from '../ui/Reveal'
import { SectionTag } from '../ui/SectionTag'
import { Button } from '../ui/Button'
import styles from './About.module.css'

const principles = ['Acolhimento', 'Responsabilidade', 'Esperança']

export function About() {
  return (
    <section className={`section ${styles.about}`} id="quem-somos" aria-labelledby="about-title">
      <div className={styles.topLine} aria-hidden="true" />
      <div className="container">
        <header className={styles.header}>
          <Reveal>
            <SectionTag index="01" >Quem somos</SectionTag>
          </Reveal>
          <div className={styles.headingRow}>
            <Reveal delay={0.08}>
              <h2 id="about-title" className={styles.title}>
                Mais do que resgatar animais, <span className="italic">transformamos destinos.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.16} className={styles.headingAside}>
              <p>
                Cuidar é enxergar a vida que existe por trás de cada olhar. É oferecer
                tempo, proteção e a chance de recomeçar.
              </p>
              <span className={styles.headingPaw} aria-hidden="true">
                <PawMark size={22} />
              </span>
            </Reveal>
          </div>
        </header>

        <div className={styles.body}>
          <Reveal className={styles.collage} amount={0.12}>
            <div className={styles.mainFrameWrap}>
              <div className={styles.frameBack} aria-hidden="true" />
              <figure className={styles.mainFrame}>
                <img
                  src="/images/about-care.webp"
                  srcSet="/images/about-care-560.webp 560w, /images/about-care-900.webp 900w"
                  sizes="(max-width: 900px) 82vw, 34vw"
                  alt="Pessoa acariciando um gato com cuidado, em um ambiente tranquilo."
                  width={1050}
                  height={1300}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>
                  <span aria-hidden="true">·</span>
                  Presença que acalma
                </figcaption>
              </figure>
            </div>

            <figure className={styles.smallFrame}>
              <img
                src="/images/about-puppy.webp"
                srcSet="/images/about-puppy-480.webp 480w, /images/about-puppy-800.webp 800w"
                sizes="(max-width: 900px) 38vw, 15vw"
                alt="Filhote de pelo castanho descansando em uma cama macia."
                width={800}
                height={800}
                loading="lazy"
                decoding="async"
              />
            </figure>

            <div className={styles.coordinates} aria-hidden="true">
              <span>23°33′S</span>
              <span className={styles.coordLine} />
              <span>46°38′W</span>
            </div>

            <p className={styles.handNote} aria-hidden="true">
              cada vida,
              <br />
              um novo começo
              <svg viewBox="0 0 90 45" fill="none">
                <path
                  d="M5 5c25 2 50 14 58 36"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeDasharray="2 5"
                />
                <path d="m58 34 5 5 5-5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </p>
          </Reveal>

          <div className={styles.content}>
            <Reveal delay={0.06}>
              <p className={styles.lead}>
                <span className={styles.dropCap}>M</span>
                uitos animais enfrentam, todos os dias, o abandono, a fome, a doença e a
                falta de um lugar seguro. A Nobre Pets existe para olhar para essas vidas
                com atenção — e oferecer uma nova possibilidade.
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <p className={styles.text}>
                Resgatamos, acolhemos e cuidamos. Promovemos saúde, vacinação e adoção
                responsável, sempre com respeito ao tempo e à história de cada animal.
                Acreditamos que proteção também é criar vínculos, despertar empatia e
                transformar a forma como as pessoas enxergam a vida animal.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <blockquote className={styles.quote}>
                <PawMark className={styles.quotePaw} size={28} />
                <p>
                  “Por trás de cada animal resgatado, existe uma vida que merece ser
                  protegida.”
                </p>
                <cite>Nobre Pets</cite>
              </blockquote>
            </Reveal>

            <Reveal delay={0.24}>
              <div className={styles.principles} aria-label="Valores da Nobre Pets">
                {principles.map((principle, index) => (
                  <span key={principle}>
                    {index > 0 ? <i aria-hidden="true">·</i> : null}
                    {principle}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <Button href="#impacto" variant="outline" className={styles.aboutCta}>
                Conheça nosso trabalho
              </Button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
