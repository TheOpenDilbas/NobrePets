import { describe, expect, it } from 'vitest'
import { emptyContactForm, hasErrors, validateContact } from '../validation'

describe('validateContact', () => {
  it('aponta os campos obrigatórios', () => {
    const errors = validateContact(emptyContactForm)
    expect(errors.name).toBeDefined()
    expect(errors.email).toBeDefined()
    expect(errors.message).toBeDefined()
    expect(hasErrors(errors)).toBe(true)
  })

  it('rejeita e-mails inválidos', () => {
    const errors = validateContact({
      name: 'Ana',
      email: 'ana@',
      subject: '',
      message: 'Quero ajudar com a iniciativa.',
    })
    expect(errors.email).toBeDefined()
  })

  it('aceita um formulário válido', () => {
    const errors = validateContact({
      name: 'Ana',
      email: 'ana@exemplo.com',
      subject: 'Adoção',
      message: 'Gostaria de conhecer os animais disponíveis.',
    })
    expect(hasErrors(errors)).toBe(false)
  })
})
