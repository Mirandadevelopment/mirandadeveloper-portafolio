// CockpitNav — Allan Miranda, Mirandadeveloper.
// Navegação por nós/planetas no estilo do portfólio do Bilal Gurkan
// Sanli: cada módulo do site é um nó numa órbita; o nó da seção atual
// fica aceso, o clique rola até a seção e o nó pulsa. É a segunda
// navegação do site (a Navbar fixa continua existindo) — ela é o
// "mapa" do cockpit, logo abaixo do hero.
import { useEffect, useState } from 'react'
import IconTile from './IconTile.jsx'

const NODES = [
  { id: 'inicio', label: 'Início', short: 'INÍCIO', icon: '◉', orbit: 'Órbita 01' },
  { id: 'sobre', label: 'Sobre', short: 'SOBRE', icon: '▣', orbit: 'Dossiê' },
  { id: 'habilidades', label: 'Habilidades', short: 'SKILLS', icon: '▤', orbit: 'Matriz' },
  { id: 'loja', label: 'Loja', short: 'LOJA', icon: '◈', orbit: 'Catálogo' },
  { id: 'projetos', label: 'Projetos', short: 'PROJETOS', icon: '⬡', orbit: 'Hangar' },
  { id: 'servicos', label: 'Serviços', short: 'SERVIÇOS', icon: '⚙', orbit: 'Orçamento' },
  { id: 'processo', label: 'Processo', short: 'PROCESSO', icon: '➜', orbit: 'Rota' },
  { id: 'faq', label: 'FAQ', short: 'FAQ', icon: '?', orbit: 'Dúvidas' },
  { id: 'trajetoria', label: 'Trajetória', short: 'TRAJETÓRIA', icon: '✦', orbit: 'Linha do tempo' },
  { id: 'depoimentos', label: 'Depoimentos', short: 'DEP.', icon: '❝', orbit: 'Prova social' },
  { id: 'feedback', label: 'Feedback', short: 'FEEDBACK', icon: '✎', orbit: 'Comunidade' },
  { id: 'contato', label: 'Contato', short: 'CONTATO', icon: '↗', orbit: 'Comunicação' },
]

export default function CockpitNav() {
  const [active, setActive] = useState('inicio')

  useEffect(() => {
    const sections = NODES.map((n) => document.getElementById(n.id)).filter(Boolean)
    if (sections.length === 0) return undefined
    const onScroll = () => {
      const probe = window.scrollY + window.innerHeight / 3
      let current = 'inicio'
      for (const section of sections) {
        if (section.offsetTop <= probe) current = section.id
      }
      setActive((prev) => (prev === current ? prev : current))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className="cockpit-nav" aria-label="Mapa do cockpit — módulos do portfólio">
      <div className="mx-auto max-w-6xl px-6">
        <p className="cockpit-nav-label">
          <span aria-hidden="true">◆</span> MAPA DA NAVE — CLIQUE NUM NÓ PARA VIAJAR
        </p>
        <ul className="cockpit-orbit">
          {NODES.map((node) => {
            const isActive = active === node.id
            return (
              <li key={node.id} className="cockpit-node-item">
                <IconTile
                  href={`#${node.id}`}
                  label={`Ir para ${node.label}`}
                  active={isActive}
                  size="node"
                  className="cockpit-node-btn"
                >
                  <span className="cockpit-node-icon" aria-hidden="true">
                    {node.icon}
                  </span>
                  <span className="cockpit-node-text">{node.short}</span>
                  <span className="cockpit-node-orbit">{node.orbit}</span>
                </IconTile>
                {isActive && <span className="cockpit-node-you" aria-hidden="true">VOCÊ ESTÁ AQUI</span>}
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  )
}
