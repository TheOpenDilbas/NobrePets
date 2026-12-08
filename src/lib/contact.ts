export type ContactIntent = 'adocao' | 'apoio' | 'voluntariado' | 'outro'

export const CONTACT_INTENT_EVENT = 'nobre-pets:contact-intent'

export const contactSubjects: Record<ContactIntent, string> = {
  adocao: 'Adoção',
  apoio: 'Apoio à iniciativa',
  voluntariado: 'Voluntariado',
  outro: 'Outro assunto',
}

export const interestOptions = [
  { value: '', label: 'Selecione (opcional)' },
  { value: contactSubjects.adocao, label: 'Quero adotar' },
  { value: contactSubjects.apoio, label: 'Quero apoiar' },
  { value: contactSubjects.voluntariado, label: 'Quero ser voluntário(a)' },
  { value: contactSubjects.outro, label: 'Outro assunto' },
]

export function isContactIntent(value: string | null): value is ContactIntent {
  return value === 'adocao' || value === 'apoio' || value === 'voluntariado' || value === 'outro'
}

export function readContactIntent(): ContactIntent | null {
  if (typeof window === 'undefined') return null
  return isContactIntent(new URLSearchParams(window.location.search).get('interesse'))
    ? (new URLSearchParams(window.location.search).get('interesse') as ContactIntent)
    : null
}

/**
 * Leva a pessoa ao formulário já com o assunto escolhido.
 * Usa um evento próprio para funcionar sem recarregar a página.
 */
export function requestContact(intent: ContactIntent): void {
  const url = new URL(window.location.href)
  url.searchParams.set('interesse', intent)
  url.hash = 'contato'
  window.history.replaceState(null, '', url)
  window.dispatchEvent(new CustomEvent<ContactIntent>(CONTACT_INTENT_EVENT, { detail: intent }))

  const target = document.getElementById('contato')
  if (!target) return
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    try {
      const textarea = document.createElement('textarea')
      textarea.value = text
      textarea.setAttribute('readonly', '')
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      const copied = document.execCommand('copy')
      document.body.removeChild(textarea)
      return copied
    } catch {
      return false
    }
  }
}
