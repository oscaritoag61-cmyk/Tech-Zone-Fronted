import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import MensajeEstado from './MensajeEstado.jsx'

// Protege rutas:
//  - Sin sesión → manda a /login (y recuerda a dónde quería ir).
//  - soloAdmin → si no es administrador, lo regresa al inicio.
//  - soloCliente → el administrador no usa carrito ni checkout: se le manda a su panel.
function RutaProtegida({ soloAdmin = false, soloCliente = false }) {
  const { estaAutenticado, esAdmin, verificando } = useAuth()
  const location = useLocation()

  if (verificando) return <MensajeEstado texto="Verificando sesión..." />
  if (!estaAutenticado) return <Navigate to="/login" replace state={{ desde: location.pathname }} />
  if (soloAdmin && !esAdmin) return <Navigate to="/" replace />
  if (soloCliente && esAdmin) return <Navigate to="/admin" replace />

  return <Outlet />
}

export default RutaProtegida
