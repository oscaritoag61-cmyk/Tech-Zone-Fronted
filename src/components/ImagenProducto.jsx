// Imagen de un producto (se usa en el catálogo, carrito, pedidos y admin)
function ImagenProducto({ src, alt, className = '' }) {
  return <img className={className} src={src} alt={alt} />
}

export default ImagenProducto
