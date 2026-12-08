interface PawMarkProps {
  className?: string
  size?: number
}

export function PawMark({ className, size = 24 }: PawMarkProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <ellipse cx="11.4" cy="12.3" rx="4" ry="5.4" transform="rotate(-27 11.4 12.3)" />
      <ellipse cx="20" cy="9.4" rx="4.1" ry="5.8" transform="rotate(-3 20 9.4)" />
      <ellipse cx="28.7" cy="12.3" rx="4" ry="5.4" transform="rotate(27 28.7 12.3)" />
      <path d="M20 17.2c5.8 0 10.6 4.3 10.6 9.5 0 4.1-3.1 7.1-7.3 7.1-1.7 0-2.5-.6-3.3-.6s-1.6.6-3.3.6c-4.2 0-7.3-3-7.3-7.1 0-5.2 4.8-9.5 10.6-9.5Z" />
    </svg>
  )
}
