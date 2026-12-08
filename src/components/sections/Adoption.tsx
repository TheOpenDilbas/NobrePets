import { useState } from 'react'
import { ShieldCheck } from 'lucide-react'
import { animals, type AnimalSpecies } from '../../data/animals'
import { requestContact } from '../../lib/contact'
import { PawMark } from '../ui/PawMark'
import { Reveal } from '../ui/Reveal'
import { SectionTag } from '../ui/SectionTag'
import { Button } from '../ui/Button'
import styles from './Adoption.module.css'

type Filter = 'todos' | AnimalSpecies

const availableAnimals = animals.filter((animal) => animal.status === 'disponivel')
const filters: Array<{ value: Filter; label: string }> = [
  { value: 'todos', label: 'Todos' },
  { value: 'cao', label: 'Cães' },
  { value: 'gato', label: 'Gatos' },
]

function handleAdoptionContact() {
  requestContact('adocao')
}

export function Adoption() {
  const [filter, setFilter] = useState<Filter>('todos')

  const visibleAnimals =
    filter === 'todos'
      ? availableAnimals
      : availableAnimals.filter((animal) => animal.species === filter)

  return (
    <section className={`section ${styles.adoption}`} id="adocao" aria-labelledby="adoption-title">
      <div className={styles.sun} aria-hidden="true" />
      <div className={styles.bigRing} aria-hidden="true" />
      <div className="container">
        <header className={styles.header}>
          <Reveal>
            <SectionTag index="03">Adoção</SectionTag>
          </Reveal>
          <div className={styles.headingRow}>
            <Reveal delay={0.06}>
              <h2 id="adoption-title" className={styles.title}>
                Talvez seu melhor amigo <span className="italic">esteja aqui.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.14} className={styles.headingAside}>
              <p>
                Adotar é abrir espaço para uma nova história. É escolher acompanhar,
                cuidar e oferecer um lar — com tempo, informação e responsabilidade.
              </p>
              <span className={styles.headingMark} aria-hidden="true">
                <PawMark size={22} />
              </span>
            </Reveal>
          </div>
        </header>

        {availableAnimals.length > 0 ? (
          <div className={styles.galleryArea}>
            <Reveal className={styles.galleryHeader}>
              <div className={styles.filters} role="group" aria-label="Filtrar animais por espécie">
                {filters.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    className={`${styles.filter} ${filter === option.value ? styles.filterActive : ''}`}
                    aria-pressed={filter === option.value}
                    onClick={() => setFilter(option.value)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
              <p className={styles.galleryCount}>
                {visibleAnimals.length}{' '}
                {visibleAnimals.length === 1 ? 'amigo disponível' : 'amigos disponíveis'}
              </p>
            </Reveal>

            <div className={styles.gallery}>
              {visibleAnimals.map((animal) => (
                <Reveal key={animal.id} className={styles.cardWrap} delay={0.05}>
                  <article className={styles.card}>
                    <div className={styles.cardImage}>
                      <img
                        src={animal.image}
                        alt={animal.imageAlt}
                        width={720}
                        height={880}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className={styles.cardSpecies}>
                        {animal.species === 'cao' ? 'Cão' : 'Gato'}
                      </span>
                    </div>
                    <div className={styles.cardBody}>
                      <div className={styles.cardMeta}>
                        <span>{animal.species === 'cao' ? 'Cão' : 'Gato'}</span>
                        {animal.age ? <span>{animal.age}</span> : null}
                        {animal.sex ? <span>{animal.sex}</span> : null}
                      </div>
                      <h3 className={styles.cardName}>{animal.name}</h3>
                      <p className={styles.cardText}>{animal.description}</p>
                      <Button
                        variant="outline"
                        size="md"
                        className={styles.cardButton}
                        onClick={handleAdoptionContact}
                        ariaLabel={`Quero conhecer ${animal.name}`}
                      >
                        Quero conhecer
                      </Button>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        ) : (
          <div className={styles.empty}>
            <Reveal className={styles.emptyCopy} amount={0.15}>
              <p className={styles.status}>
                <span aria-hidden="true" />
                Perfis em atualização
              </p>
              <h3 className={styles.emptyTitle}>Estamos preparando os próximos encontros.</h3>
              <p className={styles.emptyText}>
                Os perfis de adoção ainda não estão disponíveis. Estamos organizando cada
                informação com o cuidado que uma nova família merece. Em breve, os animais
                que esperam por um lar estarão aqui.
              </p>
              <p className={styles.emptyPhrase}>
                Adotar é oferecer uma nova história.
              </p>
              <div className={styles.emptyActions}>
                <a href="#como-ajudar" className="link-underline">
                  Conhecer formas de ajudar
                </a>
              </div>
              <p className={styles.honesty}>
                <ShieldCheck size={16} strokeWidth={1.8} aria-hidden="true" />
                Nada de histórias inventadas: somente perfis reais serão publicados por aqui.
              </p>
            </Reveal>

            <Reveal className={styles.portal} delay={0.1} amount={0.12}>
              <div className={styles.portalOrbit} aria-hidden="true" />
              <div className={styles.portalOrbitDashed} aria-hidden="true" />
              <div className={styles.portalPhoto}>
                <img
                  src="/images/adoption-square.webp"
                  srcSet="/images/adoption-square-500.webp 500w, /images/adoption-square-900.webp 900w"
                  sizes="(max-width: 820px) 78vw, 32vw"
                  alt="Cão caramelo sentado, com um brinquedo macio na boca, em um fundo claro."
                  width={900}
                  height={900}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <span className={styles.soonBadge}>Em breve</span>
              <span className={styles.portalLabel}>
                cada retrato,
                <br />
                uma nova história
              </span>
              <span className={styles.portalPaw} aria-hidden="true">
                <PawMark size={30} />
              </span>
              <span className={styles.portalDot} aria-hidden="true" />
            </Reveal>
          </div>
        )}

        <Reveal className={styles.ctaBand} amount={0.2}>
          <span className={styles.ctaPaw} aria-hidden="true">
            <PawMark size={64} />
          </span>
          <div className={styles.ctaCopy}>
            <span className={styles.ctaKicker}>Adoção responsável</span>
            <h3>Adotar é oferecer uma nova história.</h3>
            <p>
              O primeiro passo é uma conversa com a equipe. Sem cadastros automáticos,
              sem pressa: só um encontro que pode mudar duas vidas.
            </p>
          </div>
          <div className={styles.ctaAction}>
            <Button
              size="lg"
              variant="primary"
              href="#contato"
              onClick={(event) => {
                event.preventDefault()
                handleAdoptionContact()
              }}
            >
              Tenho interesse em adotar
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
