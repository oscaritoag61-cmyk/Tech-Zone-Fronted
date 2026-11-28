import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useCart } from '../context/CartContext.jsx'

function Header() {
  const { usuario, estaAutenticado, esAdmin, cerrarSesion } = useAuth()
  const { carrito } = useCart()
  const [menuAbierto, setMenuAbierto] = useState(false)
  const navigate = useNavigate()

  function cerrarMenu() {
    setMenuAbierto(false)
  }

  function salir() {
    cerrarSesion()
    cerrarMenu()
    navigate('/')
  }

  return (
    <header className="encabezado">
      <Link to="/" className="logo" onClick={cerrarMenu}>
        <h1>Tech<span>Zone</span></h1>
        <p>Tecnología a tu alcance</p>
      </Link>

      <div className="encabezado-acciones">
        {!esAdmin && (
          <Link to="/carrito" className="boton-carrito" onClick={cerrarMenu}>
            🛒 Carrito ({carrito.totalArticulos})
          </Link>
        )}
        <button
          className="boton-menu"
          type="button"
          aria-label="Abrir menú"
          onClick={() => setMenuAbierto((abierto) => !abierto)}
        >
          {menuAbierto ? '✕' : '☰'}
        </button>
      </div>

      <nav className={`navegacion ${menuAbierto ? 'abierta' : ''}`}>
        <NavLink to="/" end onClick={cerrarMenu}>Catálogo</NavLink>

        {estaAutenticado && !esAdmin && (
          <>
            <NavLink to="/mis-pedidos" onClick={cerrarMenu}>Mis pedidos</NavLink>
            <NavLink to="/direcciones" onClick={cerrarMenu}>Direcciones</NavLink>
            <NavLink to="/perfil" onClick={cerrarMenu}>Perfil</NavLink>
          </>
        )}
        {esAdmin && <NavLink to="/admin" onClick={cerrarMenu}>Panel admin</NavLink>}

        {estaAutenticado ? (
          <div className="navegacion-usuario">
            <span>Hola, {usuario.nombre}</span>
            <button type="button" className="boton-secundario boton-chico" onClick={salir}>Cerrar sesión</button>
          </div>
        ) : (
          <div className="navegacion-usuario">
            <Link to="/login" onClick={cerrarMenu}>Iniciar sesión</Link>
            <Link to="/registro" className="boton-principal boton-chico" onClick={cerrarMenu}>Crear cuenta</Link>
          </div>
        )}
      </nav>
    </header>
  )
}

export default Header
