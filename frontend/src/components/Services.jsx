// Serviços — Allan Miranda, Mirandadeveloper.
// REDESIGN 3D NATALINO: fim da duplicação. Antes, os mesmos 21 itens
// com os mesmos preços apareciam DUAS vezes — na Loja (#loja, em
// cards) e aqui (#servicos, em acordeão). Agora a Loja é o ÚNICO
// lugar onde os itens vivem, e esta seção virou a "Central de
// orçamento": 7 atalhos por área (título, subtítulo e preço de
// entrada reais, calculados do catálogo store.js — nada digitado à
// mão), e clicar num atalho filtra a Loja naquela área e rola até
// ela. O resumo do orçamento (nome, itens selecionados, totais e
// WhatsApp) continua aqui, com a MESMA lógica e o MESMO carrinho
// único da Loja (useQuote) — nada foi recriado, só mudou de lugar
// a vitrine. Os 21 itens, preços, prazos e descrições continuam
// todos na Loja, com os mesmos ids.
// FIX TELA PRETA (2026-12-07): o botão "Enviar no WhatsApp" daqui
// chamava buildWhatsAppUrl(), que foi REMOVIDA do QuoteContext no
// endurecimento de segurança do PR #5 (o atalho anônimo furava o
// checkout autenticado). Como o botão só chamava a função com o
// carrinho não vazio, a página carregava normal e QUEBRAVA no primeiro
// "+ Carrinho" — TypeError que derrubava a árvore inteira (sem error
// boundary, a tela ficava totalmente preta). O botão agora abre o
// carrinho, onde o checkout autenticado ("Finalizar pedido no
// WhatsApp") finaliza o pedido com o pedido registrado no Supabase.
// Não recriar atalho anônimo de WhatsApp aqui.
import { useMemo, useState } from 'react'
import { useQuote } from '../store/QuoteContext.jsx'
import { services, SERVICE_CATEGORIES, formatBRL } from '../config/store.js'
import StoreIcon from './StoreIcons.jsx'
import Magnetic from './Magnetic.jsx'
import { site } from '../config/site.js'

// Subtítulos das áreas — os mesmos textos de antes, palavra por palavra.
const SUBTITLES = {
  'Dev Fixo FiveM': 'Manutenção mensal da cidade',
  'FiveM / Lua': 'Scripts, otimização e recursos da cidade',
  Python: 'Automação, bots e scripts de dados',
  'JavaScript / Node.js': 'APIs, backends e automações',
  'Web / React': 'Sites, landing pages e lojas',
  'Discord / Bots': 'Tickets, whitelist e comunidade',
  'Sistemas e Logística': 'Estoque, gestão e consultoria',
}

function goToStore(category) {
  window.dispatchEvent(
    new CustomEvent('md:store-filter', { detail: { group: 'servicos', category } }),
  )
  document.getElementById('loja')?.scrollIntoView({ behavior: 'smooth' })
}

