import { peticion } from './api.js'

export async function registrarUsuario(datos) {
  return peticion('/auth/registro', { metodo: 'POST', datos })
}

export async function iniciarSesion(email, password) {
  return peticion('/auth/login', { metodo: 'POST', datos: { email, password } })
}

export async function obtenerPerfil() {
  return peticion('/auth/perfil')
}

export async function actualizarPerfil(datos) {
  return peticion('/auth/perfil', { metodo: 'PUT', datos })
}
