// Modal de detalhes — Allan Miranda, Mirandadeveloper.
// LOJA GAMER (2026-12-07): mesmo conteúdo do detalhe anterior, com a
// capa estilo "arte do jogo" e o preço em destaque verde, no visual da
// nova loja. Acessibilidade: fecha com ESC e com clique fora, trava a
// rolagem do fundo, move o foco para o botão de fechar ao abrir e o
// devolve ao fechar. Preços e prazos são os reais do catálogo
// (store.js); projetos mostram "Ver código no GitHub" em vez de preço.
import { useEffect, useRef } from 'react'
import StoreIcon from './StoreIcons.jsx'
import { kindLabel, priceLabel } from '../config/store.js'

export default function StoreDetail({ item, inCart, isFavorite, onClose, onToggleCart, onToggleFavorite, onRequestQuote }) {
  const closeRef = useRef(null)
  const previousFocus = useRef(null)

  useEffect(() => {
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
  }, [onClose])

  if (!item) return null

  const ghost = String(item.category || '').split(' ')[0].toUpperCase()

  const scrollToContact = () => {
    const target = document.getElementById('contato')
    if (target) target.scrollIntoView({ behavior: 'smooth' })
  }

  const handleRequestQuote = () => {
    onRequestQuote(item.id)
    onClose()
    scrollToContact()
  }

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-6" role="presentation" onClick={onClose}>
      <div className="absolute inset-0 bg-night-950/85 backdrop-blur-sm" aria-hidden="true" />
      <div role="dialog" aria-modal="true" aria-labelledby="store-detail-title"
        className="modal-pop glass neon-border relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl bg-night-900/95 p-6 shadow-2xl shadow-black/60 sm:rounded-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}>
        <div className={`gamer-cover relative flex aspect-[16/7] items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br ${item.gradient} text-white`}>
          <span className="gamer-cover-ghost" aria-hidden="true">{ghost}</span>
          <span className="gamer-cover-grid" aria-hidden="true" />
          <span className="icon-tile gamer-cover-icon gamer-cover-icon--lg">
            <StoreIcon name={item.icon} className="h-14 w-14" />
          </span>
          <span className="gamer-cover-shine" aria-hidden="true" />
          {item.featured && (
            <span className="absolute top-3 left-3 rounded-md bg-black/55 px-2 py-1 font-mono text-[10px] font-bold tracking-widest text-amber-300 ring-1 ring-amber-300/50 backdrop-blur-sm">★ DESTAQUE</span>
          )}
        </div>
        <div className="mt-6 flex items-start justify-between gap-4">
          <div>
            <span className="rounded-full bg-neon-purple/15 px-3 py-1 text-xs font-medium text-neon-purple">
              {kindLabel(item.kind)} · {item.category}
            </span>
            <h3 id="store-detail-title" className="font-display mt-3 text-2xl font-bold text-white">{item.title}</h3>
            <p className="mt-1 text-sm text-slate-400">{item.tagline}</p>
          </div>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Fechar detalhes"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-night-700 text-slate-300 transition-colors hover:border-neon-cyan/50 hover:text-neon-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <p className="mt-5 leading-relaxed text-slate-300">{item.description}</p>

        <h4 className="font-display mt-7 text-sm font-bold tracking-wider text-white uppercase">O que está incluído</h4>
        <ul className="mt-3 space-y-2">
          {item.deliverables.map((d) => (
            <li key={d} className="flex items-start gap-2 text-sm text-slate-300">
              <span className="mt-0.5 text-neon-cyan" aria-hidden="true">✓</span>{d}
            </li>
          ))}
        </ul>

        <h4 className="font-display mt-7 text-sm font-bold tracking-wider text-white uppercase">Tecnologias</h4>
        <div className="mt-3 flex flex-wrap gap-2">
          {item.tech.map((t) => (
            <span key={t} className="rounded border border-neon-cyan/20 bg-night-800 px-2.5 py-1 font-mono text-xs text-neon-cyan">{t}</span>
          ))}
        </div>

        <h4 className="font-display mt-7 text-sm font-bold tracking-wider text-white uppercase">Como funciona</h4>
        <ol className="mt-3 space-y-2">
          {item.process.map((step, i) => (
            <li key={step} className="flex items-start gap-3 text-sm text-slate-300">
              <span className="font-display flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-neon-cyan/15 text-xs font-bold text-neon-cyan">{i + 1}</span>
              {step}
            </li>
          ))}
        </ol>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-night-700 bg-night-800/60 px-5 py-4">
          <div>
            <div className="font-mono text-[11px] tracking-wider text-slate-500 uppercase">Investimento</div>
            <div className="gamer-price font-display text-lg font-extrabold">{priceLabel(item)}</div>
          </div>
          <div>
            <div className="font-mono text-[11px] tracking-wider text-slate-500 uppercase">Prazo</div>
            <div className="font-display text-lg font-bold text-white">{item.deadline}</div>
          </div>
          {item.repo && (
            <a href={item.repo} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-neon-cyan/40 bg-neon-cyan/10 px-4 py-2 text-sm font-semibold text-neon-cyan transition-colors hover:bg-neon-cyan/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan">
              Ver código no GitHub <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
        <p className="mt-3 text-xs text-slate-500">
          {item.kind === 'service'
            ? 'Valores "a partir de", como já publicados no site. Pagamento geralmente 50% no início e 50% na entrega, ou por marcos — PIX, transferência ou cartão.'
            : 'Projeto já entregue. Quer algo parecido? Peça um orçamento.'}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" onClick={handleRequestQuote}
            className="btn-shine flex-1 rounded-lg bg-gradient-to-r from-neon-cyan to-neon-purple px-6 py-3.5 font-semibold text-night-950 transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan">
            Pedir orçamento deste item
          </button>
          <button type="button" onClick={onToggleCart} aria-pressed={inCart}
            className={`rounded-lg px-5 py-3.5 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan ${inCart ? 'bg-emerald-400/15 text-emerald-300 ring-1 ring-emerald-400/50' : 'border border-neon-cyan/40 text-neon-cyan hover:bg-neon-cyan/10'}`}>
            {inCart ? '✓ No carrinho' : '+ Adicionar ao carrinho'}
          </button>
          <button type="button" onClick={onToggleFavorite} aria-pressed={isFavorite}
            aria-label={isFavorite ? 'Remover dos favoritos' : 'Salvar nos favoritos'}
            className={`rounded-lg border px-4 py-3.5 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan ${isFavorite ? 'border-neon-purple/60 bg-neon-purple/20 text-neon-purple' : 'border-night-700 text-slate-300 hover:border-neon-purple/50 hover:text-neon-purple'}`}>
            {isFavorite ? '♥ Favorito' : '♡ Favoritar'}
          </button>
        </div>
      </div>
    </div>
  )
}
