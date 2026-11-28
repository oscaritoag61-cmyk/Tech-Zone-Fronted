import { Link, useNavigate } from 'react-router-dom'
import CartItem from '../components/CartItem.jsx'
import ResumenCompra from '../components/ResumenCompra.jsx'
import MensajeEstado from '../components/MensajeEstado.jsx'
import MensajeError from '../components/MensajeError.jsx'
import EstadoVacio from '../components/EstadoVacio.jsx'
import { useCart } from '../context/CartContext.jsx'
import { useToast } from '../context/ToastContext.jsx'

function Carrito() {
  const { carrito, cargando, error, procesando, recargar, actualizar, eliminar } = useCart()
  const mostrarAviso = useToast()
  const navigate = useNavigate()

  async function cambiarCantidad(item, cantidad) {
    try {
      await actualizar(item.id, cantidad)
    } catch (e) {
      mostrarAviso(e.message, 'error')
    }
  }

  async function quitar(item) {
    try {
      await eliminar(item.id)
      mostrarAviso(`${item.nombre} se quitó del carrito`)
    } catch (e) {
      mostrarAviso(e.message, 'error')
    }
  }

  if (cargando && carrito.items.length === 0) return <MensajeEstado texto="Cargando tu carrito..." />

  const hayNoDisponibles = carrito.items.some((item) => !item.disponible)

  return (
    <section>
      <h2 className="titulo-pagina">🛒 Mi carrito</h2>

      {error && <MensajeError mensaje={error} onReintentar={recargar} />}

      {!error && carrito.items.length === 0 && (
        <EstadoVacio icono="🛒" titulo="Tu carrito está vacío" texto="Explora el catálogo y agrega lo que te guste.">
          <Link to="/" className="boton-principal">Ir al catálogo</Link>
        </EstadoVacio>
      )}

      {!error && carrito.items.length > 0 && (
        <div className="layout-compra">
          <div className="lista-items tarjeta">
            {carrito.items.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                procesando={procesando === item.id}
                onCambiarCantidad={(cantidad) => cambiarCantidad(item, cantidad)}
                onEliminar={() => quitar(item)}
              />
            ))}
          </div>

          <ResumenCompra subtotal={carrito.subtotal} costoEnvio={carrito.costoEnvio} total={carrito.total} articulos={carrito.totalArticulos}>
            {hayNoDisponibles && <p className="alerta alerta-error">Ajusta los productos marcados para continuar.</p>}
            <button type="button" className="boton-principal boton-bloque" disabled={hayNoDisponibles || procesando !== null} onClick={() => navigate('/checkout')}>
              Proceder al pago
            </button>
            <Link to="/" className="boton-secundario boton-bloque">Seguir comprando</Link>
          </ResumenCompra>
        </div>
      )}
    </section>
  )
}

export default Carrito
