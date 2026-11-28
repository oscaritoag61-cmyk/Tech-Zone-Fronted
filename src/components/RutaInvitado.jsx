import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

// Login y registro: si ya hay sesión no tiene sentido mostrarlos
function RutaInvitado() {
  const { estaAutenticado, esAdmin } = useAuth()
  if (estaAutenticado) return <Navigate to={esAdmin ? '/admin' : '/'} replace />
  return <Outlet />
}

export default RutaInvitado
