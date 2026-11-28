import { Link } from 'react-router-dom'
import ImagenProducto from './ImagenProducto.jsx'
import BotonAgregarCarrito from './BotonAgregarCarrito.jsx'
import { formatoMoneda } from '../utils/formato.js'

function ProductCard({ producto }) {
  const { id, nombre, categoriaNombre, precio, imagenUrl, stock } = producto

  return (
    <article className="product-card">
      <Link to={`/producto/${id}`} className="product-imagen-contenedor">
        <ImagenProducto className="product-imagen" src={imagenUrl} alt={nombre} />
        {stock === 0 && <span className="product-etiqueta agotado">Agotado</span>}
      </Link>
      <Link to={`/producto/${id}`} className="product-nombre"><h3>{nombre}</h3></Link>
      <p className="product-categoria">{categoriaNombre}</p>
      <p className="product-precio">{formatoMoneda(precio)}</p>
      <p className="product-stock">Stock disponible: {stock}</p>
      <BotonAgregarCarrito producto={producto} />
    </article>
  )
}

export default ProductCard
