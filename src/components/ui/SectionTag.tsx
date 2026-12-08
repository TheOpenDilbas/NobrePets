import styles from './SectionTag.module.css'

interface SectionTagProps {
  index: string
  children: string
  tone?: 'dark' | 'light'
  className?: string
}

export function SectionTag({ index, children, tone = 'dark', className }: SectionTagProps) {
  return (
    <span
      className={[styles.tag, tone === 'light' ? styles.light : '', className ?? '']
        .filter(Boolean)
        .join(' ')}
    >
      <span className={styles.index}>{index}</span>
      <span className={styles.line} aria-hidden="true" />
      <span className={styles.label}>{children}</span>
    </span>
  )
}
