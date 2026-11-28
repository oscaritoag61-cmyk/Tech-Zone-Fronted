import ProductCard from './ProductCard.jsx'

function ProductList({ productos }) {
  return (
    <section className="product-list">
      {productos.map((producto) => (
        <ProductCard key={producto.id} producto={producto} />
      ))}
    </section>
  )
}

export default ProductList
