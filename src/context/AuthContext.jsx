import { createContext, useContext, useEffect, useState } from 'react'
import { iniciarSesion, obtenerPerfil, registrarUsuario } from '../services/authService.js'
import { TOKEN_KEY, USUARIO_KEY } from '../services/api.js'

// Sesión global: el usuario autenticado está disponible en TODA la app con useAuth().
// El token y el usuario se guardan en localStorage para que la sesión sobreviva a una recarga.
const AuthContext = createContext(null)

function leerUsuarioGuardado() {
  try {
    return localStorage.getItem(TOKEN_KEY) ? JSON.parse(localStorage.getItem(USUARIO_KEY)) : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(leerUsuarioGuardado)
  const [verificando, setVerificando] = useState(() => Boolean(localStorage.getItem(TOKEN_KEY)))

  function guardarSesion(respuesta) {
    localStorage.setItem(TOKEN_KEY, respuesta.token)
    localStorage.setItem(USUARIO_KEY, JSON.stringify(respuesta.usuario))
    setUsuario(respuesta.usuario)
  }

  function cerrarSesion() {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USUARIO_KEY)
    setUsuario(null)
  }

  // Al cargar la app: si hay token guardado se valida contra la API (GET /auth/perfil)
  useEffect(() => {
    let activo = true

    if (!localStorage.getItem(TOKEN_KEY)) return

    obtenerPerfil()
      .then((perfil) => {
        if (!activo) return
        localStorage.setItem(USUARIO_KEY, JSON.stringify(perfil))
        setUsuario(perfil)
      })
      .catch((error) => {
        if (activo && error.status === 401) cerrarSesion()
      })
      .finally(() => {
        if (activo) setVerificando(false)
      })

    return () => {
      activo = false
    }
  }, [])

  async function login(email, password) {
    const respuesta = await iniciarSesion(email, password)
    guardarSesion(respuesta)
    return respuesta.usuario
  }

  async function registro(datos) {
    const respuesta = await registrarUsuario(datos)
    guardarSesion(respuesta)
    return respuesta.usuario
  }

  function actualizarUsuario(datosUsuario) {
    localStorage.setItem(USUARIO_KEY, JSON.stringify(datosUsuario))
    setUsuario(datosUsuario)
  }

  const valor = {
    usuario,
    estaAutenticado: Boolean(usuario),
    esAdmin: usuario?.rol === 'Administrador',
    verificando,
    login,
    registro,
    cerrarSesion,
    actualizarUsuario,
  }

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext)
}
