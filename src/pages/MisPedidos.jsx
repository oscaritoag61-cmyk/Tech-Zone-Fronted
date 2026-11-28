import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import EstadoBadge from '../components/EstadoBadge.jsx'
import MensajeEstado from '../components/MensajeEstado.jsx'
import MensajeError from '../components/MensajeError.jsx'
import EstadoVacio from '../components/EstadoVacio.jsx'
import { obtenerMisPedidos } from '../services/orderService.js'
import { etiquetaMetodoPago } from '../utils/constantes.js'
import { formatoFecha, formatoMoneda } from '../utils/formato.js'

function MisPedidos() {
  const [pedidos, setPedidos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [recarga, setRecarga] = useState(0)

  // Reintentar: marca 'cargando' y cambia 'recarga' para que el useEffect vuelva a consultar
  function recargar() {
    setCargando(true)
    setError('')
    setRecarga((n) => n + 1)
  }

  useEffect(() => {
    let activo = true

    obtenerMisPedidos()
      .then((datos) => {
        if (activo) setPedidos(datos)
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

  return (
    <section>
      <h2 className="titulo-pagina">Mis pedidos</h2>

      {cargando && <MensajeEstado texto="Cargando tus pedidos..." />}
      {!cargando && error && <MensajeError mensaje={error} onReintentar={recargar} />}
      {!cargando && !error && pedidos.length === 0 && (
        <EstadoVacio icono="📦" titulo="Aún no tienes pedidos" texto="Cuando compres algo, aparecerá aquí.">
          <Link to="/" className="boton-principal">Ir al catálogo</Link>
        </EstadoVacio>
      )}
      {!cargando && !error && pedidos.length > 0 && (
        <div className="lista-pedidos">
          {pedidos.map((pedido) => (
            <Link to={`/mis-pedidos/${pedido.id}`} key={pedido.id} className="pedido-fila tarjeta">
              <div>
                <strong>{pedido.folio}</strong>
                <span className="texto-suave">{formatoFecha(pedido.fecha)}</span>
              </div>
              <div>
                <span className="texto-suave">
                  {pedido.totalArticulos} artículo{pedido.totalArticulos !== 1 && 's'} · {etiquetaMetodoPago(pedido.metodoPago)}
                </span>
                <strong>{formatoMoneda(pedido.total)}</strong>
              </div>
              <EstadoBadge estado={pedido.estado} />
            </Link>
          ))}
        </div>
      )}
    </section>
  )
}

export default MisPedidos
