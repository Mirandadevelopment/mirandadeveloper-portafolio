// App — Allan Miranda, Mirandadeveloper.
// REDESIGN 3D NATALINO (2026-12-04): reestruturação completa, não
// camada por cima. Ordem única e sem duplicação:
// Hero (cockpit) → Mapa de nós → Sobre (dossiê) → Habilidades →
// Loja (catálogo único, 21 serviços + 6 projetos) → Projetos
// (hangar, com likes/stats do Supabase) → Serviços (atalho para a
// Loja, sem listar os 21 itens de novo) → Processo → FAQ → Sistema
// → Trajetória → Depoimentos → Feedback → Contato.
// Removidos da ordem: Marquee (as techs já estão em Habilidades e
// na Loja) e os CodeDivider "módulo:" (substituídos pela barra de
// módulo do cockpit, em CSS). Nenhum conteúdo real foi apagado:
// Feedback, LikeDislike, stats do Supabase, favoritos da Loja e o
// carrinho único continuam com a mesma lógica e os mesmos dados.
// LOJA GAMER + LOGIN (2026-12-07): AuthProvider envolve o QuoteProvider
// (o carrinho por usuário precisa saber quem está logado) e o AuthModal
// é montado aqui, fora do fluxo das seções.
import { useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from './hooks/useInView.js'

import CustomCursor from './components/CustomCursor.jsx'
import ParticleBackground from './components/ParticleBackground.jsx'
import CodeRain from './components/CodeRain.jsx'
// NATALINO — remover em janeiro: neve + poeira dourada (Snowfall.jsx).
import Snowfall from './components/Snowfall.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'
import BackToTop from './components/BackToTop.jsx'
import FloatingWhatsApp from './components/FloatingWhatsApp.jsx'
import ClickBurst from './components/ClickBurst.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import CockpitNav from './components/CockpitNav.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Portfolio from './components/Portfolio.jsx'
import Services from './components/Services.jsx'
import Process from './components/Process.jsx'
import FAQ from './components/FAQ.jsx'
import SystemSection from './components/SystemSection.jsx'
import Timeline from './components/Timeline.jsx'
import Testimonials from './components/Testimonials.jsx'
import Feedback from './components/Feedback.jsx'
import Contact from './components/Contact.jsx'
import { AuthProvider } from './store/AuthContext.jsx'
import { QuoteProvider } from './store/QuoteContext.jsx'
import AuthModal from './components/AuthModal.jsx'
import Store from './components/Store.jsx'
import QuoteCart from './components/QuoteCart.jsx'
import Footer from './components/Footer.jsx'
import { PrivacySection, TermsSection } from './components/Legal.jsx'
import { recordPortfolioEvent } from './lib/supabase.js'

gsap.registerPlugin(ScrollTrigger)

const PRO_MODE_KEY = 'mirandadeveloper-pro-mode'

export default function App() {
  // PRO MODE (estilo Bilal): intensifica animações, brilhos e
  // partículas do cockpit. É só visual — nada de conteúdo muda.
  const [proMode, setProMode] = useState(() => {
    try {
      return window.localStorage.getItem(PRO_MODE_KEY) === '1'
    } catch {
      return false
    }
  })

  useEffect(() => {
    document.documentElement.classList.toggle('pro-mode', proMode)
    try {
      window.localStorage.setItem(PRO_MODE_KEY, proMode ? '1' : '0')
    } catch {
      /* localStorage indisponível */
    }
  }, [proMode])

  useEffect(() => {
    try {
      if (sessionStorage.getItem('md-site-view-recorded')) return
      sessionStorage.setItem('md-site-view-recorded', '1')
      recordPortfolioEvent({ event: 'view' }).catch(() => {
        sessionStorage.removeItem('md-site-view-recorded')
      })
    } catch {
      recordPortfolioEvent({ event: 'view' }).catch(() => {})
    }
  }, [])

  useEffect(() => {
    if (prefersReducedMotion()) return undefined

    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 48, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          },
        )
      })

      gsap.utils.toArray('[data-reveal-left]').forEach((el) => {
        gsap.fromTo(
          el,
          { x: -64, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 85%' },
          },
        )
      })

      gsap.utils.toArray('[data-reveal-right]').forEach((el) => {
        gsap.fromTo(
          el,
          { x: 64, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 85%' },
          },
        )
      })

      gsap.utils.toArray('[data-reveal-scale]').forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 0.9, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 85%' },
          },
        )
      })

      gsap.utils.toArray('[data-reveal-group]').forEach((group) => {
        gsap.fromTo(
          group.querySelectorAll('[data-reveal-child]'),
          { y: 44, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            stagger: 0.1,
            scrollTrigger: { trigger: group, start: 'top 82%' },
          },
        )
      })

      gsap.utils.toArray('[data-parallax]').forEach((el) => {
        const speed = parseFloat(el.dataset.speed || '0.2')
        gsap.fromTo(
          el,
          { yPercent: -20 * speed },
          {
            yPercent: 20 * speed,
            ease: 'none',
            scrollTrigger: { trigger: el, scrub: true, start: 'top bottom', end: 'bottom top' },
          },
        )
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <AuthProvider>
    <QuoteProvider>
    <div className="relative min-h-screen">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-lg focus:bg-gradient-to-r focus:from-neon-cyan focus:to-neon-purple focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-night-950"
      >
        Pular para o conteúdo
      </a>

      <ScrollProgress />
      <ClickBurst />
      <div className="scanlines" aria-hidden="true" />
      <div className="site-grid-bg" aria-hidden="true" />
      <div className="scan-band" aria-hidden="true" />
      <div className="cockpit-starfield" aria-hidden="true" />
      <CustomCursor />
      <ParticleBackground />
      <CodeRain global opacity={0.1} speed={0.85} />
      {/* NATALINO — remover em janeiro. */}
      <Snowfall />
      <Navbar proMode={proMode} onToggleProMode={() => setProMode((v) => !v)} />
      <main id="conteudo" className="relative z-10">
        <Hero proMode={proMode} onToggleProMode={() => setProMode((v) => !v)} />
        <CockpitNav />
        <About />
        <Skills />
        <Store />
        <Portfolio />
        <Services />
        <Process />
        <FAQ />
        <SystemSection />
        <Timeline />
        <Testimonials />
        <Feedback />
        <section id="sistemas" className="relative">
          <div className="mx-auto max-w-4xl px-6 py-16 text-center">
            <p className="font-mono text-[11px] tracking-[0.25em] text-neon-cyan uppercase">Mirandadeveloper Sistemas</p>
            <h2 className="font-display mt-2 text-3xl font-bold text-white">Informática e Montador de PC gratuito</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">Monte a seleção de peças por uso, marca e geração do processador e marca da placa de vídeo, com valores médios pesquisados, total ao vivo e links das lojas para comprar você mesmo. Montagem presencial no Rio de Janeiro e região, base em Magé, RJ: trabalho R$ 199, gamer R$ 299, top de linha a partir de R$ 399, mais deslocamento combinado antes.</p>
            <a href="sistemas.html" className="btn-shine mt-6 inline-block rounded-lg bg-gradient-to-r from-neon-cyan to-neon-purple px-6 py-3.5 font-semibold text-night-950">Abrir Montador de PC</a>
          </div>
        </section>
        <section id="comunidade" className="relative">
          <div className="mx-auto max-w-4xl px-6 py-16 text-center">
            <p className="font-mono text-[11px] tracking-[0.25em] text-neon-cyan uppercase">Miranda Ofertas</p>
            <h2 className="font-display mt-2 text-3xl font-bold text-white">Comunidade gratuita de ofertas de PC e setup</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">Grupo gratuito no Telegram só pra receber oferta de PC, hardware, periférico e setup gamer das lojas oficiais: Mercado Livre, Shopee, TikTok Shop, Terabyte, Amazon e outros sites. Cada post mostra a loja oficial, o preço com data e o link oficial da loja pra comprar direto nela. Sem enrolação e sem preço inventado. #publi</p>
            <a href="https://t.me/mirandadeveloper_ofertas" target="_blank" rel="noopener noreferrer" className="btn-shine mt-6 inline-block rounded-lg bg-gradient-to-r from-neon-cyan to-neon-purple px-6 py-3.5 font-semibold text-night-950">Entrar na comunidade de ofertas no Telegram</a>
          </div>
        </section>
        <Contact />
        <PrivacySection />
        <TermsSection />
      </main>
      <Footer />
      <BackToTop />
      <FloatingWhatsApp />
    </div>
      <QuoteCart />
      {/* LOJA GAMER + LOGIN: modal de entrar/criar conta do cliente. */}
      <AuthModal />
    </QuoteProvider>
    </AuthProvider>
  )
}
