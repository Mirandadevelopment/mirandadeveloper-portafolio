// Carrinho ÚNICO de orçamento (Loja + Serviços) — Allan Miranda, Mirandadeveloper.
// Botão flutuante + gaveta lateral. Totais separados em valor único e
// mensalidade, porque Dev Fixo é mensal e o resto é valor único.
// CTA principal: WhatsApp (mesmo formato que Services.jsx já usava).
// Plano B: preencher o formulário de contato (#contato). Plano C: mailto.
// ATENÇÃO NA REVISÃO: o FloatingWhatsApp já existe no site; confira no PR
// se os dois botões flutuantes se sobrepõem no mobile e ajuste o
// bottom-* se necessário (o carrinho usa bottom-20 aqui).
import { useEffect, useRef } from 'react'
import { useQuote } from '../store/QuoteContext.jsx'
import { formatBRL, priceLabel } from '../config/store.js'

export default function QuoteCart() {
  const { cartItems, cartOpen, setCartOpen, removeFromCart, clearCart, sendQuote, totals, clientName, setClientName, buildWhatsAppUrl, mailtoUrl } = useQuote()
  const closeRef = useRef(null)
  const previousFocus = useRef(null)

  useEffect(() => {
    if (!cartOpen) return undefined
    previousFocus.current = document.activeElement
    closeRef.current?.focus()
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => { if (e.key === 'Escape') setCartOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', onKey)
      if (previousFocus.current && typeof previousFocus.current.focus === 'function') previousFocus.current.focus()
    }
  }, [cartOpen, setCartOpen])

  const handleSend = () => {
    sendQuote()
    const target = document.getElementById('contato')
    if (target) target.scrollIntoView({ behavior: 'smooth' })
  }

  const whatsappUrl = buildWhatsAppUrl()

  return (
    <>
      <button type="button" onClick={() => setCartOpen(true)}
        aria-label={`Abrir lista de orçamento, ${cartItems.length} ${cartItems.length === 1 ? 'item' : 'itens'}`}
        className={`fixed right-5 bottom-20 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple text-night-950 shadow-xl shadow-black/50 transition-transform duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan ${cartItems.length > 0 ? 'cart-fab--has-items' : ''}`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l2.6 12.5a2 2 0 0 0 2 1.5h8.8a2 2 0 0 0 2-1.6L22 7H6" />
          <circle cx="10" cy="21" r="1.6" />
          <circle cx="18" cy="21" r="1.6" />
        </svg>
        {cartItems.length > 0 && (
          <span key={cartItems.length} className="cart-badge-pop absolute -top-1 -right-1 flex h-6 min-w-6 items-center justify-center rounded-full bg-white px-1 font-mono text-xs font-bold text-night-950">{cartItems.length}</span>
        )}
      </button>

      {cartOpen && (
        <div className="fixed inset-0 z-[80]" role="presentation" onClick={() => setCartOpen(false)}>
          <div className="absolute inset-0 bg-night-950/85 backdrop-blur-sm" aria-hidden="true" />
          <aside role="dialog" aria-modal="true" aria-label="Lista de orçamento"
            className="cart-drawer absolute top-0 right-0 flex h-full w-full max-w-md flex-col border-l border-neon-cyan/20 bg-night-900/95 shadow-2xl shadow-black/60"
            onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-night-700 px-6 py-5">
              <div>
                <h3 className="font-display text-lg font-bold text-white">Seu orçamento</h3>
                <p className="text-xs text-slate-400">
                  {cartItems.length === 0 ? 'Nenhum item ainda — vale para a Loja e para Serviços.' : `${cartItems.length} ${cartItems.length === 1 ? 'item escolhido' : 'itens escolhidos'}`}
                </p>
              </div>
              <button ref={closeRef} type="button" onClick={() => setCartOpen(false)} aria-label="Fechar lista de orçamento"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-night-700 text-slate-300 transition-colors hover:border-neon-cyan/50 hover:text-neon-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {cartItems.length === 0 ? (
                <div className="py-10 text-center">
                  <p className="font-display font-bold text-white">Sua lista está vazia</p>
                  <p className="mx-auto mt-2 max-w-xs text-sm text-slate-400">Volte à loja ou aos Serviços e toque em “+ Orçamento”. Os dois usam a mesma lista.</p>
                  <a href="#loja" onClick={() => setCartOpen(false)}
                    className="btn-shine mt-6 inline-block rounded-lg bg-gradient-to-r from-neon-cyan to-neon-purple px-6 py-3 text-sm font-semibold text-night-950 transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan">
                    Explorar a loja
                  </a>
                </div>
              ) : (
                <ul className="space-y-3">
                  {cartItems.map((item, index) => (
                    <li key={item.id} className="cart-item glass neon-border flex items-start gap-3 rounded-xl p-4" style={{ '--stagger': `${Math.min(index, 9) * 45}ms` }}>
                      <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${item.gradient} font-display text-sm font-bold text-white`}>
                        {item.title.slice(0, 2).toUpperCase()}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-white">{item.title}</p>
                        <p className="text-xs text-slate-400">{item.kind === 'service' ? 'Serviço' : 'Projeto'} · {priceLabel(item)}</p>
                      </div>
                      <button type="button" onClick={() => removeFromCart(item.id)} aria-label={`Remover ${item.title} do orçamento`}
                        className="rounded-lg px-2 py-1 text-slate-400 transition-colors hover:text-red-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan">✕</button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="border-t border-night-700 px-6 py-5">
                <label className="block text-xs font-semibold tracking-wider text-slate-400 uppercase" htmlFor="quote-name">Seu nome (opcional)</label>
                <input id="quote-name" type="text" value={clientName} onChange={(e) => setClientName(e.target.value)} placeholder="Como posso te chamar?"
                  className="mt-2 w-full rounded-lg border border-neon-cyan/20 bg-night-800/60 px-4 py-2.5 text-sm text-slate-200 placeholder-slate-500 outline-none focus:border-neon-cyan/70" />
                {totals.oneOff > 0 && (
                  <div className="mt-4 flex items-center justify-between text-sm">
                    <span className="text-slate-400">Valor único (a partir de)</span>
                    <span className="font-display font-bold text-white">{formatBRL(totals.oneOff)}</span>
                  </div>
                )}
                {totals.monthly > 0 && (
                  <div className="mt-2 flex items-center justify-between text-sm">
                    <span className="text-slate-400">Mensalidade (a partir de)</span>
                    <span className="font-display font-bold text-white">{formatBRL(totals.monthly)}/mês</span>
                  </div>
                )}
                <p className="mt-2 text-xs text-slate-500">Pagamento geralmente 50% no início e 50% na entrega, ou por marcos.</p>
                {whatsappUrl && (
                  <a href={whatsappUrl} target="_blank" rel="noreferrer"
                    className="btn-shine mt-4 block w-full rounded-lg bg-gradient-to-r from-neon-cyan to-neon-purple px-6 py-3.5 text-center font-semibold text-night-950 transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan">
                    Enviar pedido pelo WhatsApp
                  </a>
                )}
                <button type="button" onClick={handleSend}
                  className="mt-3 w-full rounded-lg border border-neon-cyan/40 px-6 py-3 text-sm font-semibold text-neon-cyan transition-colors hover:bg-neon-cyan/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan">
                  Ou preencher o formulário de contato
                </button>
                <a href={mailtoUrl()} className="mt-3 block text-center text-sm font-medium text-neon-cyan transition-colors hover:text-neon-purple focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan">
                  ou enviar por e-mail
                </a>
                <button type="button" onClick={clearCart}
                  className="mt-2 w-full text-center text-xs text-slate-500 transition-colors hover:text-slate-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan">
                  Limpar lista
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  )
}
