import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Heart, Menu, X } from 'lucide-react'
import { Logo } from '../ui/Logo'
import { Button } from '../ui/Button'
import { useActiveSection } from '../../hooks/useActiveSection'
import { navLinks, sectionIds } from '../../config/site'
import styles from './Header.module.css'

const menuLinks = [...navLinks]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const activeSection = useActiveSection(sectionIds)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.classList.add('is-locked')
    document.body.style.overflow = 'hidden'
    const menuButton = menuButtonRef.current
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 80)

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        return
      }

      if (event.key !== 'Tab') return
      const focusable = overlayRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      )
      if (!focusable?.length) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      window.clearTimeout(focusTimer)
      document.body.classList.remove('is-locked')
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
      menuButton?.focus()
    }
  }, [open])

  useEffect(() => {
    const media = window.matchMedia('(min-width: 961px)')
    const handleChange = () => {
      if (media.matches) setOpen(false)
    }
    media.addEventListener('change', handleChange)
    return () => media.removeEventListener('change', handleChange)
  }, [])

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
        <div className={styles.inner}>
          <a className={styles.brand} href="#inicio" aria-label="Nobre Pets — ir para o início">
            <Logo className={styles.logo} />
          </a>

          <nav className={styles.desktopNav} aria-label="Navegação principal">
            <ul className={styles.navList}>
              {menuLinks.map((link) => {
                const id = link.href.replace('#', '')
                const isActive = activeSection === id
                return (
                  <li key={link.href}>
                    <a
                      className={`${styles.navLink} ${isActive ? styles.active : ''}`}
                      href={link.href}
                      aria-current={isActive ? 'location' : undefined}
                    >
                      {link.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className={styles.actions}>
            <a className={styles.helpButton} href="#como-ajudar">
              <span>Quero ajudar</span>
              <span className={styles.helpIcon} aria-hidden="true">
                <Heart size={14} strokeWidth={2.2} />
              </span>
            </a>
            <button
              ref={menuButtonRef}
              className={styles.menuButton}
              type="button"
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label="Abrir menu"
              onClick={() => setOpen(true)}
            >
              <Menu size={20} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="menu-mobile"
            ref={overlayRef}
            className={styles.overlay}
            role="dialog"
            aria-modal="true"
            aria-label="Menu principal"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.overlayOrb} aria-hidden="true" />
            <div className={styles.overlayTop}>
              <a href="#inicio" aria-label="Nobre Pets — ir para o início" onClick={() => setOpen(false)}>
                <Logo className={styles.overlayLogo} />
              </a>
              <button
                ref={closeButtonRef}
                className={styles.closeButton}
                type="button"
                aria-label="Fechar menu"
                onClick={() => setOpen(false)}
              >
                <X size={22} strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>

            <nav className={styles.overlayNav} aria-label="Navegação principal">
              <ul>
                {menuLinks.map((link, index) => (
                  <motion.li
                    key={link.href}
                    initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + index * 0.055, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <a href={link.href} onClick={() => setOpen(false)}>
                      <span className={styles.overlayIndex}>0{index + 1}</span>
                      <span>{link.label}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className={styles.overlayFooter}>
              <p>Protegendo vidas, construindo novos começos.</p>
              <Button href="#como-ajudar" variant="sun" size="lg" onClick={() => setOpen(false)}>
                Quero ajudar
              </Button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
