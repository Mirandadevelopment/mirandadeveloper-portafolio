// main.jsx — Allan Miranda, Mirandadeveloper.
// LOJA GAMER (2026-12-07): importa o CSS da loja gamer depois do
// index.css, para os estilos novos prevalecerem onde se sobrepõem.
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import './gamer-store.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
