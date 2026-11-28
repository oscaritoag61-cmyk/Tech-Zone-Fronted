import { peticion } from './api.js'

export async function obtenerCategorias(incluirInactivas = false) {
  return peticion(`/categorias${incluirInactivas ? '?incluirInactivas=true' : ''}`)
}

export async function crearCategoria(categoria) {
  return peticion('/categorias', { metodo: 'POST', datos: categoria })
}

export async function editarCategoria(id, categoria) {
  return peticion(`/categorias/${id}`, { metodo: 'PUT', datos: categoria })
}

export async function desactivarCategoria(id) {
  return peticion(`/categorias/${id}`, { metodo: 'DELETE' })
}
