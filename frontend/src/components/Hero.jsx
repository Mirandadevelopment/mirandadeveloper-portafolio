// Hero — Allan Miranda, Mirandadeveloper.
// REDESIGN 3D NATALINO: o hero virou o cockpit da nave (estilo Bilal
// Gurkan Sanli) — moldura com painéis de instrumentos laterais,
// título gigante MIRANDA.DEV ao fundo, "WELCOME TO PRO MODE",
// "Scroll to rotate" e leve inclinação 3D que segue o mouse
// (desligada com movimento reduzido ou toque). Todo o conteúdo real
// foi mantido: frases digitadas, contadores (4+ anos de código, 50+
// scripts FiveM, 8+ anos em operações), Terminal, as duas contagens
// natalinas, CV, WhatsApp, retrato com gorro e pisca-pisca.
import { useEffect, useRef, useState } from 'react'
import { useInView, prefersReducedMotion } from '../hooks/useInView.js'
import GlitchText from './GlitchText.jsx'
import Magnetic from './Magnetic.jsx'
import Terminal from './Terminal.jsx'
// NATALINO — remover em janeiro: contagens regressivas para o Natal e o Ano Novo.
import CountdownAnoNovo from './CountdownAnoNovo.jsx'
import CountdownNatal from './CountdownNatal.jsx'
import { site } from '../config/site.js'
import { services, projects } from '../config/store.js'
import { recordPortfolioEvent } from '../lib/supabase.js'

// NATALINO — remover em janeiro: pisca-pisca do hero (estilo Bilal:
// luzes em sequência sobre o fundo cyberpunk). Número de lâmpadas e
// a curva (seno) são só visuais.
const GARLAND_DOTS = 28

const phrases = [
  'Desenvolvedor Full Stack',
  'Analista de Sistemas de Operação',
  'Especialista FiveM · Lua/JS',
  'Automação & Logística',
]

const stats = [
  { value: 4, suffix: '+', label: 'Anos de código' },
  { value: 50, suffix: '+', label: 'Scripts FiveM' },
  { value: 8, suffix: '+', label: 'Anos em operações' },
]

function Counter({ value, suffix }) {
  const [ref, inView] = useInView({ threshold: 0.4 })
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (prefersReducedMotion()) {
      setCurrent(value)
      return
    }
    const duration = 1200
    const start = performance.now()
    let raf = null
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      setCurrent(Math.round(eased * value))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])

  return (
    <span ref={ref} className="font-display text-2xl font-bold text-gradient sm:text-3xl">
      {current}
      {suffix}
    </span>
  )
}

