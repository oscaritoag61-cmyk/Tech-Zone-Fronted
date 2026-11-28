import { NavLink, Outlet } from 'react-router-dom'

// Panel del administrador: menú lateral + contenido (<Outlet /> muestra la sub-ruta)
function AdminLayout() {
  return (
    <div className="admin">
      <aside className="admin-menu">
        <span className="admin-titulo">Panel de administración</span>
        <NavLink to="/admin" end>📊 Resumen</NavLink>
        <NavLink to="/admin/pedidos">📦 Pedidos</NavLink>
        <NavLink to="/admin/productos">🏷️ Productos</NavLink>
        <NavLink to="/admin/categorias">🗂️ Categorías</NavLink>
      </aside>
      <section className="admin-contenido">
        <Outlet />
      </section>
    </div>
  )
}

export default AdminLayout
