import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import EstadoBadge from '../components/EstadoBadge.jsx'
import ResumenCompra from '../components/ResumenCompra.jsx'
import ImagenProducto from '../components/ImagenProducto.jsx'
import MensajeEstado from '../components/MensajeEstado.jsx'
import MensajeError from '../components/MensajeError.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { cancelarPedido, obtenerPedido } from '../services/orderService.js'
import { etiquetaMetodoPago } from '../utils/constantes.js'
import { direccionEnTexto, formatoFecha, formatoMoneda } from '../utils/formato.js'

function PedidoDetalle() {
  const { id } = useParams()
  const mostrarAviso = useToast()
  const [pedido, setPedido] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [recarga, setRecarga] = useState(0)
  const [cancelando, setCancelando] = useState(false)

  // Reintentar: marca 'cargando' y cambia 'recarga' para que el useEffect vuelva a consultar
  function recargar() {
    setCargando(true)
    setError('')
    setRecarga((n) => n + 1)
  }

  useEffect(() => {
    let activo = true

    obtenerPedido(id)
      .then((datos) => {
        if (activo) setPedido(datos)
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
  }, [id, recarga])

  async function cancelar() {
    if (!window.confirm(`¿Seguro que quieres cancelar el pedido ${pedido.folio}?`)) return
    setCancelando(true)
    try {
      setPedido(await cancelarPedido(id))
      mostrarAviso('Pedido cancelado. El stock fue devuelto.')
    } catch (e) {
      mostrarAviso(e.message, 'error')
    } finally {
      setCancelando(false)
    }
  }

  if (cargando) return <MensajeEstado texto="Cargando pedido..." />
  if (error) return <MensajeError mensaje={error} onReintentar={recargar} />

  const esPendiente = pedido.estado === 'Pendiente'

  return (
    <section>
      <Link to="/mis-pedidos" className="volver">← Mis pedidos</Link>

      <div className="pedido-encabezado">
        <div>
          <h2 className="titulo-pagina">Pedido {pedido.folio}</h2>
          <span className="texto-suave">Realizado el {formatoFecha(pedido.fecha)}</span>
        </div>
        <EstadoBadge estado={pedido.estado} />
      </div>

      <div className="layout-compra">
        <div className="pasos">
          <div className="tarjeta">
            <h3>Productos</h3>
            <ul className="mini-items">
              {pedido.detalles.map((detalle) => (
                <li key={detalle.id}>
                  <ImagenProducto src={detalle.imagenUrl} alt={detalle.nombreProducto} />
                  <span>
                    {detalle.nombreProducto}
                    <small className="texto-suave"> × {detalle.cantidad} · {formatoMoneda(detalle.precioUnitario)} c/u</small>
                  </span>
                  <strong>{formatoMoneda(detalle.subtotal)}</strong>
                </li>
              ))}
            </ul>
          </div>
          <div className="tarjeta grid-2">
            <div>
              <h3>Envío a</h3>
              <p>{direccionEnTexto(pedido.direccion)}</p>
            </div>
            <div>
              <h3>Método de pago</h3>
              <p>{etiquetaMetodoPago(pedido.metodoPago)}</p>
            </div>
          </div>
        </div>

        <ResumenCompra subtotal={pedido.subtotal} costoEnvio={pedido.costoEnvio} total={pedido.total} articulos={pedido.totalArticulos} mostrarAvisoEnvio={false}>
          <button type="button" className="boton-peligro boton-bloque" disabled={!esPendiente || cancelando} onClick={cancelar}>
            {cancelando ? 'Cancelando...' : 'Cancelar pedido'}
          </button>
          {!esPendiente && pedido.estado !== 'Cancelado' && (
            <small className="texto-suave">Solo puedes cancelar mientras el pedido esté pendiente.</small>
          )}
        </ResumenCompra>
      </div>
    </section>
  )
}

export default PedidoDetalle
