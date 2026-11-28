// Tarjeta de dirección. En Direcciones muestra acciones; en Checkout es seleccionable
function DireccionCard({ direccion, seleccionable, seleccionada, onSeleccionar, onEditar, onEliminar, onPredeterminada }) {
  const contenido = (
    <>
      <div className="direccion-titulo">
        <strong>
          {direccion.calle} {direccion.numeroExterior}
          {direccion.numeroInterior && ` Int. ${direccion.numeroInterior}`}
        </strong>
        {direccion.predeterminada && <span className="etiqueta etiqueta-chica">Predeterminada</span>}
      </div>
      <p>{direccion.colonia}, {direccion.ciudad}, {direccion.estado}</p>
      <p>C.P. {direccion.codigoPostal}</p>
      {direccion.referencias && <p className="texto-suave">Ref: {direccion.referencias}</p>}
    </>
  )

  if (seleccionable) {
    return (
      <label className={`direccion-card seleccionable ${seleccionada ? 'seleccionada' : ''}`}>
        <input type="radio" name="direccion" checked={seleccionada} onChange={() => onSeleccionar(direccion.id)} />
        <div>{contenido}</div>
      </label>
    )
  }

  return (
    <div className="direccion-card tarjeta">
      {contenido}
      <div className="direccion-acciones">
        <button type="button" className="boton-secundario boton-chico" onClick={() => onEditar(direccion)}>Editar</button>
        <button type="button" className="boton-secundario boton-chico" onClick={() => onPredeterminada(direccion)} disabled={direccion.predeterminada}>
          {direccion.predeterminada ? '★ Predeterminada' : '☆ Hacer predeterminada'}
        </button>
        <button type="button" className="boton-eliminar" onClick={() => onEliminar(direccion)}>Eliminar</button>
      </div>
    </div>
  )
}

export default DireccionCard
