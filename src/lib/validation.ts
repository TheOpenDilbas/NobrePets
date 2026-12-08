export interface ContactFormValues {
  name: string
  email: string
  subject: string
  message: string
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>

export const emptyContactForm: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validateContact(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {}

  if (values.name.trim().length < 2) {
    errors.name = 'Conte seu nome para que possamos responder.'
  }

  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Informe um e-mail válido, como nome@exemplo.com.'
  }

  if (values.message.trim().length < 10) {
    errors.message = 'Escreva um pouco mais sobre o que você precisa ou deseja compartilhar.'
  } else if (values.message.trim().length > 2000) {
    errors.message = 'Sua mensagem pode ter no máximo 2.000 caracteres.'
  }

  return errors
}

export function hasErrors(errors: ContactFormErrors): boolean {
  return Object.values(errors).some(Boolean)
}
