// Ícones da loja — Allan Miranda, Mirandadeveloper.
// Ícones em SVG (traço) usados pelos cartões e pelo detalhe da loja.
// Sem dependências externas — os desenhos são do próprio site.

const PATHS = {
  game: (
    <>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l7 4v5c0 4.4-3 8-7 9-4-1-7-4.6-7-9V7l7-4z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
    </>
  ),
  bot: (
    <>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 9l-2 3 2 3" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 9l2 3-2 3" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 17l-2 4M15 17l2 4M14 7l-4 10" />
    </>
  ),
  code: (
    <>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 6l-6 6 6 6M16 6l6 6-6 6" />
    </>
  ),
  chart: (
    <>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
    </>
  ),
  gauge: (
    <>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 15l4-6" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 15a8 8 0 1 1 16 0" />
    </>
  ),
  spark: (
    <>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 15l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9.9-2.6z" />
    </>
  ),
  pc: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 20h6M12 16v4" />
    </>
  ),
  ai: (
    <>
      <rect x="7" y="7" width="10" height="10" rx="2" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" />
    </>
  ),
  chat: (
    <>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h8M8 9h5" />
    </>
  ),
  layout: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 9h18M9 21V9" />
    </>
  ),
  cart: (
    <>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l2.6 12.5a2 2 0 0 0 2 1.5h8.8a2 2 0 0 0 2-1.6L22 7H6" />
      <circle cx="10" cy="21" r="1.6" />
      <circle cx="18" cy="21" r="1.6" />
    </>
  ),
}

export default function StoreIcon({ name, className = 'h-10 w-10' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" data-icon={name} className={`store-icon ${className}`} aria-hidden="true">
      {PATHS[name] || PATHS.code}
    </svg>
  )
}
