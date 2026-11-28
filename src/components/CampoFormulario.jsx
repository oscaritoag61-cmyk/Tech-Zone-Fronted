// Input controlado reutilizable con etiqueta y mensaje de error.
// tipo: text | email | password | number | tel | url | select | textarea | checkbox
function CampoFormulario({ etiqueta, nombre, valor, onChange, error, tipo = 'text', opciones = [], ayuda, requerido, className = '', ...resto }) {
  const id = `campo-${nombre}`

  if (tipo === 'checkbox') {
    return (
      <label className={`campo-check ${className}`} htmlFor={id}>
        <input id={id} type="checkbox" name={nombre} checked={Boolean(valor)} onChange={onChange} {...resto} />
        <span>{etiqueta}</span>
      </label>
    )
  }

  const propiedades = {
    id,
    name: nombre,
    value: valor ?? '',
    onChange,
    className: error ? 'con-error' : '',
    ...resto,
  }

  return (
    <div className={`campo ${className}`}>
      <label htmlFor={id}>
        {etiqueta} {requerido && <span className="requerido">*</span>}
      </label>

      {tipo === 'select' && (
        <select {...propiedades}>
          {opciones.map((opcion) => (
            <option key={opcion.valor} value={opcion.valor}>{opcion.etiqueta}</option>
          ))}
        </select>
      )}
      {tipo === 'textarea' && <textarea rows={3} {...propiedades} />}
      {tipo !== 'select' && tipo !== 'textarea' && <input type={tipo} {...propiedades} />}

      {error && <small className="campo-error">{error}</small>}
      {!error && ayuda && <small className="campo-ayuda">{ayuda}</small>}
    </div>
  )
}

export default CampoFormulario
