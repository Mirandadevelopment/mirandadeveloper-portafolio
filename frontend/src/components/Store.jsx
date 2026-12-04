// Loja — Allan Miranda, Mirandadeveloper.
// Vitrine estilo "big tech": busca, filtros por tipo/categoria, ordenação
// (destaques, menor preço, maior preço, nome), favoritos, contador de
// resultados e cards estilo produto. Todos os preços são os reais do site
// (store.js); projetos não têm preço — têm link para o GitHub.
import { useEffect, useMemo, useState } from 'react'
import { catalog, services, projects, STORE_AUTHOR, SERVICE_CATEGORIES } from '../config/store.js'
import { useQuote } from '../store/QuoteContext.jsx'
import StoreCard from './StoreCard.jsx'
import StoreDetail from './StoreDetail.jsx'

const GROUPS = [
  { id: 'todos', label: 'Tudo' },
  { id: 'servicos', label: 'Serviços · o que eu posso fazer' },
  { id: 'projetos', label: 'Projetos · o que eu já fiz' },
]

export default function Store() {
  const { cart, favorites, toggleCart, toggleFavorite, sendQuote, totals } = useQuote()
  const [query, setQuery] = useState('')
  const [group, setGroup] = useState('todos')
  const [category, setCategory] = useState('Todas')
  const [sort, setSort] = useState('destaques')
  const [detail, setDetail] = useState(null)
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false)

  // Atalho de Serviços (#servicos): uma categoria clicada lá filtra a
  // Loja aqui, sem duplicar os 21 itens em duas telas.
  useEffect(() => {
    const onFilter = (e) => {
      const detail = e.detail || {}
      if (detail.group) setGroup(detail.group)
      if (detail.category) setCategory(detail.category)
      setShowFavoritesOnly(false)
    }
    window.addEventListener('md:store-filter', onFilter)
    return () => window.removeEventListener('md:store-filter', onFilter)
  }, [])

  const categories = useMemo(() => {
    if (group === 'servicos') return ['Todas', ...SERVICE_CATEGORIES]
    if (group === 'projetos') return ['Todas', ...new Set(projects.map((i) => i.category))]
    return ['Todas', ...new Set(catalog.map((i) => i.category))]
  }, [group])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = catalog.filter((item) => {
      if (group === 'servicos' && item.kind !== 'service') return false
      if (group === 'projetos' && item.kind !== 'project') return false
      if (category !== 'Todas' && item.category !== category) return false
      if (showFavoritesOnly && !favorites.includes(item.id)) return false
      if (!q) return true
      const haystack = [item.title, item.tagline, item.description, item.category, ...item.tech]
        .join(' ').toLowerCase()
      return q.split(/\s+/).every((word) => haystack.includes(word))
    })
    const byPrice = (a, b) => (a.priceValue ?? Infinity) - (b.priceValue ?? Infinity)
    if (sort === 'menor-preco') return [...list].sort(byPrice)
    if (sort === 'maior-preco') return [...list].sort((a, b) => byPrice(b, a))
    if (sort === 'az') return [...list].sort((a, b) => a.title.localeCompare(b.title, 'pt-BR'))
    if (sort === 'categoria') return [...list].sort((a, b) => a.category.localeCompare(b.category, 'pt-BR'))
    return [...list].sort((a, b) => Number(b.featured || false) - Number(a.featured || false))
  }, [query, group, category, sort, favorites, showFavoritesOnly])

  const clearFilters = () => {
    setQuery(''); setGroup('todos'); setCategory('Todas'); setSort('destaques'); setShowFavoritesOnly(false)
  }

  return (
    <section id="loja" className="cockpit-module relative scroll-mt-24 py-24" aria-labelledby="loja-title">
      <div className="mx-auto max-w-6xl px-6">
        <div data-reveal className="mb-10 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon-cyan">Loja</p>
          <h2 id="loja-title" className="font-display mt-3 text-3xl font-black text-white md:text-5xl">
            A loja do <span className="text-gradient">{STORE_AUTHOR}</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 md:text-base">
            Navegue como em uma loja de tecnologia: explore os serviços que o Allan pode fazer
            por você e os projetos que ele já entregou — com preço, prazo e o que está incluído.
            Monte sua lista e peça um orçamento sem compromisso.
          </p>
          <p className="mt-3 font-mono text-xs text-slate-500">
            por Allan Miranda · {STORE_AUTHOR} — {services.length} serviços com preço · {projects.length} projetos feitos
          </p>
          {/* NATALINO — remover em janeiro: selo de fim de ano da loja. */}
          <p className="xmas-seal" role="note">
            ✦ Feliz Natal · Boas Festas — que {new Date().getFullYear() + 1} venha com muitos projetos ✦
          </p>
          {/* Faixa de confiança — tudo tirado do FAQ / do site, nada inventado */}
          <ul className="mx-auto mt-6 flex max-w-3xl flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-400">
            <li>✓ Pagamento: 50% no início e 50% na entrega, ou por marcos</li>
            <li>✓ PIX, transferência ou cartão</li>
            <li>✓ Atendimento no Brasil, EUA e Canadá</li>
            <li>✓ Entrega com suporte pós-entrega</li>
          </ul>
        </div>

        <div data-reveal className="glass neon-border rounded-2xl p-5 sm:p-6">
          <p className="store-term" aria-hidden="true">
            <span className="store-term-prompt">mirandadeveloper@loja:~$</span> ./listar --servicos {services.length} --projetos {projects.length}
          </p>
          {/* NATALINO — remover em janeiro. */}
          <p className="store-term xmas-term" aria-hidden="true">
            <span className="store-term-prompt">mirandadeveloper@loja:~$</span> ./natal --boas-festas --ate-31-dez
          </p>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <label className="relative flex-1">
              <span className="sr-only">Buscar na loja</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-slate-500" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.3-4.3" />
              </svg>
              <input
                type="search" value={query} onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar: FiveM, Discord, automação, dashboard, API..."
                aria-label="Buscar na loja"
                className="w-full rounded-lg border border-neon-cyan/20 bg-night-800/60 py-3 pr-10 pl-11 text-sm text-slate-200 placeholder-slate-500 outline-none transition-all focus:border-neon-cyan/70 focus:shadow-[0_0_18px_rgba(120,229,255,0.2)]"
              />
              {query && (
                <button type="button" onClick={() => setQuery('')} aria-label="Limpar busca"
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full px-2 py-1 text-slate-400 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan">✕</button>
              )}
            </label>
            <label className="flex items-center gap-2 text-sm text-slate-300">
              Ordenar
              <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Ordenar itens da loja"
                className="rounded-lg border border-neon-cyan/20 bg-night-800 px-3 py-2.5 text-sm text-slate-200 outline-none focus:border-neon-cyan/70">
                <option value="destaques">Destaques primeiro</option>
                <option value="menor-preco">Menor preço</option>
                <option value="maior-preco">Maior preço</option>
                <option value="az">Nome (A–Z)</option>
                <option value="categoria">Categoria</option>
              </select>
            </label>
            <button type="button" onClick={() => setShowFavoritesOnly((v) => !v)} aria-pressed={showFavoritesOnly}
              className={`rounded-lg border px-4 py-2.5 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan ${showFavoritesOnly ? 'border-neon-purple/60 bg-neon-purple/20 text-neon-purple' : 'border-night-700 text-slate-300 hover:border-neon-purple/50 hover:text-neon-purple'}`}>
              ♥ Favoritos ({favorites.length})
            </button>
          </div>

          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filtrar por tipo">
            {GROUPS.map((g) => (
              <button key={g.id} type="button" onClick={() => { setGroup(g.id); setCategory('Todas') }} aria-pressed={group === g.id}
                className={`rounded-full px-4 py-2 text-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan ${group === g.id ? 'bg-neon-cyan font-semibold text-night-950' : 'bg-night-800 text-slate-300 hover:bg-night-700'}`}>
                {g.label}
              </button>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoria">
            {categories.map((c) => (
              <button key={c} type="button" onClick={() => setCategory(c)} aria-pressed={category === c}
                className={`rounded-full border px-3 py-1.5 text-xs transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan ${category === c ? 'border-neon-purple/60 bg-neon-purple/20 font-semibold text-neon-purple' : 'border-night-700 text-slate-400 hover:border-neon-purple/40 hover:text-slate-200'}`}>
                {c}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-6 text-sm text-slate-400" aria-live="polite">
          {filtered.length === 0
            ? 'Nenhum item encontrado com esses filtros.'
            : `${filtered.length} ${filtered.length === 1 ? 'item encontrado' : 'itens encontrados'} · ${cart.length} no seu orçamento`}
        </p>

        {filtered.length === 0 ? (
          <div className="glass neon-border mt-4 rounded-2xl p-10 text-center">
            <p className="font-display text-lg font-bold text-white">Nada por aqui... ainda.</p>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-400">Tente outra palavra ou limpe os filtros — ou fale direto com o Allan: ele também aceita projetos fora do catálogo.</p>
            <button type="button" onClick={clearFilters}
              className="btn-shine mt-6 rounded-lg bg-gradient-to-r from-neon-cyan to-neon-purple px-6 py-3 text-sm font-semibold text-night-950 transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan">
              Limpar filtros
            </button>
          </div>
        ) : (
          <div className="mt-4 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((item, index) => (
              <StoreCard key={item.id} item={item} index={index} inCart={cart.includes(item.id)} isFavorite={favorites.includes(item.id)}
                onDetails={() => setDetail(item)} onToggleCart={() => toggleCart(item.id)} onToggleFavorite={() => toggleFavorite(item.id)} />
            ))}
          </div>
        )}

        {detail && (
          <StoreDetail item={detail} inCart={cart.includes(detail.id)} isFavorite={favorites.includes(detail.id)}
            onClose={() => setDetail(null)} onToggleCart={() => toggleCart(detail.id)}
            onToggleFavorite={() => toggleFavorite(detail.id)} onRequestQuote={sendQuote} />
        )}
      </div>
    </section>
  )
}
