interface ScribbleProps {
  className?: string
  color?: string
}

export function Scribble({ className, color = 'var(--orange)' }: ScribbleProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 300 26"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M4 18.5C63 7.5 120 6.5 177 11.5C217 15 255 16.5 296 9"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  )
}
