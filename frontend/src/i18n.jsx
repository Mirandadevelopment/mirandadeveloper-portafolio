// Idiomas PT/EN — Allan Miranda, Mirandadeveloper.
// Português fica português, inglês fica inglês: a pessoa escolhe
// no seletor do topo e a escolha fica salva no navegador dela.
import { createContext, useContext, useEffect, useState } from 'react'

const LanguageContext = createContext({ lang: 'pt', setLang: () => {} })
const LANG_KEY = 'mirandadeveloper-lang'

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return window.localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'pt'
    } catch {
      return 'pt'
    }
  })

  useEffect(() => {
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR'
    try {
      window.localStorage.setItem(LANG_KEY, lang)
    } catch {
      /* localStorage indisponível */
    }
  }, [lang])

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}

export const texts = {
  pt: {
    skip: 'Pular para o conteúdo',
    nav: {
      '#inicio': 'Início',
      '#sobre': 'Sobre',
      '#loja': 'Loja',
      '#projetos': 'Projetos',
      '#servicos': 'Serviços',
      '#trajetoria': 'Trajetória',
      '#contato': 'Contato',
      '#habilidades': 'Habilidades',
      '#processo': 'Processo',
      '#faq': 'FAQ',
      '#feedback': 'Feedback',
    },
    loading: 'Carregando…',
    signIn: 'Entrar',
    signInStore: 'Entrar na loja',
    myStore: 'Minha loja',
    signOut: 'Sair da conta',
    startMission: 'Iniciar missão',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    closeAccount: 'Fechar menu da conta',
    accountOf: 'Conta de',
    client: 'Cliente',
    home: 'início',
    language: 'Idioma',
    sistemasTitle: 'Informática e Montador de PC gratuito',
    sistemasText:
      'Monte a seleção de peças por uso, marca e geração do processador e marca da placa de vídeo, com valores médios pesquisados, total ao vivo e links das lojas para comprar você mesmo. Montagem presencial no Rio de Janeiro e região, base em Magé, RJ: trabalho R$ 199, gamer R$ 299, top de linha a partir de R$ 399, mais deslocamento combinado antes.',
    sistemasButton: 'Abrir Montador de PC',
    communityTitle: 'Comunidade gratuita de ofertas de PC e setup',
    communityText:
      'Grupo gratuito no Telegram só pra receber oferta de PC, hardware, periférico e setup gamer das lojas oficiais: Mercado Livre, Shopee, TikTok Shop, Terabyte, Amazon e outros sites. Cada post mostra a loja oficial, o preço com data e o link oficial da loja pra comprar direto nela. Sem enrolação e sem preço inventado. #publi',
    communityButton: 'Entrar na comunidade de ofertas no Telegram',
  },
  en: {
    skip: 'Skip to content',
    nav: {
      '#inicio': 'Home',
      '#sobre': 'About',
      '#loja': 'Store',
      '#projetos': 'Projects',
      '#servicos': 'Services',
      '#trajetoria': 'Journey',
      '#contato': 'Contact',
      '#habilidades': 'Skills',
      '#processo': 'Process',
      '#faq': 'FAQ',
      '#feedback': 'Feedback',
    },
    loading: 'Loading…',
    signIn: 'Sign in',
    signInStore: 'Sign in to the store',
    myStore: 'My store',
    signOut: 'Sign out',
    startMission: 'Start mission',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    closeAccount: 'Close account menu',
    accountOf: 'Account of',
    client: 'Client',
    home: 'home',
    language: 'Language',
    sistemasTitle: 'IT services and free PC Builder',
    sistemasText:
      'Build your parts selection by use, processor brand and generation, and graphics card brand, with researched average prices, a live total, and store links to buy it yourself. In-person assembly in Rio de Janeiro and region, based in Magé, RJ: work R$ 199, gaming R$ 299, top of the line from R$ 399, plus travel agreed in advance.',
    sistemasButton: 'Open PC Builder',
    communityTitle: 'Free PC and setup deals community',
    communityText:
      'Free Telegram group just to receive PC, hardware, peripheral and gaming setup deals from official stores: Mercado Livre, Shopee, TikTok Shop, Terabyte, Amazon and other sites. Every post shows the official store, the dated price and the official store link to buy directly there. No fluff and no made-up prices. #publi',
    communityButton: 'Join the deals community on Telegram',
  },
}
