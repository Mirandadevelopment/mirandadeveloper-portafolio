// "Sobre mim" dentro da Loja — Allan Miranda, Mirandadeveloper.
// Aba da loja que mostra quem é o Allan, sem bagunçar a página:
// NADA aqui é inventado — bio, pilares, trajetória e habilidades são
// copiados palavra por palavra de About.jsx, Timeline.jsx e Skills.jsx,
// só que em formato compacto. As seções completas continuam existindo
// na página (#sobre, #trajetoria, #habilidades) e esta aba aponta para
// elas com links — não duplica seção nenhuma.
import { site } from '../config/site.js'

// Bio — texto exato de About.jsx.
const BIO = [
  <>
    Sou <strong className="text-white">{site.name}</strong> — desenvolvedor{' '}
    <strong className="text-neon-cyan">Full Stack</strong>, analista de sistemas de operação e
    especialista em <strong className="text-neon-purple">FiveM (Lua/JS)</strong> e automação.
  </>,
  <>
    Juntei uma sólida trajetória em controle de materiais, compras e gestão de estoque (Petrobras via
    EPS e Sodexo) ao desenvolvimento de software. Uso Node.js, Python, C++ e SQL para resolver
    desafios reais de inventário, logística e sistemas em tempo real.
  </>,
  <>
    Atualmente sou graduando em ADS pela Unicesumar e estou disponível para projetos presenciais e remotos.
    Baixe meu currículo completo ou monte um orçamento na seção de serviços.
  </>,
]

// Pilares — títulos e textos exatos de About.jsx.
const PILLARS = [
  {
    href: '#trajetoria',
    title: 'Operações e logística',
    text: 'Experiência real em controle de materiais, almoxarifado e logística para Petrobras e Sodexo — disciplina de inventário aplicada a sistemas.',
  },
  {
    href: '#trajetoria',
    title: 'Formação em ADS',
    text: 'Graduando em Análise e Desenvolvimento de Sistemas (Unicesumar). Teoria de software aplicada diariamente em projetos reais.',
  },
  {
    href: '#loja',
    title: 'Full Stack e automação',
    text: 'Scripts em Lua (QBcore/Creative), bots Node.js/Python, APIs, SQL e sistemas de gestão com foco em performance e clareza.',
  },
]

// Trajetória — marcos exatos de Timeline.jsx.
const MILESTONES = [
  {
    tag: 'Sodexo · 2016–2021',
    title: 'Facilities & Manutenção',
    text: 'Contratos corporativos de infraestrutura e manutenção predial. Controle de materiais de uso diário e apoio a equipes de engenharia.',
  },
  {
    tag: 'EPS / Petrobras · 2021–2025',
    title: 'Controle de Materiais & Logística',
    text: 'Gestão integral de almoxarifado (marcenaria), compras técnicas e fabricação de embalagens sob medida para plataformas Petrobras.',
  },
  {
    tag: 'Freelancer · 2024–Atual',
    title: 'Full Stack & FiveM',
    text: 'Scripts complexos em Lua (QBcore/Creative), bots Node.js/Python, modelagem SQL e sistemas de economia/inventário para servidores.',
  },
  {
    tag: 'Unicesumar · 2026–2028',
    title: 'ADS — Análise e Desenvolvimento de Sistemas',
    text: 'Graduação em andamento (EAD · Polo Piabetá). Unindo teoria de software com prática em automação, APIs e sistemas de gestão.',
  },
]

// Habilidades — grupos e itens exatos de Skills.jsx (só os nomes,
// em formato compacto; os níveis e as barras ficam na matriz completa).
const SKILL_GROUPS = [
  {
    title: 'Linguagens e core',
    items: ['JavaScript / Node.js', 'Lua (FiveM)', 'Python', 'TypeScript', 'C++ / C#', 'SQL / MySQL', 'HTML5 / CSS3'],
  },
  {
    title: 'FiveM e frameworks',
    items: ['QBcore / Creative', 'Otimização (ms/tick)', 'Sistemas de inventário', 'Economia e jobs', 'Whitelist e anti-cheat', 'Integração web-game'],
  },
  {
    title: 'Automação e dados',
    items: ['discord.js / Bots', 'APIs REST', 'Supabase / Backend', 'Power BI / Excel IA', 'Automação de fluxos'],
  },
  {
    title: 'Operações e infra',
    items: ['Controle de estoque', 'Logística e compras', 'Git / GitHub', 'Servidores / SQL Server', 'AWS (fundamentos)'],
  },
]

