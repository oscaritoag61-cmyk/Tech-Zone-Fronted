import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useCart } from '../context/CartContext.jsx'
import { useToast } from '../context/ToastContext.jsx'

// Botón reutilizable (ProductCard y ProductoDetalle).
// - Visitante sin sesión → lo manda a login y después regresa.
// - Se deshabilita si no hay stock o si ya tiene en el carrito todo el stock.
function BotonAgregarCarrito({ producto, cantidad = 1, onAgregado }) {
  const { estaAutenticado, esAdmin } = useAuth()
  const { agregar, cantidadEnCarrito } = useCart()
  const mostrarAviso = useToast()
  const navigate = useNavigate()
  const location = useLocation()
  const [agregando, setAgregando] = useState(false)

  if (esAdmin) return null

  const enCarrito = cantidadEnCarrito(producto.id)
  const agotado = producto.stock <= 0 || !producto.activo
  const sinMasStock = enCarrito + cantidad > producto.stock

  async function alHacerClic() {
    if (!estaAutenticado) {
      navigate('/login', { state: { desde: location.pathname, mensaje: 'Inicia sesión para agregar productos a tu carrito' } })
      return
    }

    setAgregando(true)
    try {
      await agregar(producto.id, cantidad)
      mostrarAviso(`${producto.nombre} agregado al carrito`)
      onAgregado?.()
    } catch (error) {
      mostrarAviso(error.message, 'error')
    } finally {
      setAgregando(false)
    }
  }

  let texto = 'Agregar al carrito'
  if (agotado) texto = 'Agotado'
  else if (sinMasStock) texto = 'Sin más stock'
  else if (agregando) texto = 'Agregando...'

  return (
    <button type="button" className="boton-principal" onClick={alHacerClic} disabled={agotado || sinMasStock || agregando}>
      {texto}
    </button>
  )
}

export default BotonAgregarCarrito
