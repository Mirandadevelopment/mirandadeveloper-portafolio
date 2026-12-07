// Modal de checkout da loja — Allan Miranda, Mirandadeveloper.
// LOJA GAMER (2026-12-07): o cliente escolhe o item de PRIORIDADE e
// deixa um recado; o pedido vai para o WhatsApp do Allan
// ((21) 98045-3478) com nome/e-mail do cliente logado, a lista com os
// preços, os totais separados (valor único x mensal) e a prioridade.
// NÃO há pagamento no site: a negociação de valores e prazos acontece
// no WhatsApp, como o Allan pediu. O carrinho NÃO é limpo ao enviar —
// se o WhatsApp não abrir, o cliente não perde a lista.
// — O modal só abre para cliente logado: o QuoteCart chama
//   requireAuth() antes, e o login retoma o checkout sozinho.
// — SEGURANÇA (2026-12-07): antes de enviar, a sessão é REVALIDADA no
//   servidor (ensureValidSession) e o pedido é GRAVADO na tabela
//   `orders` do Supabase, vinculado ao usuário autenticado. Se a sessão
//   expirou ou o pedido não gravou (ex.: tabela ainda não criada no
//   painel), o WhatsApp NÃO abre e o cliente vê um erro genérico —
//   nada é enviado como se tivesse sido registrado (fail safe).
//   O nº do pedido vai na mensagem, para o Allan cruzar com o banco.
// — Acessibilidade: fecha com ESC e clique fora, trava a rolagem,
//   move o foco ao abrir e o devolve ao fechar (padrão do StoreDetail).
import { useEffect, useRef, useState } from 'react'
import { useQuote, buildOrderPayload } from '../store/QuoteContext.jsx'
import { useAuth } from '../store/AuthContext.jsx'
import { createOrder } from '../lib/supabase.js'
import { formatBRL, priceLabel } from '../config/store.js'

