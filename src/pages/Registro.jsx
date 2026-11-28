import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import CampoFormulario from '../components/CampoFormulario.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { hayErrores, validarRegistro } from '../utils/validaciones.js'

const FORM_INICIAL = { nombre: '', apellidos: '', email: '', telefono: '', password: '', confirmarPassword: '' }

function Registro() {
  const { registro } = useAuth()
  const mostrarAviso = useToast()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState(FORM_INICIAL)
  const [errores, setErrores] = useState({})
  const [errorGeneral, setErrorGeneral] = useState('')
  const [enviando, setEnviando] = useState(false)

  function cambiar(evento) {
    const { name, value } = evento.target
    // El teléfono solo acepta dígitos (máximo 10)
    const valor = name === 'telefono' ? value.replace(/\D/g, '').slice(0, 10) : value
    setForm((actual) => ({ ...actual, [name]: valor }))
    setErrores((actual) => ({ ...actual, [name]: undefined }))
  }

  async function enviar(evento) {
    evento.preventDefault()
    const encontrados = validarRegistro(form)
    setErrores(encontrados)
    if (hayErrores(encontrados)) return

    setEnviando(true)
    setErrorGeneral('')
    try {
      const usuario = await registro(form)
      mostrarAviso(`¡Bienvenido, ${usuario.nombre}! Tu cuenta fue creada.`)
      navigate(location.state?.desde ?? '/', { replace: true })
    } catch (error) {
      setErrorGeneral(error.message)
      setErrores(error.errores ?? {})
      setEnviando(false)
    }
  }

  function campo(nombre, etiqueta, extra = {}) {
    return <CampoFormulario nombre={nombre} etiqueta={etiqueta} valor={form[nombre]} onChange={cambiar} error={errores[nombre]} requerido {...extra} />
  }

  return (
    <section className="auth">
      <form className="auth-tarjeta auth-ancha tarjeta" onSubmit={enviar} noValidate>
        <h2>Crear cuenta</h2>
        <p className="texto-suave">Regístrate para comprar y dar seguimiento a tus pedidos</p>
        {errorGeneral && <p className="alerta alerta-error">{errorGeneral}</p>}

        <div className="grid-form">
          {campo('nombre', 'Nombre', { autoComplete: 'given-name' })}
          {campo('apellidos', 'Apellidos', { autoComplete: 'family-name' })}
          {campo('email', 'Correo electrónico', { tipo: 'email', autoComplete: 'email', className: 'ancho-completo' })}
          {campo('telefono', 'Teléfono', { tipo: 'tel', inputMode: 'numeric', placeholder: '10 dígitos', className: 'ancho-completo' })}
          {campo('password', 'Contraseña', { tipo: 'password', autoComplete: 'new-password', ayuda: 'Mínimo 6 caracteres' })}
          {campo('confirmarPassword', 'Confirmar contraseña', { tipo: 'password', autoComplete: 'new-password' })}
        </div>

        <button type="submit" className="boton-principal boton-bloque" disabled={enviando}>
          {enviando ? 'Creando cuenta...' : 'Crear cuenta'}
        </button>
        <p className="auth-pie">¿Ya tienes cuenta? <Link to="/login" state={location.state}>Inicia sesión</Link></p>
      </form>
    </section>
  )
}

export default Registro
