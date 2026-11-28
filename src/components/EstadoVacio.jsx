// Mensaje cuando no hay datos (carrito vacío, sin pedidos, etc.)
function EstadoVacio({ icono = '📭', titulo, texto, children }) {
  return (
    <div className="estado-vacio">
      <span className="estado-vacio-icono">{icono}</span>
      <h3>{titulo}</h3>
      {texto && <p>{texto}</p>}
      {children}
    </div>
  )
}

export default EstadoVacio
