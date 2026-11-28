import { useEffect, useState } from 'react'
import TarjetaEstadistica from '../../components/admin/TarjetaEstadistica.jsx'
import ImagenProducto from '../../components/ImagenProducto.jsx'
import MensajeEstado from '../../components/MensajeEstado.jsx'
import MensajeError from '../../components/MensajeError.jsx'
import EstadoVacio from '../../components/EstadoVacio.jsx'
import { obtenerResumen } from '../../services/adminService.js'
import { formatoMoneda } from '../../utils/formato.js'

// Pantalla inicial del admin: total de pedidos, ventas y productos con stock bajo
function Dashboard() {
  const [resumen, setResumen] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [recarga, setRecarga] = useState(0)

  function recargar() {
    setCargando(true)
    setError('')
    setRecarga((n) => n + 1)
  }

  useEffect(() => {
    let activo = true

    obtenerResumen()
      .then((datos) => {
        if (activo) setResumen(datos)
      })
      .catch((e) => {
        if (activo) setError(e.message)
      })
      .finally(() => {
        if (activo) setCargando(false)
      })

    return () => {
      activo = false
    }
  }, [recarga])

  if (cargando) return <MensajeEstado texto="Cargando resumen..." />
  if (error) return <MensajeError mensaje={error} onReintentar={recargar} />

  return (
    <>
      <h2 className="titulo-pagina">Resumen</h2>

      <div className="grid-estadisticas">
        <TarjetaEstadistica icono="📦" titulo="Total de pedidos" valor={resumen.totalPedidos} />
        <TarjetaEstadistica icono="💰" titulo="Ventas totales" valor={formatoMoneda(resumen.ventasTotales)} detalle="Sin contar cancelados" />
        <TarjetaEstadistica icono="⚠️" titulo="Stock bajo (5 o menos)" valor={resumen.productosStockBajo.length} />
      </div>

      <div className="tarjeta">
        <h3>Productos con stock bajo</h3>
        {resumen.productosStockBajo.length === 0 ? (
          <EstadoVacio icono="👍" titulo="Todo en orden" texto="Ningún producto tiene 5 unidades o menos." />
        ) : (
          <ul className="mini-items">
            {resumen.productosStockBajo.map((producto) => (
              <li key={producto.id}>
                <ImagenProducto src={producto.imagenUrl} alt={producto.nombre} />
                <span>{producto.nombre}</span>
                <span className={`badge ${producto.stock === 0 ? 'badge-cancelado' : 'badge-pendiente'}`}>{producto.stock} en stock</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  )
}

export default Dashboard
