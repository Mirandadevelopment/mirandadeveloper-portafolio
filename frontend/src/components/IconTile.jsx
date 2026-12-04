// IconTile — Allan Miranda, Mirandadeveloper.
// Ícone interativo de verdade: hover (eleva + glow + rotação leve),
// clique com pulso, estado ativo visível e foco acessível.
// Usado nos pilares do Sobre, nos atalhos de Serviços, nos nós do
// cockpit e nas etapas do Processo — nada de ícone parado e decorativo.
export default function IconTile({
  children,
  onClick,
  href,
  label,
  active = false,
  pressed,
  size = 'md',
  className = '',
}) {
  const cls = `icon-tile icon-tile--${size}${active ? ' icon-tile--active' : ''}${className ? ` ${className}` : ''}`
  const common = { className: cls, 'aria-label': label }
  if (href) {
    return (
      <a href={href} {...common}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" onClick={onClick} aria-pressed={pressed} {...common}>
      {children}
    </button>
  )
}
