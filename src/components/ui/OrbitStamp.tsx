import { useId } from 'react'
import { PawMark } from './PawMark'
import styles from './OrbitStamp.module.css'

interface OrbitStampProps {
  className?: string
}

export function OrbitStamp({ className }: OrbitStampProps) {
  const id = useId().replaceAll(':', '')
  const pathId = `orbit-${id}`

  return (
    <div className={[styles.stamp, className ?? ''].filter(Boolean).join(' ')} aria-hidden="true">
      <svg className={styles.ring} viewBox="0 0 120 120" focusable="false">
        <defs>
          <path id={pathId} d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
        </defs>
        <text className={styles.text}>
          <textPath href={`#${pathId}`} startOffset="0%">
            cuidado · respeito · recomeço · cuidado · respeito · recomeço ·
          </textPath>
        </text>
      </svg>
      <span className={styles.core}>
        <PawMark size={22} />
      </span>
    </div>
  )
}
