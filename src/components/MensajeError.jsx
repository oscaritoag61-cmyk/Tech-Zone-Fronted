// Mensaje cuando falla la API, con botón para volver a intentar
function MensajeError({ mensaje, onReintentar }) {
  return (
    <div className="mensaje-error" role="alert">
      <span>⚠️ {mensaje}</span>
      {onReintentar && (
        <button type="button" onClick={onReintentar}>Reintentar</button>
      )}
    </div>
  )
}

export default MensajeError
