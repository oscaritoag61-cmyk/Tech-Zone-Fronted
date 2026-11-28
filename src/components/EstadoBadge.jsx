const ICONOS = { Pendiente: '⏳', Pagado: '💰', Enviado: '🚚', Entregado: '✅', Cancelado: '✖' }

// Etiqueta de color según el estado del pedido
function EstadoBadge({ estado }) {
  return (
    <span className={`badge badge-${estado?.toLowerCase()}`}>
      {ICONOS[estado]} {estado}
    </span>
  )
}

export default EstadoBadge
