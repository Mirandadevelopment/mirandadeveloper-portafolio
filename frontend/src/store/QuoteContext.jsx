// Carrinho ÚNICO de orçamento — Allan Miranda, Mirandadeveloper.
// UNIFICAÇÃO (decisão do Allan, 2026-12-04): Loja (#loja) e Serviços
// (#servicos) usam ESTE MESMO estado. Não existe mais um carrinho local
// em Services.jsx e outro na Loja: um item adicionado em qualquer lugar
// aparece no mesmo lugar, com o mesmo total.
// — Totais separados: valor único (a partir de) + mensalidade (a partir de),
//   porque Dev Fixo é mensal e o resto é valor único.
// — Persistência em localStorage (chaves v2, para não misturar com o
//   carrinho antigo do repo errado).
// — LOJA GAMER + LOGIN (2026-12-07): o carrinho e os favoritos passam a
//   ser POR CLIENTE LOGADO. Sem login, usam as chaves anônimas de sempre
//   (nada muda para quem navega sem conta). Ao entrar, o que estava no
//   carrinho anônimo é somado ao carrinho da conta (sem perder nada); ao
//   sair, volta a lista anônima. A chave anônima continua idêntica à de
//   antes, então nenhum carrinho antigo é apagado.
// — Saídas: (1) checkout AUTENTICADO com pedido registrado no Supabase
//   e mensagem para o WhatsApp (buildCheckoutUrl); (2) rascunho para o
//   formulário de contato; (3) mailto de fallback para
//   zeusmiranda63@gmail.com. O atalho anônimo de WhatsApp (buildWhatsAppUrl,
//   que mandava a lista sem login) foi REMOVIDO no endurecimento de
//   segurança de 2026-12-07: toda compra passa pelo checkout autenticado.
// — SEGURANÇA (2026-12-07): preços e totais sempre do catálogo confiável
//   (config/store.js); o recado do cliente é higienizado antes de ir para
//   o WhatsApp e para o banco; o pedido é montado por buildOrderPayload()
//   e gravado com o user_id da sessão validada (ver CheckoutModal.jsx).
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { catalog, totalsFor, formatBRL, WHATSAPP_NUMBER, CONTACT_EMAIL } from '../config/store.js'
import { useAuth } from './AuthContext.jsx'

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

// Chave da lista: anônima de sempre, ou da conta quando logado.
const cartKeyFor = (userId) => (userId ? `${CART_KEY}:u:${userId}` : CART_KEY)
const favoritesKeyFor = (userId) => (userId ? `${FAVORITES_KEY}:u:${userId}` : FAVORITES_KEY)

