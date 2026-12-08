interface LogoProps {
  className?: string
  loading?: 'eager' | 'lazy'
}

export function Logo({ className, loading = 'eager' }: LogoProps) {
  return (
    <img
      className={className}
      src="/brand/nobre-pets-logo.png"
      alt="Nobre Pets — logomarca com um cachorro, um gato e um pássaro"
      width={376}
      height={308}
      loading={loading}
      decoding="async"
    />
  )
}
