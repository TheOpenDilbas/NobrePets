/// <reference types="vite/client" />

interface ImportMetaEnv {
  /**
   * Endpoint (POST JSON) que recebe as mensagens do formulário de contato.
   * Deixe vazio para exibir o modo de rascunho copiável.
   */
  readonly VITE_CONTACT_ENDPOINT?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