// Limpa o recado do cliente antes de ir para o WhatsApp e para o banco:
// tira caracteres de controle (que poderiam quebrar o formato da
// mensagem ou injetar linhas falsas, ex.: um "Total: R$ 0" inventado),
// achata quebras de linha e limita a 500 caracteres.
export function sanitizeNote(note) {
  return String(note || '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 500)
}

// Mensagem do pedido (função pura e exportada, para teste): nome/e-mail
// do cliente, lista com preços, totais separados, prioridade e recado.
// Sem pagamento no site — a negociação acontece no WhatsApp.
// orderRef: nº do pedido já gravado no Supabase (8 primeiros caracteres
// do id), para o Allan cruzar o WhatsApp com o banco.
export function buildCheckoutMessage({ items, name, email, priorityId = null, note = '', orderRef = null }) {
  const contact = email ? ` (${email})` : ''
  const priority = priorityId ? items.find((i) => i.id === priorityId) : null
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
  const out = [
    `Olá, Allan! Sou ${name}${contact}.`,
    'Quero fechar um pedido na sua loja:',
    '',
    ...lines,
  ]
  if (orderRef) {
    out.push('')
    out.push(`Pedido nº ${String(orderRef).slice(0, 8)} (registrado na minha conta)`)
  }
  if (priority) {
    out.push('')
    out.push(`Minha prioridade: ${priority.title}`)
  }
  const cleanNote = sanitizeNote(note)
  if (cleanNote) {
    out.push('')
    out.push(`Recado: ${cleanNote}`)
  }
  out.push('')
  out.push('Pagamento: 50% no início e 50% na entrega (ou por marcos). Pode me confirmar os valores e prazos para a gente negociar?')
  return out.join('\n')
}

// Monta o pedido para gravar no Supabase (tabela `orders`).
// SEGURANÇA: preços e totais SEMPRE vêm do catálogo confiável
// (config/store.js). Os itens são resolvidos pelo id — qualquer valor
// que venha de fora (ex.: preço adulterado no navegador) é ignorado.
// A prioridade só vale se for um dos itens do carrinho. O user_id vem
// da sessão validada no servidor, nunca de um campo digitado.
// Erros: ORDER_NO_USER (sem usuário autenticado) e ORDER_EMPTY
// (carrinho vazio ou só com ids inválidos).
export function buildOrderPayload({ userId, customerName = '', customerEmail = '', items, priorityId = null, note = '' }) {
  if (!userId) throw new Error('ORDER_NO_USER')
  const validItems = (Array.isArray(items) ? items : [])
    .map((it) => catalog.find((c) => c.id === (typeof it === 'string' ? it : it?.id)))
    .filter(Boolean)
  if (validItems.length === 0) throw new Error('ORDER_EMPTY')
  const t = totalsFor(validItems)
  const priority = priorityId ? validItems.find((i) => i.id === priorityId) : null
  return {
    user_id: userId,
    customer_name: String(customerName || customerEmail || 'Cliente da loja').slice(0, 120),
    customer_email: String(customerEmail || '').slice(0, 160),
    items: validItems.map((i) => ({
      id: i.id,
      title: i.title,
      kind: i.kind,
      priceValue: i.priceValue ?? null,
      billing: i.billing || 'one_off',
    })),
    total_one_off: t.oneOff,
    total_monthly: t.monthly,
    priority_item_id: priority?.id || null,
    priority_item_title: priority?.title || null,
    note: sanitizeNote(note),
    status: 'pending',
  }
}

export function QuoteProvider({ children }) {
  const { user } = useAuth()
  const userId = user?.id || null
  const [scope, setScope] = useState('anon')
  const [cart, setCart] = useState(() => readIds(CART_KEY))
  const [favorites, setFavorites] = useState(() => readIds(FAVORITES_KEY))
  const [draft, setDraft] = useState(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [clientName, setClientName] = useState('')

  // Troca de conta: ao ENTRAR, soma o carrinho anônimo ao da conta
  // (nada se perde); ao SAIR, volta a lista anônima.
  const prevUserIdRef = useRef(userId)
  useEffect(() => {
    const prevUserId = prevUserIdRef.current
    if (prevUserId === userId) return
    prevUserIdRef.current = userId
    if (userId) {
      const mergedCart = [...new Set([...readIds(cartKeyFor(userId)), ...readIds(CART_KEY)])]
      const mergedFavorites = [...new Set([...readIds(favoritesKeyFor(userId)), ...readIds(FAVORITES_KEY)])]
      writeIds(cartKeyFor(userId), mergedCart)
      writeIds(favoritesKeyFor(userId), mergedFavorites)
      writeIds(CART_KEY, [])
      writeIds(FAVORITES_KEY, [])
      setScope(`u:${userId}`)
      setCart(mergedCart)
      setFavorites(mergedFavorites)
    } else {
      setScope('anon')
      setCart(readIds(CART_KEY))
      setFavorites(readIds(FAVORITES_KEY))
    }
  }, [userId])

  useEffect(() => writeIds(cartKeyFor(scope === 'anon' ? null : scope.slice(2)), cart), [cart, scope])
  useEffect(() => writeIds(favoritesKeyFor(scope === 'anon' ? null : scope.slice(2)), favorites), [favorites, scope])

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

  // O atalho anônimo de WhatsApp (buildWhatsAppUrl) foi REMOVIDO no
  // endurecimento de segurança (2026-12-07): ele mandava a lista de
  // compras sem login, furando a autenticação do pedido. Toda compra
  // agora passa pelo checkout autenticado (buildCheckoutUrl, abaixo),
  // com o pedido gravado no Supabase antes de abrir o WhatsApp.

  // CHECKOUT DA LOJA GAMER (2026-12-07): monta a mensagem do pedido
  // para o WhatsApp do Allan com nome/e-mail do cliente logado, a lista
  // com preços, os totais separados, o item de PRIORIDADE do cliente e
  // o recado dele. Não há pagamento no site: a negociação acontece no
  // WhatsApp, como o Allan pediu. Sem login, o CheckoutModal nem abre
  // (o AuthModal aparece primeiro) — mas a função tolera chamada sem
  // usuário e usa o nome digitado como fallback.
  // orderRef: nº do pedido já gravado no Supabase (ver CheckoutModal) —
  // vai na mensagem para o Allan cruzar o WhatsApp com o banco.
  const buildCheckoutUrl = useCallback(
    ({ priorityId = null, note = '', name = '', email = '', orderRef = null } = {}) => {
      const items = cartItems
      if (items.length === 0) return null
      const who = name || clientName || 'Cliente da loja'
      const text = buildCheckoutMessage({ items, name: who, email, priorityId, note, orderRef })
      return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
    },
    [cartItems, clientName],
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
      sendQuote, consumeDraft, buildCheckoutUrl, mailtoUrl,
    }),
    [cart, cartItems, favorites, favoriteItems, draft, cartOpen, clientName, totals,
      addToCart, removeFromCart, toggleCart, clearCart, toggleFavorite,
      sendQuote, consumeDraft, buildCheckoutUrl, mailtoUrl],
  )

  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>
}

export function useQuote() {
  const ctx = useContext(QuoteContext)
  if (!ctx) throw new Error('useQuote deve ser usado dentro de <QuoteProvider>')
  return ctx
}
