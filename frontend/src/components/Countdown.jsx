// NATALINO — Allan Miranda, Mirandadeveloper.
// Contagem regressiva genérica, estilo terminal, usada pelo Natal e
// pelo Ano Novo (ver CountdownNatal.jsx e CountdownAnoNovo.jsx).
// CAMADA TEMPORÁRIA: remover em janeiro (ver README, seção "Natalino").
// O alvo vem de getTarget(): é sempre o PRÓXIMO evento do ano —
// Natal 25/12 do ano atual, Ano Novo 01/01 do ano seguinte — então
// a contagem continua certa ano após ano sem edição, e depois que o
// evento passa ela mostra a mensagem de "Feliz ..." em vez de número
// negativo. Nada aqui é dado inventado: são só datas do calendário.
import { useEffect, useState } from 'react'

const pad = (n) => String(n).padStart(2, '0')

function remaining(getTarget) {
  const target = getTarget()
  const diff = Math.max(0, target.getTime() - Date.now())
  return {
    target,
    year: target.getFullYear(),
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor(diff / 3_600_000) % 24,
    minutes: Math.floor(diff / 60_000) % 60,
    seconds: Math.floor(diff / 1_000) % 60,
    done: diff <= 0,
  }
}

export default function Countdown({ getTarget, ariaLabel, srTarget, doneText, modifier = '', title = '' }) {
  const [left, setLeft] = useState(() => remaining(getTarget))

  useEffect(() => {
    const t = setInterval(() => setLeft(remaining(getTarget)), 1000)
    return () => clearInterval(t)
  }, [getTarget])

  const iso = `${left.year}-${pad(left.target.getMonth() + 1)}-${pad(left.target.getDate())}`
  const units = [
    { value: pad(left.days), label: 'dias' },
    { value: pad(left.hours), label: 'horas' },
    { value: pad(left.minutes), label: 'min' },
    { value: pad(left.seconds), label: 'seg' },
  ]

  return (
    <div className={`countdown-ano-novo ${modifier}`} role="timer" aria-label={ariaLabel}>
      {title ? <p className="countdown-ano-novo-title">{title}</p> : null}
      <p className="countdown-ano-novo-cmd" aria-hidden="true">
        <span className="countdown-ano-novo-prompt">&gt; countdown</span> --to {iso}
      </p>
      {left.done ? (
        <p className="countdown-ano-novo-done">{typeof doneText === 'function' ? doneText(left.year) : doneText}</p>
      ) : (
        <div className="countdown-ano-novo-grid" aria-hidden="true">
          {units.map((u) => (
            <div key={u.label} className="countdown-ano-novo-cell">
              <span className="countdown-ano-novo-num">{u.value}</span>
              <span className="countdown-ano-novo-label">{u.label}</span>
            </div>
          ))}
        </div>
      )}
      {!left.done && (
        <span className="sr-only">
          Faltam {left.days} dias, {left.hours} horas, {left.minutes} minutos e {left.seconds} segundos para {srTarget}.
        </span>
      )}
    </div>
  )
}
