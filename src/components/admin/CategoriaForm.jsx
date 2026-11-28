import { useState } from 'react'
import CampoFormulario from '../CampoFormulario.jsx'
import { hayErrores, validarCategoria } from '../../utils/validaciones.js'

// Formulario de categoría del administrador (crear y editar)
function CategoriaForm({ inicial, onGuardar, onCancelar }) {
  const [form, setForm] = useState({
    nombre: inicial?.nombre ?? '',
    descripcion: inicial?.descripcion ?? '',
    activa: inicial?.activa ?? true,
  })
  const [errores, setErrores] = useState({})
  const [errorGeneral, setErrorGeneral] = useState('')
  const [guardando, setGuardando] = useState(false)

  function cambiar(evento) {
    const { name, value, type, checked } = evento.target
    setForm((actual) => ({ ...actual, [name]: type === 'checkbox' ? checked : value }))
    setErrores((actual) => ({ ...actual, [name]: undefined }))
  }

  async function enviar(evento) {
    evento.preventDefault()
    const encontrados = validarCategoria(form)
    setErrores(encontrados)
    if (hayErrores(encontrados)) return

    setGuardando(true)
    setErrorGeneral('')
    try {
      await onGuardar(form)
    } catch (error) {
      setErrorGeneral(error.message)
      setErrores(error.errores ?? {})
    } finally {
      setGuardando(false)
    }
  }

  return (
    <form className="formulario" onSubmit={enviar} noValidate>
      {errorGeneral && <p className="alerta alerta-error">{errorGeneral}</p>}
      <CampoFormulario etiqueta="Nombre" nombre="nombre" valor={form.nombre} onChange={cambiar} error={errores.nombre} requerido />
      <CampoFormulario etiqueta="Descripción" nombre="descripcion" tipo="textarea" valor={form.descripcion} onChange={cambiar} error={errores.descripcion} />
      <CampoFormulario etiqueta="Categoría activa" nombre="activa" tipo="checkbox" valor={form.activa} onChange={cambiar} />
      <div className="acciones-form">
        <button type="button" className="boton-secundario" onClick={onCancelar} disabled={guardando}>Cancelar</button>
        <button type="submit" className="boton-principal" disabled={guardando}>{guardando ? 'Guardando...' : 'Guardar'}</button>
      </div>
    </form>
  )
}

export default CategoriaForm
