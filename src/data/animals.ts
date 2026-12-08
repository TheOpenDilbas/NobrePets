export type AnimalSpecies = 'cao' | 'gato'

export interface Animal {
  id: string
  name: string
  species: AnimalSpecies
  /** Idade legível, apenas quando confirmada. Ex.: "2 anos". */
  age?: string
  /** Sexo, apenas quando confirmado. */
  sex?: 'fêmea' | 'macho'
  description: string
  image: string
  imageAlt: string
  status: 'disponivel' | 'em_cuidado' | 'adotado'
  /** Destaque opcional para a galeria. */
  featured?: boolean
}

/**
 * Perfis de adoção.
 *
 * Enquanto a lista estiver vazia, a seção exibe um estado de atualização —
 * nunca perfis, nomes ou histórias inventadas.
 *
 * Para publicar um animal, preencha o modelo abaixo com dados reais:
 *
 * {
 *   id: 'nome-do-animal',
 *   name: 'Nome real',
 *   species: 'cao',
 *   age: '2 anos',
 *   sex: 'fêmea',
 *   description: 'Uma descrição curta e verdadeira sobre o animal.',
 *   image: '/images/adocao/nome-do-animal.webp',
 *   imageAlt: 'Descrição objetiva da foto.',
 *   status: 'disponivel',
 *   featured: true,
 * }
 */
export const animals: Animal[] = []
