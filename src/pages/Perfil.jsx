import { useEffect, useState } from 'react'
import CampoFormulario from '../components/CampoFormulario.jsx'
import MensajeEstado from '../components/MensajeEstado.jsx'
import MensajeError from '../components/MensajeError.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { actualizarPerfil, obtenerPerfil } from '../services/authService.js'
import { hayErrores, validarPerfil } from '../utils/validaciones.js'

function datosEditables(perfil) {
  return { nombre: perfil.nombre, apellidos: perfil.apellidos, telefono: perfil.telefono }
}

function Perfil() {
  const { actualizarUsuario } = useAuth()
  const mostrarAviso = useToast()
  const [perfil, setPerfil] = useState(null)
  const [form, setForm] = useState(null)
  const [errores, setErrores] = useState({})
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [recarga, setRecarga] = useState(0)
  const [guardando, setGuardando] = useState(false)

  // Reintentar: marca 'cargando' y cambia 'recarga' para que el useEffect vuelva a consultar
  function recargar() {
    setCargando(true)
    setError('')
    setRecarga((n) => n + 1)
  }

  useEffect(() => {
    let activo = true

    obtenerPerfil()
      .then((datos) => {
        if (!activo) return
        setPerfil(datos)
        setForm(datosEditables(datos))
      })
      .catch((e) => {
        if (activo) setError(e.message)
      })
      .finally(() => {
        if (activo) setCargando(false)
      })

    return () => {
      activo = false
    }
  }, [recarga])

  function cambiar(evento) {
    const { name, value } = evento.target
    const valor = name === 'telefono' ? value.replace(/\D/g, '').slice(0, 10) : value
    setForm((actual) => ({ ...actual, [name]: valor }))
    setErrores((actual) => ({ ...actual, [name]: undefined }))
  }

  async function guardar(evento) {
    evento.preventDefault()
    const encontrados = validarPerfil(form)
    setErrores(encontrados)
    if (hayErrores(encontrados)) return

    setGuardando(true)
    try {
      const actualizado = await actualizarPerfil(form)
      setPerfil(actualizado)
      setForm(datosEditables(actualizado))
      actualizarUsuario(actualizado) // el Header se actualiza solo (estado global)
      mostrarAviso('Perfil actualizado')
    } catch (e) {
      setErrores(e.errores ?? {})
      mostrarAviso(e.message, 'error')
    } finally {
      setGuardando(false)
    }
  }

  if (cargando) return <MensajeEstado texto="Cargando perfil..." />
  if (error) return <MensajeError mensaje={error} onReintentar={recargar} />

  const huboCambios =
    form.nombre !== perfil.nombre || form.apellidos !== perfil.apellidos || form.telefono !== perfil.telefono

  return (
    <section className="pagina-angosta">
      <h2 className="titulo-pagina">Mi perfil</h2>

      <form className="tarjeta formulario" onSubmit={guardar} noValidate>
        <h3>Datos personales</h3>
        <div className="grid-form">
          <CampoFormulario etiqueta="Nombre" nombre="nombre" valor={form.nombre} onChange={cambiar} error={errores.nombre} requerido />
          <CampoFormulario etiqueta="Apellidos" nombre="apellidos" valor={form.apellidos} onChange={cambiar} error={errores.apellidos} requerido />
          <CampoFormulario etiqueta="Correo electrónico" nombre="email" valor={perfil.email} disabled ayuda="El correo no se puede cambiar" />
          <CampoFormulario etiqueta="Teléfono" nombre="telefono" tipo="tel" valor={form.telefono} onChange={cambiar} error={errores.telefono} requerido />
        </div>
        <div className="acciones-form">
          <button type="submit" className="boton-principal" disabled={!huboCambios || guardando}>
            {guardando ? 'Guardando...' : 'Guardar cambios'}
          </button>
        </div>
      </form>
    </section>
  )
}

export default Perfil
