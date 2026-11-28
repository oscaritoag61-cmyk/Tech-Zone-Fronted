import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ImagenProducto from '../components/ImagenProducto.jsx'
import BotonAgregarCarrito from '../components/BotonAgregarCarrito.jsx'
import SelectorCantidad from '../components/SelectorCantidad.jsx'
import MensajeEstado from '../components/MensajeEstado.jsx'
import MensajeError from '../components/MensajeError.jsx'
import EstadoVacio from '../components/EstadoVacio.jsx'
import { useCart } from '../context/CartContext.jsx'
import { obtenerProducto } from '../services/productService.js'
import { formatoMoneda } from '../utils/formato.js'
import { STOCK_BAJO } from '../utils/constantes.js'

function ProductoDetalle() {
  const { id } = useParams()
  const { cantidadEnCarrito } = useCart()
  const [producto, setProducto] = useState(null)
  const [cantidad, setCantidad] = useState(1)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const [recarga, setRecarga] = useState(0)

  useEffect(() => {
    let activo = true

    obtenerProducto(id)
      .then((datos) => {
        if (!activo) return
        setProducto(datos)
        setError(null)
      })
      .catch((e) => {
        if (activo) setError(e)
      })
      .finally(() => {
        if (activo) setCargando(false)
      })

    return () => {
      activo = false
    }
  }, [id, recarga])

  function recargar() {
    setCargando(true)
    setError(null)
    setRecarga((n) => n + 1)
  }

  // Si cambió el id en la URL y aún tenemos el producto anterior, seguimos "cargando"
  const productoDeOtraRuta = producto && String(producto.id) !== id && !error
  if (cargando || productoDeOtraRuta) return <MensajeEstado texto="Cargando producto..." />

  if (error?.status === 404) {
    return (
      <EstadoVacio icono="📦" titulo="Producto no encontrado" texto="Puede que ya no esté disponible.">
        <Link to="/" className="boton-principal">Volver al catálogo</Link>
      </EstadoVacio>
    )
  }
  if (error) return <MensajeError mensaje={error.message} onReintentar={recargar} />

  const enCarrito = cantidadEnCarrito(producto.id)
  const disponible = Math.max(producto.stock - enCarrito, 0)
  const cantidadValida = Math.min(cantidad, Math.max(disponible, 1))

  let claseStock = ''
  let textoStock = `✔ ${producto.stock} disponibles`
  if (producto.stock === 0) {
    claseStock = 'agotado'
    textoStock = '✖ Agotado'
  } else if (producto.stock <= STOCK_BAJO) {
    claseStock = 'bajo'
    textoStock = `⚠ Solo quedan ${producto.stock} unidades`
  }

  return (
    <section className="detalle-pagina">
      <Link to="/" className="volver">← Catálogo</Link>

      <div className="detalle">
        <div className="detalle-imagen tarjeta">
          <ImagenProducto src={producto.imagenUrl} alt={producto.nombre} />
        </div>

        <div className="detalle-info">
          <p className="product-categoria">{producto.categoriaNombre}</p>
          <h2>{producto.nombre}</h2>
          <p className="detalle-precio">{formatoMoneda(producto.precio)}</p>
          <p className="detalle-descripcion">{producto.descripcion}</p>
          <p className={`stock ${claseStock}`}>{textoStock}</p>
          {enCarrito > 0 && <p className="texto-suave">Ya tienes {enCarrito} en tu carrito.</p>}

          {disponible > 0 && (
            <div className="detalle-compra">
              <SelectorCantidad cantidad={cantidadValida} maximo={disponible} onCambiar={setCantidad} />
              <BotonAgregarCarrito producto={producto} cantidad={cantidadValida} onAgregado={() => setCantidad(1)} />
            </div>
          )}
          {disponible === 0 && producto.stock > 0 && (
            <p className="alerta alerta-info">Ya tienes en tu carrito todas las unidades disponibles.</p>
          )}
          {producto.stock === 0 && <button type="button" className="boton-principal" disabled>Agotado</button>}
        </div>
      </div>
    </section>
  )
}

export default ProductoDetalle
