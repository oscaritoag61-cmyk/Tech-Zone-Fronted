import { useState } from 'react'
import CampoFormulario from './CampoFormulario.jsx'
import { hayErrores, validarDireccion } from '../utils/validaciones.js'

const DIRECCION_VACIA = {
  calle: '',
  numeroExterior: '',
  numeroInterior: '',
  colonia: '',
  ciudad: '',
  estado: '',
  codigoPostal: '',
  referencias: '',
  predeterminada: false,
}

// Formulario controlado de dirección (crear y editar). Se usa en Direcciones y en Checkout.
function FormularioDireccion({ inicial, onGuardar, onCancelar, textoBoton = 'Guardar dirección' }) {
  const [form, setForm] = useState({ ...DIRECCION_VACIA, ...inicial })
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
    const encontrados = validarDireccion(form)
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

  function campo(nombre, etiqueta, extra = {}) {
    return <CampoFormulario nombre={nombre} etiqueta={etiqueta} valor={form[nombre]} onChange={cambiar} error={errores[nombre]} {...extra} />
  }

  return (
    <form className="formulario" onSubmit={enviar} noValidate>
      {errorGeneral && <p className="alerta alerta-error">{errorGeneral}</p>}
      <div className="grid-form">
        {campo('calle', 'Calle', { requerido: true, className: 'ancho-completo', placeholder: 'Blvd. Adolfo López Mateos' })}
        {campo('numeroExterior', 'No. exterior', { requerido: true })}
        {campo('numeroInterior', 'No. interior', { placeholder: 'Opcional' })}
        {campo('colonia', 'Colonia', { requerido: true })}
        {campo('codigoPostal', 'Código postal', { requerido: true, inputMode: 'numeric', maxLength: 5 })}
        {campo('ciudad', 'Ciudad', { requerido: true })}
        {campo('estado', 'Estado', { requerido: true })}
        {campo('referencias', 'Referencias', { tipo: 'textarea', className: 'ancho-completo', placeholder: 'Entre calles, color de fachada...' })}
        {campo('predeterminada', 'Usar como dirección predeterminada', { tipo: 'checkbox', className: 'ancho-completo' })}
      </div>
      <div className="acciones-form">
        {onCancelar && <button type="button" className="boton-secundario" onClick={onCancelar} disabled={guardando}>Cancelar</button>}
        <button type="submit" className="boton-principal" disabled={guardando}>{guardando ? 'Guardando...' : textoBoton}</button>
      </div>
    </form>
  )
}

export default FormularioDireccion
