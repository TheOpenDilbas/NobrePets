/**
 * Configuração central da Nobre Pets.
 *
 * Tudo o que é institucional, numérico ou de contato deve ser alterado aqui.
 * Campos vazios são ocultados automaticamente na interface.
 */
export interface SiteConfig {
  name: string
  tagline: string
  description: string
  stats: {
    /**
     * Total de animais resgatados pela iniciativa.
     * Use null enquanto o dado oficial não estiver disponível.
     */
    rescuedTotal: number | null
    /**
     * Animais acolhidos e disponíveis para adoção neste momento.
     * Use null enquanto o dado oficial não estiver disponível.
     */
    availableForAdoption: number | null
    note: string
  }
  contact: {
    /** Endpoint que recebe o POST do formulário (JSON). */
    formEndpoint: string
    /** Apenas números, com DDI e DDD. Ex.: 5511999999999 */
    whatsapp: string
    email: string
    address: string
    instagram: string
    facebook: string
    youtube: string
  }
}

export const site: SiteConfig = {
  name: 'Nobre Pets',
  tagline: 'Protegendo vidas, construindo novos começos.',
  description:
    'Uma iniciativa de proteção, resgate, acolhimento e adoção responsável de animais em situação de rua.',
  stats: {
    rescuedTotal: null,
    availableForAdoption: null,
    note: 'Estamos consolidando nossos registros oficiais. Sem estimativas: quando os números estiverem prontos, cada um deles vai representar uma vida.',
  },
  contact: {
    formEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT?.trim() ?? '',
    // Preencha apenas com informações oficiais. Links vazios não aparecem no site.
    whatsapp: '',
    email: '',
    address: '',
    instagram: '',
    facebook: '',
    youtube: '',
  },
}

export const navLinks = [
  { label: 'Quem somos', href: '#quem-somos' },
  { label: 'Nosso trabalho', href: '#impacto' },
  { label: 'Adoção', href: '#adocao' },
  { label: 'Como ajudar', href: '#como-ajudar' },
  { label: 'Contato', href: '#contato' },
] as const

export const sectionIds = ['quem-somos', 'impacto', 'adocao', 'como-ajudar', 'contato']

export function whatsappHref(number: string): string | null {
  const digits = number.replace(/\D/g, '')
  return digits.length >= 10 ? `https://wa.me/${digits}` : null
}

export function mailtoHref(email: string): string | null {
  return email.trim() ? `mailto:${email.trim()}` : null
}
