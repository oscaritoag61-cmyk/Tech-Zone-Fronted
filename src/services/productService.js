import { peticion } from './api.js'

// filtros: { categoriaId, buscar, incluirInactivos }
export async function obtenerProductos(filtros = {}) {
  const parametros = new URLSearchParams()
  if (filtros.categoriaId) parametros.set('categoriaId', filtros.categoriaId)
  if (filtros.buscar?.trim()) parametros.set('buscar', filtros.buscar.trim())
  if (filtros.incluirInactivos) parametros.set('incluirInactivos', 'true')

  const consulta = parametros.toString()
  return peticion(`/productos${consulta ? `?${consulta}` : ''}`)
}

export async function obtenerProducto(id) {
  return peticion(`/productos/${id}`)
}

export async function crearProducto(producto) {
  return peticion('/productos', { metodo: 'POST', datos: producto })
}

export async function editarProducto(id, producto) {
  return peticion(`/productos/${id}`, { metodo: 'PUT', datos: producto })
}

export async function desactivarProducto(id) {
  return peticion(`/productos/${id}`, { metodo: 'DELETE' })
}
