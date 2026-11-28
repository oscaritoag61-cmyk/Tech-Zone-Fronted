function Hero() {
  const etiqueta = 'Tienda de tecnología'
  const titulo = 'La tecnología que necesitas, al mejor precio'
  const descripcion = 'Laptops, smartphones, tablets y accesorios con envío gratis en compras desde $999.'

  return (
    <section className="presentacion">
      <span className="etiqueta">{etiqueta}</span>
      <h2>{titulo}</h2>
      <p>{descripcion}</p>
      <a href="#productos" className="boton-principal">Explorar productos</a>
    </section>
  )
}

export default Hero
