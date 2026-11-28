// Ventana modal reutilizable (formularios de direcciones, productos, categorías y pedidos)
function Modal({ abierto, titulo, onCerrar, children, ancho = 560 }) {
  if (!abierto) return null

  return (
    <div className="modal-fondo">
      <div className="modal" style={{ maxWidth: ancho }}>
        <div className="modal-header">
          <h3>{titulo}</h3>
          <button className="cart-close" type="button" onClick={onCerrar} aria-label="Cerrar">×</button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  )
}

export default Modal
