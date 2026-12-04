// NATALINO — Allan Miranda, Mirandadeveloper.
// Neve + poeira dourada caindo devagar sobre o site, no estilo
// cyberpunk do Bilal (partículas leves, como as do fundo do site).
// CAMADA TEMPORÁRIA: remover em janeiro (ver README, seção "Natalino").
// - Desligado por padrão com prefers-reduced-motion (não renderiza nada).
// - Botão fixo no canto inferior esquerdo liga/desliga; a escolha fica
//   salva em localStorage ('md-xmas-snow'). Sem dependências novas.
import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../hooks/useInView.js'

const STORAGE_KEY = 'md-xmas-snow'

function initialOn() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'off') return false
    if (saved === 'on') return true
  } catch {
    // localStorage indisponível: segue o padrão (ligado).
  }
  return true
}

export default function Snowfall() {
  const reduced = prefersReducedMotion()
  const canvasRef = useRef(null)
  const [on, setOn] = useState(() => initialOn())

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, on ? 'on' : 'off')
    } catch {
      // Sem localStorage, o botão continua funcionando só na sessão.
    }
  }, [on])

  useEffect(() => {
    if (!on || reduced) return undefined
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    let raf = 0
    let width = 0
    let height = 0
    let flakes = []

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.min(110, Math.max(40, Math.floor(width / 14)))
      flakes = Array.from({ length: count }, () => {
        const gold = Math.random() < 0.28 // poeira dourada
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: gold ? 0.8 + Math.random() * 1.4 : 1.2 + Math.random() * 2.4,
          speed: gold ? 0.18 + Math.random() * 0.35 : 0.35 + Math.random() * 0.7,
          sway: 0.4 + Math.random() * 0.9,
          phase: Math.random() * Math.PI * 2,
          alpha: gold ? 0.35 + Math.random() * 0.4 : 0.45 + Math.random() * 0.45,
          gold,
        }
      })
    }

    const tick = () => {
      ctx.clearRect(0, 0, width, height)
      const t = performance.now() / 1000
      for (const f of flakes) {
        f.y += f.speed
        f.x += Math.sin(t * f.sway + f.phase) * 0.35
        if (f.y > height + 6) {
          f.y = -6
          f.x = Math.random() * width
        }
        if (f.x > width + 6) f.x = -6
        if (f.x < -6) f.x = width + 6
        ctx.beginPath()
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        ctx.fillStyle = f.gold
          ? `rgba(255, 209, 102, ${f.alpha})`
          : `rgba(226, 240, 255, ${f.alpha})`
        ctx.fill()
      }
      raf = requestAnimationFrame(tick)
    }

    resize()
    raf = requestAnimationFrame(tick)
    window.addEventListener('resize', resize, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [on, reduced])

  if (reduced) return null

  return (
    <>
      {on && (
        <canvas
          ref={canvasRef}
          className="snow-canvas"
          aria-hidden="true"
        />
      )}
      <button
        type="button"
        onClick={() => setOn((v) => !v)}
        aria-pressed={on}
        aria-label={on ? 'Desligar neve de Natal' : 'Ligar neve de Natal'}
        title={on ? 'Desligar neve' : 'Ligar neve'}
        className="snow-toggle fixed bottom-5 left-5 z-50 flex items-center gap-1.5 rounded-full border border-neon-cyan/25 bg-night-900/80 px-3 py-2 font-mono text-[11px] text-slate-300 backdrop-blur transition-colors hover:border-neon-cyan/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan"
      >
        <span aria-hidden="true">❄</span>
        Neve: {on ? 'ligada' : 'desligada'}
      </button>
    </>
  )
}
