import { peticion } from './api.js'

export async function obtenerDirecciones() {
  return peticion('/direcciones')
}

export async function crearDireccion(direccion) {
  return peticion('/direcciones', { metodo: 'POST', datos: direccion })
}

export async function editarDireccion(id, direccion) {
  return peticion(`/direcciones/${id}`, { metodo: 'PUT', datos: direccion })
}

export async function eliminarDireccion(id) {
  return peticion(`/direcciones/${id}`, { metodo: 'DELETE' })
}