export default function Services() {
  const { cart, totals, clientName, setClientName, setCartOpen } = useQuote()
  const [activeCat, setActiveCat] = useState(null)

  const byCategory = useMemo(() => {
    const map = new Map()
    for (const category of SERVICE_CATEGORIES) {
      const items = services.filter((s) => s.category === category)
      if (items.length === 0) continue
      const minPrice = Math.min(...items.map((s) => s.priceValue))
      const monthly = items.some((s) => s.billing === 'monthly')
      map.set(category, {
        items,
        count: items.length,
        minPrice,
        monthly,
        icon: items.find((s) => s.featured)?.icon || items[0].icon,
        gradient: items.find((s) => s.featured)?.gradient || items[0].gradient,
      })
    }
    return map
  }, [])

  const selectedList = useMemo(
    () => services.filter((s) => cart.includes(s.id)),
    [cart],
  )
  const hasMonthly = totals.hasMonthly

  return (
    <section id="servicos" className="cockpit-module relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 text-center" data-reveal>
          <span className="text-xs font-semibold tracking-[0.3em] text-neon-cyan uppercase">
            Serviços e orçamento
          </span>
          <h2 className="font-display mt-3 text-3xl font-bold text-white sm:text-5xl">
            Escolha o tipo de <span className="text-gradient">programação</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-400">
            Clique em uma área (FiveM, Python, Web…) para ver o que posso criar na Loja.
            Os 21 itens estão todos lá, com preço e prazo — aqui você navega por área e o
            orçamento é o mesmo. Valores de entrada acessíveis, alinhados ao mercado — o total
            final fecha no WhatsApp conforme o escopo.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-5">
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-3" data-reveal-group>
            {SERVICE_CATEGORIES.map((category) => {
              const info = byCategory.get(category)
              if (!info) return null
              const isActive = activeCat === category
              return (
                <button
                  key={category}
                  type="button"
                  data-reveal-child
                  onClick={() => {
                    setActiveCat(category)
                    goToStore(category)
                  }}
                  aria-label={`Ver ${info.count} serviços de ${category} na Loja`}
                  className={`glass neon-border group relative overflow-hidden rounded-2xl p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:glow-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan ${
                    isActive ? 'ring-1 ring-neon-cyan/50 bg-neon-cyan/5' : ''
                  }`}
                >
                  <div className={`flex h-16 items-center justify-center rounded-xl bg-gradient-to-br ${info.gradient} text-white`}>
                    <span className="icon-tile">
                      <StoreIcon name={info.icon} className="h-9 w-9" />
                    </span>
                  </div>
                  <h3 className="font-display mt-4 text-base font-bold text-white transition-colors group-hover:text-neon-cyan">
                    {category}
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">{SUBTITLES[category]}</p>
                  <p className="mt-3 font-mono text-sm font-semibold text-neon-cyan">
                    {info.count} {info.count === 1 ? 'serviço' : 'serviços'} · a partir de {formatBRL(info.minPrice)}
                    {info.monthly ? '/mês' : ''}
                  </p>
                  <span className="mt-3 block text-xs font-semibold text-neon-cyan opacity-0 transition-opacity group-hover:opacity-100">
                    Ver na Loja ↗
                  </span>
                </button>
              )
            })}
          </div>

          <aside className="lg:col-span-2" data-reveal-right>
            <div className="glass neon-border sticky top-24 rounded-2xl p-6">
              <h3 className="font-display text-lg font-bold text-white">Seu orçamento</h3>
              <p className="mt-1 text-xs text-slate-500">
                Valores de entrada · negociamos o escopo no WhatsApp
              </p>

              <div className="mt-5">
                <label htmlFor="client-name" className="mb-1.5 block text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  Seu nome (opcional)
                </label>
                <input
                  id="client-name"
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Como posso te chamar?"
                  className="w-full rounded-lg border border-neon-cyan/20 bg-night-800/60 px-4 py-2.5 text-sm text-slate-200 placeholder-slate-500 outline-none transition-all focus:border-neon-cyan/70 focus:shadow-[0_0_18px_rgba(0,212,255,0.2)]"
                />
              </div>

              <ul className="mt-5 max-h-56 space-y-2 overflow-y-auto pr-1">
                {selectedList.length === 0 && (
                  <li className="rounded-lg border border-dashed border-night-700 px-3 py-6 text-center text-sm text-slate-500">
                    Abra a Loja e marque o que precisa.
                  </li>
                )}
                {selectedList.map((s) => (
                  <li
                    key={s.id}
                    className="flex items-start justify-between gap-3 rounded-lg bg-night-800/50 px-3 py-2.5 text-sm"
                  >
                    <span className="text-slate-200">
                      <span className="block text-[10px] uppercase tracking-wider text-slate-500">{s.category}</span>
                      {s.title}
                    </span>
                    <span className="shrink-0 font-mono text-neon-cyan">
                      {formatBRL(s.priceValue)}
                      {s.billing === 'monthly' ? '/mês' : ''}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 border-t border-night-700 pt-4">
                {totals.oneOff > 0 && (
                  <div className="flex items-end justify-between">
                    <span className="text-sm text-slate-400">Valor único (a partir de)</span>
                    <span className="font-display text-2xl font-extrabold text-gradient">
                      {formatBRL(totals.oneOff)}
                    </span>
                  </div>
                )}
                {totals.monthly > 0 && (
                  <div className="mt-2 flex items-end justify-between">
                    <span className="text-sm text-slate-400">Mensalidade (a partir de)</span>
                    <span className="font-display text-xl font-extrabold text-gradient">
                      {formatBRL(totals.monthly)}/mês
                    </span>
                  </div>
                )}
                {hasMonthly && (
                  <p className="mt-1 text-right text-[11px] text-slate-500">Os itens mensais são cobrados todo mês, além do valor único.</p>
                )}
              </div>

              <Magnetic>
                <button
                  type="button"
                  disabled={selectedList.length === 0}
                  onClick={() => setCartOpen(true)}
                  className={`mt-5 flex w-full items-center justify-center gap-2 rounded-lg px-6 py-3.5 font-semibold transition-all duration-200 ${
                    selectedList.length
                      ? 'bg-gradient-to-r from-emerald-400 to-neon-cyan text-night-950 hover:scale-[1.02] focus-visible:ring-2 focus-visible:ring-neon-cyan'
                      : 'cursor-not-allowed bg-night-700 text-slate-500'
                  }`}
                >
                  {selectedList.length ? 'Finalizar pedido no WhatsApp' : 'Selecione um item para finalizar'}
                </button>
              </Magnetic>

              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="mt-3 w-full rounded-lg border border-neon-cyan/40 px-6 py-3 text-sm font-semibold text-neon-cyan transition-colors hover:bg-neon-cyan/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan"
              >
                Ver lista de orçamento (Loja + Serviços)
              </button>

              <p className="mt-3 text-center text-[11px] text-slate-500">
                Pode negociar · WhatsApp {site.phone}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
