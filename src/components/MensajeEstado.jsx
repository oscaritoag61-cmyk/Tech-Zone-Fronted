// Indicador de carga
function MensajeEstado({ texto = 'Cargando...' }) {
  return (
    <p className="mensaje-estado" role="status">
      <span className="spinner" /> {texto}
    </p>
  )
}

export default MensajeEstado
