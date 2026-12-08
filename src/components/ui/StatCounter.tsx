import { useCountUp } from '../../hooks/useCountUp'
import { formatStat } from '../../lib/format'
import styles from './StatCounter.module.css'

interface StatCounterProps {
  value: number | null
  label: string
  position: 'first' | 'second'
}

export function StatCounter({ value, label, position }: StatCounterProps) {
  const { ref, value: animatedValue } = useCountUp(value)
  const isUpdating = value === null

  return (
    <div className={`${styles.counter} ${position === 'second' ? styles.second : ''}`}>
      <div ref={ref} className={styles.numberWrap}>
        <span className={styles.number} aria-hidden="true">
          {isUpdating ? formatStat(null) : formatStat(animatedValue)}
        </span>
        <span className={styles.paw} aria-hidden="true">
          <svg viewBox="0 0 40 40" fill="currentColor">
            <ellipse cx="11.4" cy="12.3" rx="4" ry="5.4" transform="rotate(-27 11.4 12.3)" />
            <ellipse cx="20" cy="9.4" rx="4.1" ry="5.8" transform="rotate(-3 20 9.4)" />
            <ellipse cx="28.7" cy="12.3" rx="4" ry="5.4" transform="rotate(27 28.7 12.3)" />
            <path d="M20 17.2c5.8 0 10.6 4.3 10.6 9.5 0 4.1-3.1 7.1-7.3 7.1-1.7 0-2.5-.6-3.3-.6s-1.6.6-3.3.6c-4.2 0-7.3-3-7.3-7.1 0-5.2 4.8-9.5 10.6-9.5Z" />
          </svg>
        </span>
      </div>
      <p className={styles.label}>{label}</p>
      <span className={`${styles.status} ${!isUpdating ? styles.ready : ''}`}>
        <span className={styles.dot} aria-hidden="true" />
        {isUpdating ? 'Dados em atualização' : 'Registro oficial'}
      </span>
      <span className="sr-only">
        {isUpdating
          ? `${label}: dado em atualização.`
          : `${label}: ${formatStat(value)}.`}
      </span>
    </div>
  )
}
