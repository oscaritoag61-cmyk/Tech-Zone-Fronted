import { peticion } from './api.js'

export async function crearPedido(direccionId, metodoPago) {
  return peticion('/pedidos', { metodo: 'POST', datos: { direccionId, metodoPago } })
}

export async function obtenerMisPedidos() {
  return peticion('/pedidos')
}

export async function obtenerPedido(id) {
  return peticion(`/pedidos/${id}`)
}

export async function cancelarPedido(id) {
  return peticion(`/pedidos/${id}/cancelar`, { metodo: 'PUT' })
}
