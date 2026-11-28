import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import CampoFormulario from '../components/CampoFormulario.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { hayErrores, validarLogin } from '../utils/validaciones.js'

function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ email: '', password: '' })
  const [errores, setErrores] = useState({})
  const [errorGeneral, setErrorGeneral] = useState('')
  const [enviando, setEnviando] = useState(false)

  const aviso = location.state?.mensaje

  function cambiar(evento) {
    const { name, value } = evento.target
    setForm((actual) => ({ ...actual, [name]: value }))
    setErrores((actual) => ({ ...actual, [name]: undefined }))
  }

  async function enviar(evento) {
    evento.preventDefault()
    const encontrados = validarLogin(form)
    setErrores(encontrados)
    if (hayErrores(encontrados)) return

    setEnviando(true)
    setErrorGeneral('')
    try {
      const usuario = await login(form.email, form.password)
      const destino = usuario.rol === 'Administrador' ? '/admin' : location.state?.desde ?? '/'
      navigate(destino, { replace: true })
    } catch (error) {
      setErrorGeneral(error.message)
      setEnviando(false)
    }
  }

  return (
    <section className="auth">
      <form className="auth-tarjeta tarjeta" onSubmit={enviar} noValidate>
        <h2>Iniciar sesión</h2>
        <p className="texto-suave">Bienvenido de vuelta a TechZone</p>
        {aviso && <p className="alerta alerta-info">{aviso}</p>}
        {errorGeneral && <p className="alerta alerta-error">{errorGeneral}</p>}

        <CampoFormulario etiqueta="Correo electrónico" nombre="email" tipo="email" valor={form.email} onChange={cambiar} error={errores.email} autoComplete="email" placeholder="tu@correo.com" />
        <CampoFormulario etiqueta="Contraseña" nombre="password" tipo="password" valor={form.password} onChange={cambiar} error={errores.password} autoComplete="current-password" />

        <button type="submit" className="boton-principal boton-bloque" disabled={enviando}>
          {enviando ? 'Entrando...' : 'Iniciar sesión'}
        </button>
        <p className="auth-pie">¿No tienes cuenta? <Link to="/registro" state={location.state}>Regístrate</Link></p>
      </form>
    </section>
  )
}

export default Login
