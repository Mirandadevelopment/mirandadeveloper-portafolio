// Card estilo game-store — Allan Miranda, Mirandadeveloper.
// LOJA GAMER (2026-12-07): visual de loja de jogos premium (melhor
// que a Steam) — capa grande estilo "arte do jogo" (gradiente do item
// + textura + ícone gigante + texto fantasma da categoria), selos,
// preço em destaque e ação de carrinho. Sem imagem externa: a arte é
// CSS puro, então nada quebra se o arquivo não existir.
// — layout="tile": grade da loja (2 colunas no celular, até 4 no desktop).
// — layout="spotlight": vitrine "EM DESTAQUE" (cartão largo, rolagem
//   horizontal). Mesmos dados, mesmo carrinho, mesmos favoritos.
// Preços e prazos são os reais do catálogo (store.js); projetos mostram
// "Ver projeto" e o link fica no detalhe.
import StoreIcon from './StoreIcons.jsx'
import { kindLabel, priceLabel } from '../config/store.js'

function Cover({ item, size }) {
  const ghost = String(item.category || '').split(' ')[0].toUpperCase()
  return (
    <div className={`gamer-cover relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${item.gradient} ${size === 'spotlight' ? 'aspect-[16/8]' : 'aspect-[16/10]'}`}>
      <span className="gamer-cover-ghost" aria-hidden="true">{ghost}</span>
      <span className="gamer-cover-grid" aria-hidden="true" />
      <span className={`icon-tile gamer-cover-icon ${size === 'spotlight' ? 'gamer-cover-icon--lg' : ''}`}>
        <StoreIcon name={item.icon} className={size === 'spotlight' ? 'h-16 w-16' : 'h-12 w-12'} />
      </span>
      <span className="gamer-cover-shine" aria-hidden="true" />
    </div>
  )
}

function Badges({ item }) {
  return (
    <div className="pointer-events-none absolute top-3 left-3 z-10 flex flex-wrap gap-1.5">
      {item.featured && (
        <span className="rounded-md bg-black/55 px-2 py-1 font-mono text-[10px] font-bold tracking-widest text-amber-300 ring-1 ring-amber-300/50 backdrop-blur-sm">★ DESTAQUE</span>
      )}
      {item.kind === 'service' && item.billing === 'monthly' && (
        <span className="rounded-md bg-black/55 px-2 py-1 font-mono text-[10px] font-bold tracking-widest text-white ring-1 ring-white/30 backdrop-blur-sm">MENSAL</span>
      )}
      {item.kind === 'project' && (
        <span className="rounded-md bg-black/55 px-2 py-1 font-mono text-[10px] font-bold tracking-widest text-white ring-1 ring-white/30 backdrop-blur-sm">ENTREGUE</span>
      )}
    </div>
  )
}

function FavoriteButton({ item, isFavorite, onToggleFavorite, compact = false }) {
  return (
    <button type="button" onClick={(e) => { e.stopPropagation(); onToggleFavorite() }} aria-pressed={isFavorite}
      aria-label={isFavorite ? `Remover ${item.title} dos favoritos` : `Salvar ${item.title} nos favoritos`}
      title={isFavorite ? 'Remover dos favoritos' : 'Salvar nos favoritos'}
      className={`absolute top-3 right-3 z-10 flex items-center justify-center rounded-full border backdrop-blur-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${compact ? 'h-8 w-8' : 'h-9 w-9'} ${isFavorite ? 'border-rose-300/70 bg-rose-500/30 text-rose-200' : 'border-white/25 bg-black/45 text-white/85 hover:border-rose-300/60 hover:text-rose-200'}`}>
      <svg key={isFavorite ? 'fav-on' : 'fav-off'} viewBox="0 0 24 24" fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" className={`h-4 w-4 ${isFavorite ? 'fav-pop' : ''}`} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-7.5-4.6-9.5-9C1 8.5 3 5 6.5 5c2 0 3.5 1.1 4.5 2.6l1 1.4 1-1.4C14 6.1 15.5 5 17.5 5 21 5 23 8.5 21.5 12c-2 4.4-9.5 9-9.5 9z" />
      </svg>
    </button>
  )
}

