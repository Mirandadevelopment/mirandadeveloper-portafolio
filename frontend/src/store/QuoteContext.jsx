// Carrinho ÚNICO de orçamento — Allan Miranda, Mirandadeveloper.
// UNIFICAÇÃO (decisão do Allan, 2026-12-04): Loja (#loja) e Serviços
// (#servicos) usam ESTE MESMO estado. Não existe mais um carrinho local
// em Services.jsx e outro na Loja: um item adicionado em qualquer lugar
// aparece no mesmo lugar, com o mesmo total.
// — Totais separados: valor único (a partir de) + mensalidade (a partir de),
//   porque Dev Fixo é mensal e o resto é valor único.
// — Persistência em localStorage (chaves v2, para não misturar com o
//   carrinho antigo do repo errado).
// — Saídas: (1) WhatsApp, com a mensagem pré-preenchida (mesmo formato
//   que Services.jsx já usava); (2) rascunho para o formulário de contato;
//   (3) mailto de fallback para zeusmiranda63@gmail.com.
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { catalog, totalsFor, formatBRL, WHATSAPP_NUMBER, CONTACT_EMAIL } from '../config/store.js'

const QuoteContext = createContext(null)

const CART_KEY = 'mirandadeveloper-quote-cart-v2'
const FAVORITES_KEY = 'mirandadeveloper-favorites-v2'

function readIds(key) {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(key))
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string') : []
  } catch {
    return []
  }
}

function writeIds(key, ids) {
  try {
    window.localStorage.setItem(key, JSON.stringify(ids))
  } catch {
    // Armazenamento indisponível: a lista vive só na sessão.
  }
}

export function QuoteProvider({ children }) {
  const [cart, setCart] = useState(() => readIds(CART_KEY))
  const [favorites, setFavorites] = useState(() => readIds(FAVORITES_KEY))
  const [draft, setDraft] = useState(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [clientName, setClientName] = useState('')

  useEffect(() => writeIds(CART_KEY, cart), [cart])
  useEffect(() => writeIds(FAVORITES_KEY, favorites), [favorites])

  const addToCart = useCallback((id) => {
    setCart((prev) => (prev.includes(id) ? prev : [...prev, id]))
  }, [])
  const removeFromCart = useCallback((id) => {
    setCart((prev) => prev.filter((item) => item !== id))
  }, [])
  const toggleCart = useCallback((id) => {
    setCart((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }, [])
  const clearCart = useCallback(() => setCart([]), [])
  const toggleFavorite = useCallback((id) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }, [])

  const cartItems = useMemo(
    () => cart.map((id) => catalog.find((item) => item.id === id)).filter(Boolean),
    [cart],
  )
  const favoriteItems = useMemo(
    () => favorites.map((id) => catalog.find((item) => item.id === id)).filter(Boolean),
    [favorites],
  )
  const totals = useMemo(() => totalsFor(cartItems), [cartItems])

  const quoteLines = useCallback((items) => {
    const lines = items.map((item) => {
      const price = item.priceValue != null
        ? `${formatBRL(item.priceValue)}${item.billing === 'monthly' ? '/mês' : ''}`
        : 'a combinar'
      return `- ${item.title} — ${price}`
    })
    const t = totalsFor(items)
    if (t.oneOff > 0) lines.push(`Total (valor único, a partir de): ${formatBRL(t.oneOff)}`)
    if (t.monthly > 0) lines.push(`Total mensal (a partir de): ${formatBRL(t.monthly)}/mês`)
    if (t.hasMonthly) lines.push('Atenção: os itens mensais são cobrados todo mês, além do valor único.')
    return lines.join('\n')
  }, [])

  // Aceita um id único ('svc-...') ou uma lista de ids.
  const asIds = (extra) => (Array.isArray(extra) ? extra : extra ? [extra] : [])

  // WhatsApp — o CTA principal, igual ao que Services.jsx já fazia.
  const buildWhatsAppUrl = useCallback(
    (extraIds = [], name = clientName) => {
      const ids = [...new Set([...cart, ...asIds(extraIds)])]
      const items = ids.map((id) => catalog.find((item) => item.id === id)).filter(Boolean)
      if (items.length === 0) return null
      const greeting = name ? `Olá, Allan! Sou ${name}. ` : 'Olá, Allan! '
      const text = `${greeting}Quero um orçamento da sua loja:\n\n${quoteLines(items)}\n\nPagamento: 50% no início e 50% na entrega (ou por marcos). Pode me confirmar os valores e prazos?`
      return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
    },
    [cart, clientName, quoteLines],
  )

  // Rascunho para o formulário de contato (#contato).
  const sendQuote = useCallback(
    (extraIds = []) => {
      const ids = [...new Set([...cart, ...asIds(extraIds)])]
      const items = ids.map((id) => catalog.find((item) => item.id === id)).filter(Boolean)
      if (items.length === 0) return
      setCart(ids)
      setDraft({
        subject: `Pedido de orçamento — ${items.length} ${items.length === 1 ? 'item' : 'itens'} da loja`,
        message: `Olá, Allan! Tenho interesse nos seguintes itens da sua loja:\n\n${quoteLines(items)}\n\nPrazo desejado: a combinar.\n\nPode me passar mais detalhes, valores finais e prazos?`,
        nonce: Date.now(),
      })
      setCartOpen(false)
    },
    [cart, quoteLines],
  )

  const mailtoUrl = useCallback(
    (extraIds = []) => {
      const ids = [...new Set([...cart, ...asIds(extraIds)])]
      const items = ids.map((id) => catalog.find((item) => item.id === id)).filter(Boolean)
      if (items.length === 0) return `mailto:${CONTACT_EMAIL}`
      const params = new URLSearchParams({
        subject: `[Loja] Pedido de orçamento — ${items.length} ${items.length === 1 ? 'item' : 'itens'}`,
        body: `Olá, Allan! Tenho interesse nos seguintes itens da sua loja:\n\n${quoteLines(items)}\n\nPode me passar mais detalhes, valores finais e prazos?`,
      })
      return `mailto:${CONTACT_EMAIL}?${params.toString()}`
    },
    [cart, quoteLines],
  )

  const consumeDraft = useCallback(() => setDraft(null), [])

  const value = useMemo(
    () => ({
      cart, cartItems, favorites, favoriteItems, draft, cartOpen, setCartOpen,
      clientName, setClientName, totals,
      addToCart, removeFromCart, toggleCart, clearCart, toggleFavorite,
      sendQuote, consumeDraft, buildWhatsAppUrl, mailtoUrl,
    }),
    [cart, cartItems, favorites, favoriteItems, draft, cartOpen, clientName, totals,
      addToCart, removeFromCart, toggleCart, clearCart, toggleFavorite,
      sendQuote, consumeDraft, buildWhatsAppUrl, mailtoUrl],
  )

  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>
}

export function useQuote() {
  const ctx = useContext(QuoteContext)
  if (!ctx) throw new Error('useQuote deve ser usado dentro de <QuoteProvider>')
  return ctx
}
