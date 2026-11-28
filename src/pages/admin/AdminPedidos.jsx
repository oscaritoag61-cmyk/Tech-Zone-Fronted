import { useEffect, useState } from 'react'
import Modal from '../../components/Modal.jsx'
import EstadoBadge from '../../components/EstadoBadge.jsx'
import ImagenProducto from '../../components/ImagenProducto.jsx'
import MensajeEstado from '../../components/MensajeEstado.jsx'
import MensajeError from '../../components/MensajeError.jsx'
import EstadoVacio from '../../components/EstadoVacio.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { cambiarEstadoPedido, obtenerTodosLosPedidos } from '../../services/adminService.js'
import { ESTADOS_PEDIDO, SIGUIENTES_ESTADOS, etiquetaMetodoPago } from '../../utils/constantes.js'
import { direccionEnTexto, formatoFecha, formatoMoneda } from '../../utils/formato.js'

function AdminPedidos() {
  const mostrarAviso = useToast()
  const [estado, setEstado] = useState('') // filtro: '' = todos
  const [pedidos, setPedidos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [recarga, setRecarga] = useState(0)
  const [seleccionado, setSeleccionado] = useState(null)
  const [cambiando, setCambiando] = useState(null)

  useEffect(() => {
    let activo = true

    obtenerTodosLosPedidos(estado)
      .then((datos) => {
        if (!activo) return
        setPedidos(datos)
        setError('')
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
  }, [estado, recarga])

  function filtrar(nuevoEstado) {
    setEstado(nuevoEstado)
    setCargando(true)
  }

  function recargar() {
    setCargando(true)
    setError('')
    setRecarga((n) => n + 1)
  }

  async function cambiarEstado(pedido, nuevoEstado) {
    setCambiando(nuevoEstado)
    try {
      const actualizado = await cambiarEstadoPedido(pedido.id, nuevoEstado)
      // Si hay filtro y el pedido ya no coincide, sale de la lista
      setPedidos((actual) =>
        estado && actualizado.estado !== estado
          ? actual.filter((p) => p.id !== actualizado.id)
          : actual.map((p) => (p.id === actualizado.id ? actualizado : p))
      )
      setSeleccionado(actualizado)
      mostrarAviso(`Pedido ${actualizado.folio} → ${nuevoEstado}`)
    } catch (e) {
      mostrarAviso(e.message, 'error')
    } finally {
      setCambiando(null)
    }
  }

  return (
    <>
      <h2 className="titulo-pagina">Pedidos</h2>

      <div className="categorias">
        <button type="button" className={!estado ? 'activo' : ''} onClick={() => filtrar('')}>Todos</button>
        {ESTADOS_PEDIDO.map((e) => (
          <button type="button" key={e} className={estado === e ? 'activo' : ''} onClick={() => filtrar(e)}>{e}</button>
        ))}
      </div>

      {cargando && <MensajeEstado texto="Cargando pedidos..." />}
      {!cargando && error && <MensajeError mensaje={error} onReintentar={recargar} />}
      {!cargando && !error && pedidos.length === 0 && (
        <EstadoVacio icono="📭" titulo="No hay pedidos" texto={estado ? `No hay pedidos con estado "${estado}".` : 'Todavía nadie ha comprado.'} />
      )}
      {!cargando && !error && pedidos.length > 0 && (
        <div className="tarjeta tabla-scroll">
          <table className="tabla">
            <thead>
              <tr><th>Folio</th><th className="ocultar-movil">Cliente</th><th className="ocultar-movil">Fecha</th><th className="ocultar-movil">Artículos</th><th className="ocultar-movil">Pago</th><th className="ocultar-movil">Total</th><th>Estado</th><th></th></tr>
            </thead>
            <tbody>
              {pedidos.map((pedido) => (
                <tr key={pedido.id}>
                  <td><strong>{pedido.folio}</strong></td>
                  <td className="ocultar-movil">{pedido.cliente}<br /><small className="texto-suave">{pedido.emailCliente}</small></td>
                  <td className="ocultar-movil">{formatoFecha(pedido.fecha)}</td>
                  <td className="ocultar-movil">{pedido.totalArticulos}</td>
                  <td className="ocultar-movil">{etiquetaMetodoPago(pedido.metodoPago)}</td>
                  <td className="ocultar-movil"><strong>{formatoMoneda(pedido.total)}</strong></td>
                  <td><EstadoBadge estado={pedido.estado} /></td>
                  <td><button type="button" className="boton-secundario boton-chico" onClick={() => setSeleccionado(pedido)}>Gestionar</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal abierto={Boolean(seleccionado)} titulo={`Pedido ${seleccionado?.folio ?? ''}`} onCerrar={() => setSeleccionado(null)} ancho={680}>
        {seleccionado && (
          <div className="pedido-admin">
            <div className="encabezado-seccion">
              <EstadoBadge estado={seleccionado.estado} />
              <span className="texto-suave">{formatoFecha(seleccionado.fecha)}</span>
            </div>
            <div className="grid-2">
              <div>
                <h4>Cliente</h4>
                <p>{seleccionado.cliente}<br /><span className="texto-suave">{seleccionado.emailCliente}</span></p>
              </div>
              <div>
                <h4>Envío</h4>
                <p>{direccionEnTexto(seleccionado.direccion)}</p>
              </div>
            </div>
            <ul className="mini-items">
              {seleccionado.detalles.map((detalle) => (
                <li key={detalle.id}>
                  <ImagenProducto src={detalle.imagenUrl} alt={detalle.nombreProducto} />
                  <span>{detalle.nombreProducto} <small className="texto-suave">× {detalle.cantidad} · {formatoMoneda(detalle.precioUnitario)}</small></span>
                  <strong>{formatoMoneda(detalle.subtotal)}</strong>
                </li>
              ))}
            </ul>
            <p className="pedido-admin-totales">
              Subtotal {formatoMoneda(seleccionado.subtotal)} · Envío {seleccionado.costoEnvio === 0 ? 'Gratis' : formatoMoneda(seleccionado.costoEnvio)} ·{' '}
              <strong>Total {formatoMoneda(seleccionado.total)}</strong>
            </p>

            <h4>Cambiar estado</h4>
            {SIGUIENTES_ESTADOS[seleccionado.estado].length === 0 ? (
              <p className="texto-suave">Este pedido ya está {seleccionado.estado.toLowerCase()}; no admite más cambios.</p>
            ) : (
              <div className="acciones-estado">
                {SIGUIENTES_ESTADOS[seleccionado.estado].map((siguiente) => (
                  <button
                    type="button"
                    key={siguiente}
                    className={siguiente === 'Cancelado' ? 'boton-eliminar' : 'boton-principal'}
                    disabled={cambiando !== null}
                    onClick={() => cambiarEstado(seleccionado, siguiente)}
                  >
                    {cambiando === siguiente ? 'Guardando...' : siguiente === 'Cancelado' ? 'Cancelar pedido' : `Marcar como ${siguiente}`}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </Modal>
    </>
  )
}

export default AdminPedidos
