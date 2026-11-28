import { peticion } from './api.js'

// Cada función devuelve el carrito completo, ya recalculado por la API
export async function obtenerCarrito() {
  return peticion('/carrito')
}

export async function agregarAlCarrito(productoId, cantidad = 1) {
  return peticion('/carrito/items', { metodo: 'POST', datos: { productoId, cantidad } })
}

export async function actualizarCantidad(itemId, cantidad) {
  return peticion(`/carrito/items/${itemId}`, { metodo: 'PUT', datos: { cantidad } })
}

export async function eliminarDelCarrito(itemId) {
  return peticion(`/carrito/items/${itemId}`, { metodo: 'DELETE' })
}
