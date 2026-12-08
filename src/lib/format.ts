import type { ContactFormValues } from './validation'

const numberFormatter = new Intl.NumberFormat('pt-BR')

export function formatNumber(value: number): string {
  return numberFormatter.format(value)
}

export function formatStat(value: number | null): string {
  return value === null ? '—' : formatNumber(value)
}

export function buildContactMessage(values: ContactFormValues): string {
  const subject = values.subject ? `Assunto: ${values.subject}\n` : ''
  return [
    'Olá, equipe Nobre Pets!',
    '',
    `Meu nome é ${values.name.trim()}.`,
    `Meu e-mail é ${values.email.trim()}.`,
    '',
    subject.trimEnd(),
    values.message.trim(),
  ]
    .join('\n')
    .trim()
}