export default function CheckoutModal({ open, onClose }) {
  const { cartItems, totals, buildCheckoutUrl } = useQuote()
  const { name, email, ensureValidSession, openAuth } = useAuth()
  const [priorityId, setPriorityId] = useState(null)
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const closeRef = useRef(null)
  const previousFocus = useRef(null)

  // Prioridade padrão: o primeiro item do carrinho.
  useEffect(() => {
    if (open && cartItems.length > 0) setPriorityId((prev) => (prev && cartItems.some((i) => i.id === prev) ? prev : cartItems[0].id))
  }, [open, cartItems])

  useEffect(() => {
    if (!open) return undefined
    previousFocus.current = document.activeElement
    closeRef.current?.focus()
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', onKey)
      if (previousFocus.current && typeof previousFocus.current.focus === 'function') previousFocus.current.focus()
    }
  }, [open, onClose])

  if (!open) return null

  // Fluxo do pedido (tudo autenticado, nada sai sem registro):
  // 1) revalida a sessão no servidor — token expirado ou revogado
  //    manda o cliente entrar de novo e o pedido NÃO é enviado;
  // 2) monta o pedido a partir do catálogo confiável (preços do
  //    store.js, nunca valores digitados) e grava na tabela `orders`;
  // 3) só com o pedido gravado, abre o WhatsApp com o nº do pedido.
  // Se qualquer passo falhar, mostra erro genérico e NÃO abre o
  // WhatsApp — o cliente mantém o carrinho e pode tentar de novo.
  const handleSend = async () => {
    if (busy || cartItems.length === 0) return
    setError('')
    setBusy(true)
    try {
      const session = await ensureValidSession()
      if (!session?.access_token || !session?.user?.id) {
        onClose()
        openAuth('login')
        return
      }
      const payload = buildOrderPayload({
        userId: session.user.id,
        customerName: name,
        customerEmail: email,
        items: cartItems,
        priorityId,
        note,
      })
      const saved = await createOrder({ accessToken: session.access_token, order: payload })
      const url = buildCheckoutUrl({ priorityId, note, name, email, orderRef: saved?.id || null })
      if (!url) throw new Error('ORDER_SAVE_FAILED')
      window.open(url, '_blank', 'noopener,noreferrer')
      onClose()
    } catch {
      setError('Não consegui registrar seu pedido com segurança. Confira sua conexão e tente de novo — nada foi enviado e seu carrinho está salvo.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center p-0 sm:items-center sm:p-6" role="presentation" onClick={onClose}>
      <div className="absolute inset-0 bg-night-950/85 backdrop-blur-sm" aria-hidden="true" />
      <div role="dialog" aria-modal="true" aria-labelledby="checkout-title"
        className="modal-pop glass neon-border relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-2xl bg-night-900/95 p-6 shadow-2xl shadow-black/60 sm:rounded-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] tracking-[0.25em] text-neon-cyan uppercase">Finalizar pedido</p>
            <h3 id="checkout-title" className="font-display mt-2 text-2xl font-bold text-white">Seu pedido no WhatsApp</h3>
            <p className="mt-1 text-sm text-slate-400">
              Logado como <span className="font-semibold text-slate-200">{name || 'Cliente'}</span>
              {email ? <span className="text-slate-500"> · {email}</span> : null}
            </p>
          </div>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Fechar finalização"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-night-700 text-slate-300 transition-colors hover:border-neon-cyan/50 hover:text-neon-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <h4 className="font-display mt-6 text-sm font-bold tracking-wider text-white uppercase">O que vai no pedido</h4>
        <ul className="mt-3 space-y-2">
          {cartItems.map((item) => (
            <li key={item.id} className="flex items-center justify-between gap-3 rounded-lg border border-night-700 bg-night-800/60 px-4 py-3">
              <span className="min-w-0 truncate text-sm font-medium text-slate-200">{item.title}</span>
              <span className="shrink-0 font-display text-sm font-bold text-white">{priceLabel(item)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-3 space-y-1 text-sm">
          {totals.oneOff > 0 && (
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Valor único (a partir de)</span>
              <span className="font-display font-bold text-white">{formatBRL(totals.oneOff)}</span>
            </div>
          )}
          {totals.monthly > 0 && (
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Mensalidade (a partir de)</span>
              <span className="font-display font-bold text-white">{formatBRL(totals.monthly)}/mês</span>
            </div>
          )}
        </div>

        <fieldset className="mt-7">
          <legend className="font-display text-sm font-bold tracking-wider text-white uppercase">
            Qual é a sua prioridade? <span className="font-body font-normal normal-case text-slate-400">(o Allan começa por ela)</span>
          </legend>
          <div className="mt-3 space-y-2" role="radiogroup" aria-label="Item de prioridade">
            {cartItems.map((item) => {
              const selected = priorityId === item.id
              return (
                <label key={item.id}
                  className={`flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-sm transition-all focus-within:ring-2 focus-within:ring-neon-cyan ${selected ? 'border-neon-cyan/60 bg-neon-cyan/10 font-semibold text-white' : 'border-night-700 bg-night-800/60 text-slate-300 hover:border-neon-cyan/40'}`}>
                  <input type="radio" name="checkout-priority" value={item.id} checked={selected}
                    onChange={() => setPriorityId(item.id)} className="h-4 w-4 shrink-0 accent-[#78e5ff]" />
                  <span className="min-w-0 truncate">{item.title}</span>
                  <span className="ml-auto shrink-0 font-mono text-xs text-slate-400">{priceLabel(item)}</span>
                </label>
              )
            })}
          </div>
        </fieldset>

        <div className="mt-6">
          <label className="block text-xs font-semibold tracking-wider text-slate-400 uppercase" htmlFor="checkout-note">
            Recado para o Allan <span className="font-body font-normal normal-case text-slate-500">(opcional)</span>
          </label>
          <textarea id="checkout-note" rows={3} value={note} onChange={(e) => setNote(e.target.value)}
            placeholder="Ex.: preciso do script de economia primeiro, o resto pode esperar — e me fala se tem desconto à vista."
            className="mt-2 w-full resize-y rounded-lg border border-neon-cyan/20 bg-night-800/60 px-4 py-3 text-sm text-slate-200 placeholder-slate-500 outline-none focus:border-neon-cyan/70" />
        </div>

        {error && <p role="alert" className="mt-6 rounded-lg border border-red-400/40 bg-red-400/10 px-4 py-3 text-sm text-red-200">{error}</p>}
        <button type="button" onClick={handleSend} disabled={busy || cartItems.length === 0}
          className="btn-shine mt-7 w-full rounded-lg bg-gradient-to-r from-neon-cyan to-neon-purple px-6 py-3.5 font-semibold text-night-950 transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan disabled:opacity-60">
          {busy ? 'Registrando seu pedido com segurança…' : 'Enviar pedido no WhatsApp'}
        </button>
        <p className="mt-3 text-center text-xs leading-relaxed text-slate-500">
          Seu pedido é registrado na sua conta antes de abrir o WhatsApp — com o nº do pedido na mensagem, para o Allan conferir. Sem pagamento no site: valores e prazos são negociados com o Allan por lá. Pagamento geralmente 50% no início e 50% na entrega, ou por marcos.
        </p>
      </div>
    </div>
  )
}
