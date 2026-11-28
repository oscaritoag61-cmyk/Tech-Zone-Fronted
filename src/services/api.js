// URL base de la API: viene del archivo .env (VITE_API_URL), nunca se escribe en los componentes
const API_URL = import.meta.env.VITE_API_URL

export const TOKEN_KEY = 'techzone_token'
export const USUARIO_KEY = 'techzone_usuario'

// La API manda los errores de validación como { errors: { Campo: ['mensaje'] } }.
// Los pasamos a { campo: 'mensaje' } para mostrarlos debajo de cada input.
function adaptarErrores(errors) {
  if (!errors) return null
  const resultado = {}
  for (const campo in errors) {
    const nombre = campo.charAt(0).toLowerCase() + campo.slice(1)
    resultado[nombre] = errors[campo][0]
  }
  return resultado
}

// Todas las peticiones pasan por aquí (fetch + async/await).
// Agrega el token como "Authorization: Bearer <token>" y lanza un Error si algo sale mal.
export async function peticion(ruta, { metodo = 'GET', datos } = {}) {
  const token = localStorage.getItem(TOKEN_KEY)
  const headers = { 'Content-Type': 'application/json' }
  if (token) headers.Authorization = `Bearer ${token}`

  let respuesta
  try {
    respuesta = await fetch(API_URL + ruta, {
      method: metodo,
      headers,
      body: datos ? JSON.stringify(datos) : undefined,
    })
  } catch {
    throw new Error('No se pudo conectar con el servidor. Intenta de nuevo en unos segundos.')
  }

  // 204 = sin contenido (por ejemplo al desactivar o eliminar)
  if (respuesta.status === 204) return null

  const cuerpo = await respuesta.json().catch(() => null)

  if (!respuesta.ok) {
    // Si el token ya expiró, se borra la sesión y se manda al login
    if (respuesta.status === 401 && token) {
      localStorage.removeItem(TOKEN_KEY)
      localStorage.removeItem(USUARIO_KEY)
      window.location.href = '/login'
    }

    const errores = adaptarErrores(cuerpo?.errors)
    let mensaje = cuerpo?.mensaje
    if (!mensaje && errores) mensaje = Object.values(errores)[0]
    if (!mensaje && respuesta.status === 403) mensaje = 'No tienes permiso para realizar esta acción.'
    if (!mensaje) mensaje = `Ocurrió un error (código ${respuesta.status}).`

    const error = new Error(mensaje)
    error.status = respuesta.status
    error.errores = errores
    throw error
  }

  return cuerpo
}
