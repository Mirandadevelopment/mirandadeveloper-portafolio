// Card estilo produto — Allan Miranda, Mirandadeveloper.
import StoreIcon from './StoreIcons.jsx'
import { kindLabel, priceLabel } from '../config/store.js'

// Card estilo produto de loja. Serviços mostram o preço real ("a partir
// de R$ ..."); projetos mostram "Ver projeto" e o link fica no detalhe.
export default function StoreCard({ item, index = 0, inCart, isFavorite, onDetails, onToggleCart, onToggleFavorite }) {
  return (
    <article
      className={`store-card glass neon-border group relative flex flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black/50${item.featured ? ' xmas-featured' : ''}`}
      style={{ '--stagger': `${Math.min(index, 11) * 55}ms` }}
    >
      <span className="store-card-sheen" aria-hidden="true" />
      <button type="button" onClick={onDetails} aria-label={`Ver detalhes de ${item.title}`}
        className="block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan">
        <div className={`flex h-36 items-center justify-center bg-gradient-to-br ${item.gradient} text-white transition-transform duration-500 group-hover:scale-[1.03]`}>
          <span className="icon-tile">
            <StoreIcon name={item.icon} className="h-12 w-12" />
          </span>
        </div>
        <div className="p-6 pb-4">
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-full bg-neon-purple/15 px-3 py-1 text-xs font-medium text-neon-purple">
              {kindLabel(item.kind)} · {item.category}
            </span>
            {item.featured && (
              <span className="rounded-full bg-neon-cyan/15 px-3 py-1 text-xs font-semibold text-neon-cyan">Destaque</span>
            )}
          </div>
          <h3 className="font-display mt-4 text-lg font-bold text-white transition-colors group-hover:text-neon-cyan">{item.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.tagline}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {item.tech.slice(0, 3).map((t) => (
              <span key={t} className="rounded border border-neon-cyan/20 bg-night-800 px-2 py-0.5 font-mono text-xs text-neon-cyan">{t}</span>
            ))}
          </div>
        </div>
      </button>
      <div className="mt-auto flex items-center justify-between gap-3 px-6 pb-5">
        <div>
          <div className="font-display text-base font-bold text-white">{priceLabel(item)}</div>
          <div className="font-mono text-[11px] text-slate-500">
            {item.kind === 'service' ? `prazo: ${item.deadline.toLowerCase()}` : 'projeto já entregue'}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={onToggleFavorite} aria-pressed={isFavorite}
            aria-label={isFavorite ? `Remover ${item.title} dos favoritos` : `Salvar ${item.title} nos favoritos`}
            title={isFavorite ? 'Remover dos favoritos' : 'Salvar nos favoritos'}
            className={`flex h-10 w-10 items-center justify-center rounded-lg border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan ${isFavorite ? 'border-neon-purple/60 bg-neon-purple/20 text-neon-purple' : 'border-night-700 text-slate-400 hover:border-neon-purple/50 hover:text-neon-purple'}`}>
            <svg key={isFavorite ? 'fav-on' : 'fav-off'} viewBox="0 0 24 24" fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" className={`h-5 w-5 ${isFavorite ? 'fav-pop' : ''}`} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-7.5-4.6-9.5-9C1 8.5 3 5 6.5 5c2 0 3.5 1.1 4.5 2.6l1 1.4 1-1.4C14 6.1 15.5 5 17.5 5 21 5 23 8.5 21.5 12c-2 4.4-9.5 9-9.5 9z" />
            </svg>
          </button>
          <button type="button" onClick={onToggleCart} aria-pressed={inCart}
            className={`btn-shine rounded-lg px-4 py-2.5 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan ${inCart ? 'bg-emerald-400/15 text-emerald-300 ring-1 ring-emerald-400/50' : 'bg-gradient-to-r from-neon-cyan to-neon-purple text-night-950 hover:scale-[1.03]'}`}>
            {inCart ? '✓ No orçamento' : '+ Orçamento'}
          </button>
        </div>
      </div>
    </article>
  )
}
