// Botones − cantidad + que no permiten bajar de 1 ni pasar del stock
function SelectorCantidad({ cantidad, maximo, onCambiar, deshabilitado }) {
  return (
    <div className="selector-cantidad">
      <button type="button" aria-label="Quitar uno" onClick={() => onCambiar(cantidad - 1)} disabled={deshabilitado || cantidad <= 1}>−</button>
      <span>{cantidad}</span>
      <button type="button" aria-label="Agregar uno" onClick={() => onCambiar(cantidad + 1)} disabled={deshabilitado || cantidad >= maximo}>+</button>
    </div>
  )
}

export default SelectorCantidad