// Card estilo produto de loja. Serviços mostram o preço real ("a partir
// de R$ ..."); projetos mostram "Ver projeto" e o link fica no detalhe.
export default function StoreCard({ item, index = 0, inCart, isFavorite, onDetails, onToggleCart, onToggleFavorite, layout = 'tile' }) {
  if (layout === 'spotlight') {
    return (
      <article
        className={`gamer-card group relative flex w-[290px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#121b2c] transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan-300/40 hover:shadow-[0_24px_54px_rgba(0,0,0,0.55),0_0_36px_rgba(120,229,255,0.16)] sm:w-[340px]${item.featured ? ' gamer-card--featured' : ''}`}
        style={{ '--stagger': `${Math.min(index, 11) * 55}ms` }}
      >
        <button type="button" onClick={onDetails} aria-label={`Ver detalhes de ${item.title}`}
          className="relative block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan">
          <Cover item={item} size="spotlight" />
          <Badges item={item} />
          <div className="p-5 pb-3">
            <span className="text-[11px] font-semibold tracking-wider text-cyan-300 uppercase">{kindLabel(item.kind)} · {item.category}</span>
            <h3 className="font-display mt-2 line-clamp-2 text-lg leading-snug font-bold text-white transition-colors group-hover:text-neon-cyan">{item.title}</h3>
            <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-400">{item.tagline}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {item.tech.slice(0, 3).map((t) => (
                <span key={t} className="rounded border border-cyan-300/20 bg-[#0b1220] px-2 py-0.5 font-mono text-[11px] text-cyan-300">{t}</span>
              ))}
            </div>
          </div>
        </button>
        <FavoriteButton item={item} isFavorite={isFavorite} onToggleFavorite={onToggleFavorite} />
        <div className="mt-auto flex items-center justify-between gap-3 px-5 pb-5">
          <div>
            <div className="gamer-price font-display text-lg leading-none font-extrabold">{priceLabel(item)}</div>
            <div className="mt-1 font-mono text-[11px] text-slate-500">
              {item.kind === 'service' ? `prazo: ${item.deadline.toLowerCase()}` : 'projeto já entregue'}
            </div>
          </div>
          <button type="button" onClick={onToggleCart} aria-pressed={inCart}
            className={`btn-shine shrink-0 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan ${inCart ? 'bg-emerald-400/15 text-emerald-300 ring-1 ring-emerald-400/50' : 'bg-gradient-to-r from-neon-cyan to-neon-purple text-night-950 hover:scale-[1.03]'}`}>
            {inCart ? '✓ No carrinho' : '+ Carrinho'}
          </button>
        </div>
      </article>
    )
  }

  return (
    <article
      className={`gamer-card group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#121b2c] transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan-300/40 hover:shadow-[0_24px_54px_rgba(0,0,0,0.55),0_0_36px_rgba(120,229,255,0.16)]${item.featured ? ' gamer-card--featured' : ''}`}
      style={{ '--stagger': `${Math.min(index, 11) * 55}ms` }}
    >
      <button type="button" onClick={onDetails} aria-label={`Ver detalhes de ${item.title}`}
        className="relative block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan">
        <Cover item={item} size="tile" />
        <Badges item={item} />
        <div className="p-4 pb-3 sm:p-5 sm:pb-4">
          <span className="text-[11px] font-semibold tracking-wider text-cyan-300 uppercase">{kindLabel(item.kind)} · {item.category}</span>
          <h3 className="font-display mt-1.5 line-clamp-2 min-h-[2.6em] text-[15px] leading-snug font-bold text-white transition-colors group-hover:text-neon-cyan sm:text-base">{item.title}</h3>
          <p className="mt-1 hidden line-clamp-2 text-[13px] leading-relaxed text-slate-400 sm:block">{item.tagline}</p>
          <div className="mt-2.5 hidden flex-wrap gap-1.5 sm:flex">
            {item.tech.slice(0, 3).map((t) => (
              <span key={t} className="rounded border border-cyan-300/20 bg-[#0b1220] px-2 py-0.5 font-mono text-[11px] text-cyan-300">{t}</span>
            ))}
          </div>
        </div>
      </button>
      <FavoriteButton item={item} isFavorite={isFavorite} onToggleFavorite={onToggleFavorite} compact />
      <div className="mt-auto flex flex-col gap-2.5 px-4 pb-4 sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:pb-5">
        <div className="min-w-0">
          <div className="gamer-price font-display truncate text-base leading-none font-extrabold sm:text-lg">{priceLabel(item)}</div>
          <div className="mt-1 hidden font-mono text-[11px] text-slate-500 sm:block">
            {item.kind === 'service' ? `prazo: ${item.deadline.toLowerCase()}` : 'projeto já entregue'}
          </div>
        </div>
        <button type="button" onClick={onToggleCart} aria-pressed={inCart}
          className={`btn-shine shrink-0 rounded-lg px-3.5 py-2.5 text-[13px] font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan sm:px-4 sm:text-sm ${inCart ? 'bg-emerald-400/15 text-emerald-300 ring-1 ring-emerald-400/50' : 'bg-gradient-to-r from-neon-cyan to-neon-purple text-night-950 hover:scale-[1.03]'}`}>
          {inCart ? '✓ No carrinho' : '+ Carrinho'}
        </button>
      </div>
    </article>
  )
}
