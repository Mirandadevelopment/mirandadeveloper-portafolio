// NATALINO — Allan Miranda, Mirandadeveloper.
// Contagem regressiva para o Natal, estilo terminal.
// CAMADA TEMPORÁRIA: remover em janeiro (ver README, seção "Natalino").
// O alvo é sempre o próximo 25 de dezembro: 25/12 do ano atual.
// Se o Natal já passou (26–31/12), mostra "Feliz Natal!" em vez de
// número negativo; em janeiro, volta a mirar o 25/12 do ano novo.
// Nada aqui é dado inventado: é só a data do próximo Natal.
import Countdown from './Countdown.jsx'

function nextChristmas() {
  const now = new Date()
  return new Date(now.getFullYear(), 11, 25, 0, 0, 0)
}

export default function CountdownNatal() {
  return (
    <Countdown
      getTarget={nextChristmas}
      ariaLabel="Contagem regressiva para o Natal"
      srTarget="o Natal"
      doneText="Feliz Natal! Que venham muitos projetos de presente."
      modifier="countdown-natal"
      title="Contagem regressiva para o Natal"
    />
  )
}
