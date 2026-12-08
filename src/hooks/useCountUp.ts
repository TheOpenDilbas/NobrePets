import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'

interface CountUpResult {
  ref: React.RefObject<HTMLDivElement | null>
  value: number | null
}

/**
 * Anima um número quando o elemento entra na tela.
 * Se o dado for null, preserva o estado "em atualização".
 * A preferência por movimento reduzido mostra o valor final imediatamente.
 */
export function useCountUp(target: number | null, duration = 1600): CountUpResult {
  const ref = useRef<HTMLDivElement>(null)
  const [value, setValue] = useState<number | null>(target)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (target === null) {
      setValue(null)
      return
    }

    if (reduceMotion) {
      setValue(target)
      return
    }

    const node = ref.current
    if (!node) {
      setValue(target)
      return
    }

    let frame = 0
    let started = false
    let cancelled = false

    const animate = (startedAt: number) => {
      const elapsed = performance.now() - startedAt
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(eased * target))

      if (progress < 1 && !cancelled) {
        frame = requestAnimationFrame(() => animate(startedAt))
      }
    }

    const start = () => {
      if (started) return
      started = true
      setValue(0)
      frame = requestAnimationFrame(() => animate(performance.now()))
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          start()
          observer.disconnect()
        }
      },
      { threshold: 0.35 },
    )

    setValue(0)
    observer.observe(node)

    return () => {
      cancelled = true
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [target, duration, reduceMotion])

  return { ref, value }
}
