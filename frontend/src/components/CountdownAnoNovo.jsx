// NATALINO — Allan Miranda, Mirandadeveloper.
// Contagem regressiva para o Ano Novo, estilo terminal.
// CAMADA TEMPORÁRIA: remover em janeiro (ver README, seção "Natalino").
// O alvo é sempre o próximo 1º de janeiro (calculado a partir da data
// atual), então a contagem continua certa ano após ano sem edição.
// No dia 1º de janeiro mostra "Feliz {ano}!" o dia todo; a partir
// de 02/01 passa a mirar o 1º de janeiro do ano seguinte.
// Nada aqui é dado inventado: é só a data do próximo Ano Novo.
import Countdown from './Countdown.jsx'

function nextNewYear() {
  const now = new Date()
  if (now.getMonth() === 0 && now.getDate() === 1) return new Date(now.getFullYear(), 0, 1, 0, 0, 0)
  return new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0)
}

export default function CountdownAnoNovo() {
  return (
    <Countdown
      getTarget={nextNewYear}
      ariaLabel="Contagem regressiva para o Ano Novo"
      srTarget="o Ano Novo"
      doneText={(year) => `Feliz ${year}! Que venha um ano de muitos projetos.`}
      title="Contagem regressiva para o Ano Novo"
    />
  )
}
