import { Link } from 'react-router-dom'
import ImagenProducto from './ImagenProducto.jsx'
import SelectorCantidad from './SelectorCantidad.jsx'
import { formatoMoneda } from '../utils/formato.js'

// Un renglón del carrito
function CartItem({ item, procesando, onCambiarCantidad, onEliminar }) {
  return (
    <div className={`cart-item ${!item.disponible ? 'no-disponible' : ''}`}>
      <Link to={`/producto/${item.productoId}`}>
        <ImagenProducto className="cart-imagen" src={item.imagenUrl} alt={item.nombre} />
      </Link>
      <div className="cart-item-info">
        <Link to={`/producto/${item.productoId}`} className="cart-item-nombre">{item.nombre}</Link>
        <span>{formatoMoneda(item.precio)} c/u · Stock: {item.stock}</span>
        {!item.disponible && (
          <span className="texto-error">
            {item.stock === 0 && 'Este producto se agotó. Quítalo para continuar.'}
            {item.stock > 0 && item.cantidad > item.stock && `Solo hay ${item.stock} disponibles. Ajusta la cantidad.`}
            {item.stock > 0 && item.cantidad <= item.stock && 'Este producto ya no está disponible. Quítalo para continuar.'}
          </span>
        )}
      </div>
      <SelectorCantidad cantidad={item.cantidad} maximo={item.stock} deshabilitado={procesando} onCambiar={onCambiarCantidad} />
      <strong className="cart-item-subtotal">{formatoMoneda(item.subtotal)}</strong>
      <button type="button" className="boton-eliminar" onClick={onEliminar} disabled={procesando} aria-label="Eliminar">
        Eliminar
      </button>
    </div>
  )
}

export default CartItem
