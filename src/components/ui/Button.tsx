import type { MouseEventHandler, ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import styles from './Button.module.css'

type ButtonVariant = 'primary' | 'sun' | 'light' | 'outline' | 'text'
type ButtonSize = 'md' | 'lg'

interface BaseProps {
  children: ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  icon?: boolean
  className?: string
  onClick?: MouseEventHandler<HTMLElement>
  ariaLabel?: string
}

interface LinkProps extends BaseProps {
  href: string
}

interface NativeButtonProps extends BaseProps {
  href?: undefined
  type?: 'button' | 'submit'
  disabled?: boolean
}

type ButtonProps = LinkProps | NativeButtonProps

export function Button(props: ButtonProps) {
  const { children, variant = 'primary', size = 'md', icon = true, className } = props

  const classes = [
    styles.button,
    styles[variant],
    styles[size],
    !icon ? styles.noIcon : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      <span className={styles.label}>{children}</span>
      {icon ? (
        <span className={styles.icon}>
          <ArrowUpRight aria-hidden="true" size={size === 'lg' ? 17 : 15} strokeWidth={2.4} />
        </span>
      ) : null}
    </>
  )

  if ('href' in props) {
    return (
      <a
        className={classes}
        href={props.href}
        onClick={props.onClick}
        aria-label={props.ariaLabel}
      >
        {content}
      </a>
    )
  }

  return (
    <button
      className={classes}
      type={props.type ?? 'button'}
      onClick={props.onClick}
      disabled={props.disabled}
      aria-label={props.ariaLabel}
    >
      {content}
    </button>
  )
}
