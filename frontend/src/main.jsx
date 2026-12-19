// main.jsx — Allan Miranda, Mirandadeveloper.
// LOJA GAMER (2026-12-07): importa o CSS da loja gamer depois do
// index.css, para os estilos novos prevalecerem onde se sobrepõem.
// FIX TELA PRETA (2026-12-07): ErrorBoundary ao redor de todo o App —
// sem ela, um erro de render em qualquer componente derrubava a árvore
// inteira e a tela ficava totalmente preta (crash do carrinho do PR #5).
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'
import './index.css'
import './gamer-store.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>,
)
