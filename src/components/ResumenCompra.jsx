import { formatoMoneda } from '../utils/formato.js'
import { ENVIO_GRATIS_DESDE } from '../utils/constantes.js'

// Caja de subtotal / envío / total (Carrito, Checkout y Detalle de pedido)
function ResumenCompra({ subtotal, costoEnvio, total, articulos, mostrarAvisoEnvio = true, children }) {
  const faltante = ENVIO_GRATIS_DESDE - subtotal
  const envioGratis = costoEnvio === 0 && subtotal > 0

  return (
    <aside className="resumen tarjeta">
      <h3>Resumen</h3>
      <div className="resumen-fila">
        <span>Subtotal{articulos != null && ` (${articulos} ${articulos === 1 ? 'artículo' : 'artículos'})`}</span>
        <span>{formatoMoneda(subtotal)}</span>
      </div>
      <div className="resumen-fila">
        <span>Envío</span>
        <span className={envioGratis ? 'texto-exito' : ''}>{envioGratis ? 'Gratis' : formatoMoneda(costoEnvio)}</span>
      </div>
      {mostrarAvisoEnvio && subtotal > 0 && faltante > 0 && (
        <p className="resumen-aviso">Agrega {formatoMoneda(faltante)} más para obtener envío gratis 🚚</p>
      )}
      <p className="cart-total">Total: {formatoMoneda(total)}</p>
      {children}
    </aside>
  )
}

export default ResumenCompra