export default function StoreAbout() {
  return (
    <div data-reveal className="mt-8">
      <div className="glass neon-border rounded-2xl p-6 sm:p-8">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon-cyan">Sobre mim · Dossiê do piloto</p>
        <h3 className="font-display mt-3 text-2xl font-black text-white md:text-3xl">
          Código com <span className="text-gradient">experiência real</span>
        </h3>

        <div className="mt-6 grid items-start gap-8 lg:grid-cols-2">
          {/* Cartão de terminal — mesmos dados de About.jsx */}
          <div className="neon-border glass float-slow rounded-2xl p-6">
            <div className="font-display text-4xl font-extrabold text-gradient">AM</div>
            <div className="mt-2 font-mono text-sm text-neon-cyan">
              &gt; init allan.miranda --fullstack --logistics --focus
            </div>
            <div className="mt-4 font-mono text-xs text-slate-400">
              &gt; role: <span className="text-neon-purple">Analista · Full Stack · FiveM</span>
            </div>
            <div className="mt-1 font-mono text-xs text-slate-400">
              &gt; status: <span className="text-emerald-400">open_for_projects</span>
            </div>
            <div className="mt-1 font-mono text-xs text-slate-400">
              &gt; location: <span className="text-slate-300">mage_rj.brasil</span>
            </div>
            <div className="mt-1 font-mono text-xs text-slate-400">
              &gt; remote: <span className="text-slate-300">[brasil, eua, canada]</span>
            </div>
            <div className="mt-1 font-mono text-xs text-slate-400">
              &gt; ops: <span className="text-slate-300">petrobras · sodexo · freela</span>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={site.cvUrl}
                download
                className="inline-flex items-center gap-2 rounded-lg border border-neon-cyan/40 bg-neon-cyan/10 px-4 py-2 text-sm font-semibold text-neon-cyan transition-all hover:bg-neon-cyan/20"
              >
                Baixar CV (PDF)
              </a>
              <a
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-emerald-400/40 bg-emerald-400/10 px-4 py-2 text-sm font-semibold text-emerald-400 transition-all hover:bg-emerald-400/20"
              >
                Falar no WhatsApp
              </a>
            </div>
          </div>

          {/* Bio — texto exato de About.jsx */}
          <div>
            {BIO.map((paragraph, i) => (
              <p key={i} className={i === 0 ? 'text-lg leading-relaxed text-slate-300' : 'mt-4 leading-relaxed text-slate-400'}>
                {paragraph}
              </p>
            ))}
            <a href="#sobre" className="mt-4 inline-block text-sm font-semibold text-neon-cyan hover:underline">
              Ver o dossiê completo ↗
            </a>
          </div>
        </div>

        {/* Pilares — títulos e textos exatos de About.jsx */}
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {PILLARS.map((p) => (
            <a
              key={p.title}
              href={p.href}
              className="glass neon-border group block rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan"
            >
              <h4 className="font-display text-base font-bold text-white transition-colors group-hover:text-neon-cyan">{p.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{p.text}</p>
              <span className="mt-3 block text-xs font-semibold text-neon-cyan">Ver na prática ↗</span>
            </a>
          ))}
        </div>

        {/* Trajetória compacta — marcos exatos de Timeline.jsx */}
        <div className="mt-10">
          <div className="flex items-baseline justify-between gap-4">
            <h4 className="font-display text-lg font-black tracking-wide text-white uppercase">Trajetória</h4>
            <a href="#trajetoria" className="text-sm font-semibold text-neon-cyan hover:underline">Ver trajetória completa ↗</a>
          </div>
          <p className="mt-1 text-sm text-slate-400">Da logística de grandes empresas ao desenvolvimento de sistemas e servidores.</p>
          <ol className="mt-5 space-y-3">
            {MILESTONES.map((m, i) => (
              <li key={m.title} className="glass neon-border rounded-2xl p-5">
                <span className="font-mono text-xs text-slate-500">
                  {String(i + 1).padStart(2, '0')} / {m.tag}
                </span>
                <h5 className="font-display mt-1 text-base font-bold text-white">{m.title}</h5>
                <p className="mt-1 text-sm leading-relaxed text-slate-400">{m.text}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Habilidades compactas — grupos e itens exatos de Skills.jsx */}
        <div className="mt-10">
          <div className="flex items-baseline justify-between gap-4">
            <h4 className="font-display text-lg font-black tracking-wide text-white uppercase">Habilidades</h4>
            <a href="#habilidades" className="text-sm font-semibold text-neon-cyan hover:underline">Ver matriz completa ↗</a>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {SKILL_GROUPS.map((g) => (
              <div key={g.title} className="glass neon-border rounded-2xl p-5">
                <h5 className="font-display text-sm font-bold text-white">{g.title}</h5>
                <div className="mt-3 flex flex-wrap gap-2">
                  {g.items.map((item) => (
                    <span key={item} className="rounded border border-neon-cyan/20 bg-night-800 px-2 py-0.5 font-mono text-xs text-neon-cyan">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
