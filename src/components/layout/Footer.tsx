import { ArrowUp, Facebook, Instagram, Mail, MapPin, MessageCircle, Youtube } from 'lucide-react'
import { Logo } from '../ui/Logo'
import { PawMark } from '../ui/PawMark'
import { navLinks, mailtoHref, site, whatsappHref } from '../../config/site'
import styles from './Footer.module.css'

const year = new Date().getFullYear()
const whatsapp = whatsappHref(site.contact.whatsapp)
const email = mailtoHref(site.contact.email)
const hasSocials = Boolean(site.contact.instagram || site.contact.facebook || site.contact.youtube)

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.orb} aria-hidden="true" />
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brandColumn}>
            <a href="#inicio" className={styles.brandLink} aria-label="Nobre Pets — voltar ao início">
              <Logo className={styles.logo} loading="lazy" />
            </a>
            <p className={styles.mission}>{site.tagline}</p>
            <p className={styles.about}>{site.description}</p>
          </div>

          <nav className={styles.navColumn} aria-label="Navegação do rodapé">
            <h2 className={styles.columnTitle}>Navegar</h2>
            <ul className={styles.links}>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.contactColumn}>
            <h2 className={styles.columnTitle}>Fale com a gente</h2>
            <ul className={styles.contactList}>
              {whatsapp ? (
                <li>
                  <a href={whatsapp} target="_blank" rel="noreferrer">
                    <MessageCircle size={16} aria-hidden="true" />
                    WhatsApp
                  </a>
                </li>
              ) : null}
              {email ? (
                <li>
                  <a href={email}>
                    <Mail size={16} aria-hidden="true" />
                    {site.contact.email}
                  </a>
                </li>
              ) : null}
              {site.contact.address ? (
                <li className={styles.address}>
                  <MapPin size={16} aria-hidden="true" />
                  <span>{site.contact.address}</span>
                </li>
              ) : null}
              <li>
                <a href="#contato">
                  <Mail size={16} aria-hidden="true" />
                  Formulário de contato
                </a>
              </li>
            </ul>

            {hasSocials ? (
              <div className={styles.socials} aria-label="Redes sociais">
                {site.contact.instagram ? (
                  <a href={site.contact.instagram} target="_blank" rel="noreferrer" aria-label="Instagram da Nobre Pets">
                    <Instagram size={18} aria-hidden="true" />
                  </a>
                ) : null}
                {site.contact.facebook ? (
                  <a href={site.contact.facebook} target="_blank" rel="noreferrer" aria-label="Facebook da Nobre Pets">
                    <Facebook size={18} aria-hidden="true" />
                  </a>
                ) : null}
                {site.contact.youtube ? (
                  <a href={site.contact.youtube} target="_blank" rel="noreferrer" aria-label="YouTube da Nobre Pets">
                    <Youtube size={18} aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            © {year} Nobre Pets. Todos os direitos reservados.
          </p>
          <span className={styles.footerPaw} aria-hidden="true">
            <PawMark size={15} />
          </span>
          <a href="#inicio" className={styles.backTop}>
            Voltar ao topo
            <span className={styles.upIcon} aria-hidden="true">
              <ArrowUp size={14} />
            </span>
          </a>
        </div>
      </div>

      <div className={styles.wordmark} aria-hidden="true">
        Nobre Pets
      </div>
    </footer>
  )
}
