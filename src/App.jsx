import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import RutaProtegida from './components/RutaProtegida.jsx'
import RutaInvitado from './components/RutaInvitado.jsx'
import AdminLayout from './components/admin/AdminLayout.jsx'

import Catalogo from './pages/Catalogo.jsx'
import ProductoDetalle from './pages/ProductoDetalle.jsx'
import Login from './pages/Login.jsx'
import Registro from './pages/Registro.jsx'
import Carrito from './pages/Carrito.jsx'
import Checkout from './pages/Checkout.jsx'
import MisPedidos from './pages/MisPedidos.jsx'
import PedidoDetalle from './pages/PedidoDetalle.jsx'
import Direcciones from './pages/Direcciones.jsx'
import Perfil from './pages/Perfil.jsx'
import NotFound from './pages/NotFound.jsx'

import Dashboard from './pages/admin/Dashboard.jsx'
import AdminPedidos from './pages/admin/AdminPedidos.jsx'
import AdminProductos from './pages/admin/AdminProductos.jsx'
import AdminCategorias from './pages/admin/AdminCategorias.jsx'

import './App.css'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Públicas (visitante) */}
        <Route path="/" element={<Catalogo />} />
        <Route path="/producto/:id" element={<ProductoDetalle />} />

        {/* Solo sin sesión s*/}
        <Route element={<RutaInvitado />}>
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
        </Route>

        {/* Sesión sin cliente */}
        <Route element={<RutaProtegida soloCliente />}>
          <Route path="/carrito" element={<Carrito />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/mis-pedidos" element={<MisPedidos />} />
          <Route path="/mis-pedidos/:id" element={<PedidoDetalle />} />
          <Route path="/direcciones" element={<Direcciones />} />
          <Route path="/perfil" element={<Perfil />} />
        </Route>

        {/* Solo administrador */}
        <Route path="/admin" element={<RutaProtegida soloAdmin />}>
          <Route element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="pedidos" element={<AdminPedidos />} />
            <Route path="productos" element={<AdminProductos />} />
            <Route path="categorias" element={<AdminCategorias />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
