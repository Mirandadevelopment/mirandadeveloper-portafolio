// Terminal do hero — Allan Miranda, Mirandadeveloper.
// Janela de terminal que digita comandos do dia a dia do portfólio.
// As contagens (serviços/projetos) vêm do catálogo real (store.js);
// nada aqui é métrica inventada. Com movimento reduzido, mostra
// todas as linhas paradas, sem digitação e sem cursor piscando.
// NATALINO (temporário — remover em janeiro): duas linhas de fim de
// ano no fim da lista; a contagem de dias é calculada da data atual
// para o próximo 1º de janeiro, nunca inventada.
import { useEffect, useState } from 'react'
import { prefersReducedMotion } from '../hooks/useInView.js'
import { services, projects } from '../config/store.js'

function daysToNewYear() {
  const now = new Date()
  const target = new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0)
  return {
    year: target.getFullYear(),
    days: Math.max(0, Math.ceil((target.getTime() - now.getTime()) / 86_400_000)),
  }
}

function buildLines() {
  const { year, days } = daysToNewYear()
  return [
    { cmd: 'whoami', out: 'mirandadeveloper' },
    { cmd: 'npm run build', out: '✓ build concluído — pronto para o deploy', ok: true },
    { cmd: 'git status', out: 'main limpa · loja no ar', ok: true },
    { cmd: './loja --listar', out: `${services.length} serviços · ${projects.length} projetos` },
    // NATALINO — remover em janeiro.
    { cmd: 'git commit -m "feliz natal"', out: 'commit natalino criado — boas festas!', ok: true },
    { cmd: './ano-novo --iniciar', out: `faltam ${days} dias para ${year} — Feliz Ano Novo!`, ok: true },
  ]
}

export default function Terminal() {
  const lines = buildLines()
  const [done, setDone] = useState(0)
  const [typed, setTyped] = useState('')
  const [cycle, setCycle] = useState(0)

  useEffect(() => {
    if (prefersReducedMotion()) {
      setDone(lines.length)
      setTyped('')
      return undefined
    }
    if (done >= lines.length) {
      const restart = setTimeout(() => {
        setDone(0)
        setTyped('')
        setCycle((c) => c + 1)
      }, 4200)
      return () => clearTimeout(restart)
    }
    const line = lines[done]
    if (typed.length < line.cmd.length) {
      const t = setTimeout(() => setTyped(line.cmd.slice(0, typed.length + 1)), 70)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => {
      setDone((d) => d + 1)
      setTyped('')
    }, 900)
    return () => clearTimeout(t)
  }, [done, typed, cycle]) // eslint-disable-line react-hooks/exhaustive-deps

  const reduced = prefersReducedMotion()
  const current = done < lines.length ? lines[done] : null

  return (
    <div className="terminal-panel mx-auto mt-8 w-full max-w-md lg:mx-0" role="log" aria-label="Terminal do portfólio">
      <div className="terminal-bar" aria-hidden="true">
        <span className="terminal-dot" style={{ background: '#ff718e' }} />
        <span className="terminal-dot" style={{ background: '#ffc878' }} />
        <span className="terminal-dot" style={{ background: '#80e9c2' }} />
        <span className="terminal-bar-title">mirandadeveloper — zsh</span>
      </div>
      <div className="terminal-body">
        {lines.slice(0, done).map((line) => (
          <div key={`${cycle}-${line.cmd}`}>
            <div className="terminal-cmd">{line.cmd}</div>
            <div className={line.ok ? 'terminal-out terminal-ok' : 'terminal-out'}>{line.out}</div>
          </div>
        ))}
        {current && !reduced && (
          <div className="terminal-cmd terminal-caret">{typed}</div>
        )}
        {reduced && done >= lines.length && (
          <div className="terminal-out">_</div>
        )}
      </div>
    </div>
  )
}
