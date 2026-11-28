function TarjetaEstadistica({ icono, titulo, valor, detalle }) {
  return (
    <div className="estadistica tarjeta">
      <span className="estadistica-icono">{icono}</span>
      <div>
        <span className="estadistica-titulo">{titulo}</span>
        <strong className="estadistica-valor">{valor}</strong>
        {detalle && <small className="texto-suave">{detalle}</small>}
      </div>
    </div>
  )
}

export default TarjetaEstadistica
