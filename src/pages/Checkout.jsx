import { useEffect, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import DireccionCard from '../components/DireccionCard.jsx'
import FormularioDireccion from '../components/FormularioDireccion.jsx'
import ResumenCompra from '../components/ResumenCompra.jsx'
import MensajeEstado from '../components/MensajeEstado.jsx'
import MensajeError from '../components/MensajeError.jsx'
import { useCart } from '../context/CartContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { crearDireccion, obtenerDirecciones } from '../services/addressService.js'
import { crearPedido } from '../services/orderService.js'
import { METODOS_PAGO } from '../utils/constantes.js'
import { formatoMoneda } from '../utils/formato.js'
// Checkout: el cliente elige dirección y método de pago, y se crea el pedido.
function Checkout() {
  const { carrito, cargando: cargandoCarrito, limpiarCarrito, recargar: recargarCarrito } = useCart()
  const mostrarAviso = useToast()
  const navigate = useNavigate()

  const [direcciones, setDirecciones] = useState([])
  const [cargando, setCargando] = useState(true)
  const [errorCarga, setErrorCarga] = useState('')
  const [recarga, setRecarga] = useState(0)
  const [direccionId, setDireccionId] = useState(null)
  const [metodoPago, setMetodoPago] = useState('')
  const [nuevaDireccion, setNuevaDireccion] = useState(false)
  const [confirmando, setConfirmando] = useState(false)
  const [error, setError] = useState('')

  // Reintentar: marca 'cargando' y cambia 'recarga' para que el useEffect vuelva a consultar
  function recargar() {
    setCargando(true)
    setErrorCarga('')
    setRecarga((n) => n + 1)
  }

  useEffect(() => {
    let activo = true

    obtenerDirecciones()
      .then((datos) => {
        if (!activo) return
        setDirecciones(datos)
        // Selecciona la predeterminada (la API la manda primero)
        if (datos.length > 0) setDireccionId(datos[0].id)
      })
      .catch((e) => {
        if (activo) setErrorCarga(e.message)
      })
      .finally(() => {
        if (activo) setCargando(false)
      })

    return () => {
      activo = false
    }
  }, [recarga])

  async function guardarDireccion(form) {
    const creada = await crearDireccion(form)
    setDirecciones((actual) => [...actual, creada])
    setDireccionId(creada.id)
    setNuevaDireccion(false)
    mostrarAviso('Dirección guardada')
  }

  async function confirmar() {
    setConfirmando(true)
    setError('')
    try {
      const pedido = await crearPedido(direccionId, metodoPago)
      limpiarCarrito() // la API ya vació el carrito
      mostrarAviso(`¡Pedido ${pedido.folio} creado!`)
      navigate(`/mis-pedidos/${pedido.id}`, { replace: true })
    } catch (e) {
      setError(e.message)
      setConfirmando(false) // solo si falla; si sale bien ya estamos en la página del pedido
      recargarCarrito() // por si cambió el stock mientras tanto
    }
  }

  if (cargandoCarrito || cargando) return <MensajeEstado texto="Preparando tu compra..." />
  if (carrito.items.length === 0 && !confirmando) return <Navigate to="/carrito" replace />

  const hayNoDisponibles = carrito.items.some((item) => !item.disponible)
  const puedeConfirmar = direccionId && metodoPago && !hayNoDisponibles && !confirmando
  const sinDirecciones = direcciones.length === 0

  return (
    <section>
      <h2 className="titulo-pagina">Finalizar compra</h2>

      <div className="layout-compra">
        <div className="pasos">
          <div className="tarjeta paso">
            <h3><span className="paso-numero">1</span> Dirección de envío</h3>
            {errorCarga && <MensajeError mensaje={errorCarga} onReintentar={recargar} />}
            {!errorCarga && (sinDirecciones || nuevaDireccion) && (
              <>
                {sinDirecciones && <p className="texto-suave">Aún no tienes direcciones. Registra una para continuar.</p>}
                <FormularioDireccion onGuardar={guardarDireccion} onCancelar={sinDirecciones ? null : () => setNuevaDireccion(false)} textoBoton="Guardar y usar" />
              </>
            )}
            {!errorCarga && !sinDirecciones && !nuevaDireccion && (
              <>
                <div className="lista-direcciones">
                  {direcciones.map((direccion) => (
                    <DireccionCard
                      key={direccion.id}
                      direccion={direccion}
                      seleccionable
                      seleccionada={direccionId === direccion.id}
                      onSeleccionar={setDireccionId}
                    />
                  ))}
                </div>
                <button type="button" className="boton-secundario boton-chico" onClick={() => setNuevaDireccion(true)}>
                  + Agregar otra dirección
                </button>
              </>
            )}
          </div>

          <div className="tarjeta paso">
            <h3><span className="paso-numero">2</span> Método de pago <small className="texto-suave">(simulado)</small></h3>
            <div className="metodos-pago">
              {METODOS_PAGO.map((metodo) => (
                <label key={metodo.valor} className={`metodo-pago ${metodoPago === metodo.valor ? 'activo' : ''}`}>
                  <input type="radio" name="metodo" value={metodo.valor} checked={metodoPago === metodo.valor} onChange={() => setMetodoPago(metodo.valor)} />
                  <span className="metodo-icono">{metodo.icono}</span>
                  <span>
                    <strong>{metodo.etiqueta}</strong>
                    <small>{metodo.detalle}</small>
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <ResumenCompra subtotal={carrito.subtotal} costoEnvio={carrito.costoEnvio} total={carrito.total} articulos={carrito.totalArticulos}>
          {error && <p className="alerta alerta-error">{error}</p>}
          {!direccionId && <small className="texto-suave">• Selecciona una dirección</small>}
          {!metodoPago && <small className="texto-suave">• Selecciona un método de pago</small>}
          <button type="button" className="boton-principal boton-bloque" disabled={!puedeConfirmar} onClick={confirmar}>
            {confirmando ? 'Procesando pedido...' : `Confirmar pedido · ${formatoMoneda(carrito.total)}`}
          </button>
        </ResumenCompra>
      </div>
    </section>
  )
}

export default Checkout