export default function Hero({ proMode = false, onToggleProMode }) {
  const [text, setText] = useState('')
  const [current, setCurrent] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const stageRef = useRef(null)

  // Inclinação 3D do cockpit seguindo o mouse — só com ponteiro fino
  // e sem movimento reduzido; no celular não faz nada.
  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return undefined
    if (prefersReducedMotion()) return undefined
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return undefined
    const onMove = (e) => {
      const rect = stage.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5
      stage.style.setProperty('--tilt-x', `${(y * -4).toFixed(2)}deg`)
      stage.style.setProperty('--tilt-y', `${(x * 6).toFixed(2)}deg`)
    }
    const onLeave = () => {
      stage.style.setProperty('--tilt-x', '0deg')
      stage.style.setProperty('--tilt-y', '0deg')
    }
    stage.addEventListener('mousemove', onMove)
    stage.addEventListener('mouseleave', onLeave)
    return () => {
      stage.removeEventListener('mousemove', onMove)
      stage.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  useEffect(() => {
    if (prefersReducedMotion()) {
      setText(phrases[0])
      return undefined
    }
    const phrase = phrases[current]
    const speed = deleting ? 40 : 85

    const timer = setTimeout(() => {
      if (!deleting) {
        const next = phrase.slice(0, text.length + 1)
        setText(next)
        if (next === phrase) {
          setTimeout(() => setDeleting(true), 1600)
        }
      } else {
        const next = phrase.slice(0, text.length - 1)
        setText(next)
        if (next === '') {
          setDeleting(false)
          setCurrent((c) => (c + 1) % phrases.length)
        }
      }
    }, speed)

    return () => clearTimeout(timer)
  }, [text, deleting, current])

  return (
    <section
      id="inicio"
      className="cockpit-hero hero-section relative flex min-h-screen items-center overflow-hidden"
    >
      <div className="hero-atmosphere absolute inset-0 -z-10" />
      <div className="grid-overlay absolute inset-0 -z-10" />
      <div className="cockpit-giant" aria-hidden="true">
        MIRANDA<span>.</span>DEV
      </div>
      <div className="hero-shell cockpit-stage relative z-10 mx-auto w-full max-w-7xl px-6" ref={stageRef}>
        {/* NATALINO — remover em janeiro: pisca-pisca no topo do hero. */}
        <div className="xmas-garland" aria-hidden="true">
          {Array.from({ length: GARLAND_DOTS }, (_, i) => (
            <span
              key={i}
              style={{ '--sag': `${Math.round(10 * Math.sin((i / (GARLAND_DOTS - 1)) * Math.PI))}px` }}
            />
          ))}
        </div>
        <div className="hero-topline">
          <span><span className="hero-status-dot" /> MIRANDA.DEV <span className="hero-topline-muted">/ INTERFACE 01</span></span>
          <span className="hero-location">MAGÉ, RJ <span>—</span> BRASIL</span>
          <span className="hero-availability"><span /> DISPONÍVEL PARA PROJETOS</span>
        </div>

        <div className="cockpit-panels" aria-hidden="true">
          <div className="cockpit-panel cockpit-panel--left">
            <span className="cockpit-panel-title">SISTEMAS // ONLINE</span>
            <span className="cockpit-panel-row"><b>{services.length}</b> serviços no catálogo</span>
            <span className="cockpit-panel-row"><b>{projects.length}</b> projetos entregues</span>
            <span className="cockpit-panel-row"><b>24/7</b> suporte pós-entrega</span>
            <span className="cockpit-panel-bar"><i style={{ width: '92%' }} /></span>
          </div>
          <div className="cockpit-panel cockpit-panel--right">
            <span className="cockpit-panel-title">BIO // PILOTO</span>
            <span className="cockpit-panel-row"><b>ALLAN</b> Miranda</span>
            <span className="cockpit-panel-row"><b>ADS</b> Unicesumar</span>
            <span className="cockpit-panel-row"><b>OPS</b> Petrobras · Sodexo</span>
            <span className="cockpit-panel-bar"><i style={{ width: '78%' }} /></span>
          </div>
        </div>

        <p className="cockpit-welcome" aria-hidden="true">
          {proMode ? '✦ WELCOME TO PRO MODE — NATAL EDITION ✦' : 'WELCOME TO PRO MODE'}
          <button type="button" onClick={onToggleProMode} className="cockpit-pro-btn">
            {proMode ? 'PRO MODE: ON — clique para desligar' : 'PRO MODE: OFF — clique para ligar'}
          </button>
        </p>

        <div className="hero-layout">
          <div className="hero-copy">
            <p className="hero-kicker">Engenharia digital <span>—</span> do conceito ao código</p>
            <h1 className="hero-name">
              <span className="sr-only">Allan </span>
              <GlitchText text="Allan" />
              <span>Miranda<span className="hero-name-period">.</span></span>
            </h1>
            <p className="hero-role"><span className="text-gradient">Full Stack</span> <span>/</span> Sistemas <span>/</span> FiveM</p>
            <p
              className={`hero-type ${prefersReducedMotion() ? '' : 'typing-caret'}`}
              aria-label={`Cargos: ${phrases.join(', ')}`}
            >
              {text}
            </p>
            <p className="hero-intro">
              Transformo processos complexos em sistemas simples, rápidos e feitos para o mundo real.
              Desenvolvimento, automação e tecnologia com propósito.
            </p>

            <div className="hero-actions">
              <Magnetic>
                <a href="#loja" className="hero-primary-action">
                  Explorar a loja <span aria-hidden="true">↗</span>
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={site.cvUrl}
                  download
                  onClick={() => recordPortfolioEvent({ event: 'cv_download' }).catch(() => {})}
                  className="hero-secondary-action"
                >
                  Explorar currículo <span aria-hidden="true">↓</span>
                </a>
              </Magnetic>
            </div>

            <Terminal />
            {/* NATALINO — remover em janeiro: Natal ao lado do Ano Novo. */}
            <div className="xmas-countdowns">
              <CountdownNatal />
              <CountdownAnoNovo />
            </div>
          </div>

          <div className="hero-visual" aria-label={`Foto de perfil de ${site.profileName}`}>
            <div className="hero-visual-orbit hero-visual-orbit-outer" aria-hidden="true" />
            <div className="hero-visual-orbit hero-visual-orbit-inner" aria-hidden="true" />
            <div className="hero-visual-crosshair hero-visual-crosshair-top" aria-hidden="true" />
            <div className="hero-visual-crosshair hero-visual-crosshair-bottom" aria-hidden="true" />
            <div className="hero-visual-glow" aria-hidden="true" />
            <div className="hero-portrait-frame">
              <img
                src={site.avatar}
                alt={site.profileName}
                width="512"
                height="512"
                loading="eager"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* NATALINO — remover em janeiro: gorro no retrato (só CSS). */}
            <span className="santa-hat" aria-hidden="true" />
            <span className="hero-visual-index">FIG. 01 <span>—</span> HUMAN / MACHINE</span>
            <div className="hero-code-chip" aria-hidden="true">
              <span className="hero-code-dot" />
              <span>const <b>future</b> = await build();</span>
            </div>
            <div className="hero-stack-chip" aria-hidden="true">
              <span>STACK / 2026</span>
              <b>JS&nbsp; · &nbsp;LUA&nbsp; · &nbsp;PY</b>
            </div>
          </div>

          <div className="hero-aside">
            <span className="hero-aside-index">01 — 03</span>
            <span className="hero-aside-line" />
            <p>Ideias que<br />funcionam <span>além da tela.</span></p>
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer">
              Conectar <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="hero-bottomline">
          <div data-reveal-group className="hero-stats">
            {stats.map((s, index) => (
              <div key={s.label} data-reveal-child className="hero-stat">
                <span className="hero-stat-index">0{index + 1}</span>
                <Counter value={s.value} suffix={s.suffix} />
                <span className="hero-stat-label">{s.label}</span>
              </div>
            ))}
          </div>
          <a href="#sobre" className="hero-scroll">
            <span>SCROLL PARA EXPLORAR — GIRE PARA ROTACIONAR</span>
            <span className="hero-scroll-icon" aria-hidden="true">↓</span>
          </a>
          <span className="hero-edition">PORTFÓLIO DIGITAL <span>© 2026</span></span>
        </div>
      </div>
    </section>
  )
}
