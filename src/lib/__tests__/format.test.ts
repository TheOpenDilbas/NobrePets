import { describe, expect, it } from 'vitest'
import { buildContactMessage, formatNumber, formatStat } from '../format'

describe('formatNumber', () => {
  it('usa o formato brasileiro de milhar', () => {
    expect(formatNumber(1280)).toBe('1.280')
  })
})

describe('formatStat', () => {
  it('preserva o estado de dado não informado', () => {
    expect(formatStat(null)).toBe('—')
  })

  it('formata números reais', () => {
    expect(formatStat(128)).toBe('128')
  })
})

describe('buildContactMessage', () => {
  it('monta uma mensagem legível com os dados do formulário', () => {
    const message = buildContactMessage({
      name: ' Ana ',
      email: ' ana@exemplo.com ',
      subject: 'Adoção',
      message: ' Gostaria de saber mais. ',
    })
    expect(message).toContain('Meu nome é Ana.')
    expect(message).toContain('Assunto: Adoção')
    expect(message).toContain('Gostaria de saber mais.')
  })
})
