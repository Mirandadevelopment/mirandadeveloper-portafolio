// Navbar — Allan Miranda, Mirandadeveloper.
// REDESIGN 3D NATALINO: navegação do cockpit, enxuta e na ordem nova
// do site (Início → Sobre → Loja → Projetos → Serviços → Trajetória
// → Contato). O menu mobile traz também Habilidades, Processo, FAQ e
// Feedback. Inclui o interruptor PRO MODE (estilo Bilal): intensifica
// animações, brilhos e partículas — só visual, nada de conteúdo muda.
// LOJA GAMER + LOGIN (2026-12-07): botão "Entrar" (abre o AuthModal)
// e, logado, o menu do cliente com nome/e-mail e "Sair".
import { useEffect, useState } from 'react'
import { site } from '../config/site.js'
import { useAuth } from '../store/AuthContext.jsx'
import { texts, useLanguage } from '../i18n.jsx'

const links = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Loja', href: '#loja' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Trajetória', href: '#trajetoria' },
  { label: 'Contato', href: '#contato' },
]

const mobileLinks = [
  ...links,
  { label: 'Habilidades', href: '#habilidades' },
  { label: 'Processo', href: '#processo' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Feedback', href: '#feedback' },
]

const desktopLinks = links.filter((l) => l.href !== '#contato')

export default function Navbar({ proMode = false, onToggleProMode }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#inicio')
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const { isLoggedIn, name, email, validating, openAuth, logout } = useAuth()
  const { lang, setLang } = useLanguage()
  const tx = texts[lang]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = mobileLinks
      .map((l) => document.querySelector(l.href))
      .filter(Boolean)

    const onScroll = () => {
      const probe = window.scrollY + window.innerHeight / 3
      let current = '#inicio'
      for (const section of sections) {
        if (section.offsetTop <= probe) current = `#${section.id}`
      }
      if (current !== active) setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [active])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        setUserMenuOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const firstName = String(name || '').split(' ')[0] || tx.client
  const initial = (firstName[0] || 'C').toUpperCase()

  return (
    <header
      className={`site-header xmas-nav fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass shadow-lg shadow-black/40' : 'bg-transparent'
      }`}
    >
      <nav className="site-navigation mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#inicio" className="site-brand flex items-center gap-2 font-display text-sm font-bold tracking-wide text-white sm:text-base" aria-label={`${site.name} — ${tx.home}`}>
          <span className="reactor-core scale-75" aria-hidden="true" />
          miranda<span className="text-gradient">developer</span>
        </a>

        <ul className="site-nav-links hidden items-center gap-4 xl:flex">
          {desktopLinks.map((l) => {
            const isActive = active === l.href
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-current={isActive ? 'true' : undefined}
                  className={`group relative text-sm font-medium transition-colors ${
                    isActive ? 'text-neon-cyan' : 'text-slate-300 hover:text-neon-cyan'
                  }`}
                >
                  {tx.nav[l.href] || l.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-px bg-gradient-to-r from-neon-cyan to-neon-purple transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-3">
          <div className="flex items-center rounded-full border border-neon-cyan/30 bg-night-800/60 p-0.5 font-mono text-[11px] font-bold" role="group" aria-label={tx.language}>
            {['pt', 'en'].map((code) => (
              <button key={code} type="button" onClick={() => setLang(code)} aria-pressed={lang === code}
                className={`rounded-full px-2.5 py-1 uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan ${lang === code ? 'bg-gradient-to-r from-neon-cyan to-neon-purple text-night-950' : 'text-slate-300 hover:text-neon-cyan'}`}>
                {code}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onToggleProMode}
            aria-pressed={proMode}
            title={proMode ? 'Desligar PRO MODE' : 'Ligar PRO MODE'}
            className={`pro-mode-toggle hidden items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[11px] font-bold tracking-widest transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan sm:inline-flex ${
              proMode
                ? 'border-xmas-gold/70 bg-xmas-gold/15 text-xmas-gold shadow-[0_0_18px_rgba(255,209,102,0.35)]'
                : 'border-neon-cyan/30 bg-night-800/60 text-slate-300 hover:border-neon-cyan/60 hover:text-neon-cyan'
            }`}
          >
            <span className={`pro-mode-dot ${proMode ? 'pro-mode-dot--on' : ''}`} aria-hidden="true" />
            PRO MODE
          </button>

          {/* Conta do cliente (loja gamer): Entrar ou menu do usuário */}
          {validating ? (
            <span className="hidden h-9 items-center rounded-full border border-night-700 px-3 text-xs text-slate-500 sm:inline-flex">{tx.loading}</span>
          ) : isLoggedIn ? (
            <div className="relative">
              <button type="button" onClick={() => setUserMenuOpen((v) => !v)} aria-expanded={userMenuOpen} aria-label={`${tx.accountOf} ${firstName}`}
                className="flex items-center gap-2 rounded-full border border-neon-cyan/40 bg-night-800/70 py-1.5 pr-3 pl-1.5 text-sm font-semibold text-white transition-colors hover:border-neon-cyan/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple font-display text-xs font-bold text-night-950" aria-hidden="true">{initial}</span>
                <span className="hidden max-w-24 truncate sm:inline">{firstName}</span>
                <span className="text-xs text-slate-400" aria-hidden="true">▾</span>
              </button>
              {userMenuOpen && (
                <>
                  <button type="button" aria-label={tx.closeAccount} onClick={() => setUserMenuOpen(false)}
                    className="fixed inset-0 z-10 cursor-default" tabIndex={-1} />
                  <div className="glass absolute right-0 z-20 mt-2 w-60 rounded-xl p-4 shadow-2xl shadow-black/60">
                    <p className="truncate text-sm font-bold text-white">{name}</p>
                    <p className="mt-0.5 truncate text-xs text-slate-400">{email}</p>
                    <a href="#loja" onClick={() => setUserMenuOpen(false)}
                      className="mt-3 block rounded-lg bg-gradient-to-r from-neon-cyan to-neon-purple px-4 py-2.5 text-center text-sm font-semibold text-night-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan">
                      {tx.myStore}
                    </a>
                    <button type="button" onClick={() => { setUserMenuOpen(false); logout() }}
                      className="mt-2 w-full rounded-lg border border-night-700 px-4 py-2.5 text-sm font-semibold text-slate-300 transition-colors hover:border-red-400/50 hover:text-red-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan">
                      {tx.signOut}
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <button type="button" onClick={() => openAuth('login')}
              className="hidden rounded-lg border border-neon-cyan/40 px-4 py-2 text-sm font-semibold text-neon-cyan transition-colors hover:bg-neon-cyan/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan sm:inline-flex">
              {tx.signIn}
            </button>
          )}

          <a
            href="#loja"
            className="btn-shine hidden rounded-lg bg-gradient-to-r from-neon-cyan to-neon-purple px-5 py-2.5 text-sm font-semibold text-night-950 transition-transform duration-200 hover:scale-105 focus-visible:ring-2 focus-visible:ring-neon-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-night-950 lg:inline-flex"
          >
            {tx.startMission}
          </a>

          <button
            onClick={() => setOpen(!open)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
            aria-label={open ? tx.closeMenu : tx.openMenu}
            aria-expanded={open}
            aria-controls="menu-mobile"
          >
            <span className={`h-0.5 w-6 bg-neon-cyan transition-all ${open ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`h-0.5 w-6 bg-neon-cyan transition-all ${open ? 'opacity-0' : ''}`} />
            <span className={`h-0.5 w-6 bg-neon-cyan transition-all ${open ? '-translate-y-2 -rotate-45' : ''}`} />
          </button>
        </div>
      </nav>

      {open && (
        <div id="menu-mobile" className="glass border-t border-neon-cyan/10 px-6 py-4 lg:hidden">
          <ul className="flex flex-col gap-4">
            {mobileLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={active === l.href ? 'true' : undefined}
                  className={`block text-sm font-medium transition-colors hover:text-neon-cyan ${
                    active === l.href ? 'text-neon-cyan' : 'text-slate-200'
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          {/* Conta do cliente no menu mobile */}
          {isLoggedIn ? (
            <div className="mt-5 rounded-lg border border-night-700 bg-night-800/60 p-4">
              <p className="truncate text-sm font-bold text-white">{name}</p>
              <p className="mt-0.5 truncate text-xs text-slate-400">{email}</p>
              <button type="button" onClick={() => { setOpen(false); logout() }}
                className="mt-3 w-full rounded-lg border border-night-700 px-4 py-2.5 text-sm font-semibold text-slate-300 transition-colors hover:border-red-400/50 hover:text-red-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan">
                {tx.signOut}
              </button>
            </div>
          ) : (
            <button type="button" onClick={() => { setOpen(false); openAuth('login') }}
              className="mt-5 w-full rounded-lg border border-neon-cyan/40 px-4 py-3 text-sm font-semibold text-neon-cyan transition-colors hover:bg-neon-cyan/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan">
              {tx.signInStore}
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              onToggleProMode?.()
              setOpen(false)
            }}
            aria-pressed={proMode}
            className={`mt-5 flex w-full items-center justify-center gap-2 rounded-lg border px-4 py-3 font-mono text-xs font-bold tracking-widest ${
              proMode ? 'border-xmas-gold/70 bg-xmas-gold/15 text-xmas-gold' : 'border-neon-cyan/30 text-slate-200'
            }`}
          >
            {proMode ? '● PRO MODE LIGADO' : '○ LIGAR PRO MODE'}
          </button>
        </div>
      )}
    </header>
  )
}
