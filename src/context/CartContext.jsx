import { createContext, useContext, useEffect, useState } from 'react'
import { actualizarCantidad, agregarAlCarrito, eliminarDelCarrito, obtenerCarrito } from '../services/cartService.js'
import { useAuth } from './AuthContext.jsx'

// Carrito global: el contador del Header y la página del carrito leen el mismo estado.
// El carrito vive en la API (no en localStorage): se conserva entre sesiones y dispositivos.
const CartContext = createContext(null)

const CARRITO_VACIO = { items: [], totalArticulos: 0, subtotal: 0, costoEnvio: 0, total: 0 }

export function CartProvider({ children }) {
  const { usuario, estaAutenticado, esAdmin } = useAuth()
  // Solo los clientes usan carrito (el administrador no compra)
  const usuarioId = estaAutenticado && !esAdmin ? usuario.id : null

  // Se guarda de qué usuario es el carrito para no mostrar el de otra sesión
  const [datos, setDatos] = useState({ usuarioId: null, carrito: CARRITO_VACIO })
  const [error, setError] = useState('')
  const [recarga, setRecarga] = useState(0)
  const [procesando, setProcesando] = useState(null) // id del renglón que se está actualizando

  // Cuando un cliente inicia sesión (o se pide recargar) se trae su carrito de la API
  useEffect(() => {
    if (!usuarioId) return
    let activo = true

    obtenerCarrito()
      .then((carrito) => {
        if (!activo) return
        setDatos({ usuarioId, carrito })
        setError('')
      })
      .catch((e) => {
        if (activo) setError(e.message)
      })

    return () => {
      activo = false
    }
  }, [usuarioId, recarga])

  const esDelUsuario = usuarioId !== null && datos.usuarioId === usuarioId
  const carrito = esDelUsuario ? datos.carrito : CARRITO_VACIO
  const cargando = usuarioId !== null && !esDelUsuario && !error

  function guardar(carritoNuevo) {
    setDatos({ usuarioId, carrito: carritoNuevo })
  }

  function recargar() {
    setError('')
    setRecarga((n) => n + 1)
  }

  async function agregar(productoId, cantidad = 1) {
    guardar(await agregarAlCarrito(productoId, cantidad))
  }

  async function actualizar(itemId, cantidad) {
    setProcesando(itemId)
    try {
      guardar(await actualizarCantidad(itemId, cantidad))
    } finally {
      setProcesando(null)
    }
  }

  async function eliminar(itemId) {
    setProcesando(itemId)
    try {
      guardar(await eliminarDelCarrito(itemId))
    } finally {
      setProcesando(null)
    }
  }

  // Después del checkout la API ya vació el carrito; aquí solo se refleja
  function limpiarCarrito() {
    guardar(CARRITO_VACIO)
  }

  function cantidadEnCarrito(productoId) {
    return carrito.items.find((item) => item.productoId === productoId)?.cantidad ?? 0
  }

  const valor = { carrito, cargando, error, procesando, recargar, agregar, actualizar, eliminar, limpiarCarrito, cantidadEnCarrito }

  return <CartContext.Provider value={valor}>{children}</CartContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  return useContext(CartContext)
}
