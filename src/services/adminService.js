import { peticion } from './api.js'

export async function obtenerResumen() {
  return peticion('/admin/resumen')
}

export async function obtenerTodosLosPedidos(estado) {
  return peticion(`/admin/pedidos${estado ? `?estado=${estado}` : ''}`)
}

export async function cambiarEstadoPedido(id, estado) {
  return peticion(`/admin/pedidos/${id}/estado`, { metodo: 'PUT', datos: { estado } })
}
