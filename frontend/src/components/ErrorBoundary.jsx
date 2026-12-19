// ErrorBoundary — Allan Miranda, Mirandadeveloper.
// FIX TELA PRETA (2026-12-07): sem error boundary, um erro de render
// em qualquer componente derrubava a árvore inteira do React e a tela
// ficava totalmente preta e vazia, sem nada clicável (foi o que
// aconteceu no crash do carrinho do PR #5: Services.jsx chamava uma
// função removida e a página inteira sumia). Com a boundary, um erro
// futuro vira esta mensagem amigável com botão de recarregar —
// em vez de tela preta. A boundary é montada em main.jsx, ao redor
// de todo o App, então cobre a Loja, o carrinho e o resto do site.
import { Component } from 'react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    if (typeof console !== 'undefined' && console.error) {
      console.error('[ErrorBoundary] erro de render capturado:', error, info?.componentStack || '')
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          className="flex min-h-[60vh] flex-col items-center justify-center px-6 py-16 text-center"
          role="alert"
        >
          <p className="font-display text-xl font-bold text-white">Ops! Algo deu errado por aqui.</p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-400">
            Esta parte da página encontrou um erro e não carregou. Recarregue a página para tentar
            de novo — se o problema continuar, fale com o Allan no WhatsApp.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="btn-shine mt-6 rounded-lg bg-gradient-to-r from-neon-cyan to-neon-purple px-6 py-3 text-sm font-semibold text-night-950 transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan"
          >
            Recarregar a página
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
