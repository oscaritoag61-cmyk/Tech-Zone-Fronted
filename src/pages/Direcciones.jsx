import { useEffect, useState } from 'react'
import DireccionCard from '../components/DireccionCard.jsx'
import FormularioDireccion from '../components/FormularioDireccion.jsx'
import Modal from '../components/Modal.jsx'
import MensajeEstado from '../components/MensajeEstado.jsx'
import MensajeError from '../components/MensajeError.jsx'
import EstadoVacio from '../components/EstadoVacio.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { crearDireccion, editarDireccion, eliminarDireccion, obtenerDirecciones } from '../services/addressService.js'

function Direcciones() {
  const mostrarAviso = useToast()
  const [direcciones, setDirecciones] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [recarga, setRecarga] = useState(0)
  const [editando, setEditando] = useState(null) // null = cerrado, {} = nueva, {...} = editar

  useEffect(() => {
    let activo = true

    obtenerDirecciones()
      .then((datos) => {
        if (activo) setDirecciones(datos)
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

  // Después de cada cambio se vuelve a consultar: la API decide cuál queda predeterminada
  function recargar() {
    setCargando(true)
    setError('')
    setRecarga((n) => n + 1)
  }

  async function guardar(form) {
    if (editando.id) {
      await editarDireccion(editando.id, form)
      mostrarAviso('Dirección actualizada')
    } else {
      await crearDireccion(form)
      mostrarAviso('Dirección agregada')
    }
    setEditando(null)
    recargar()
  }

  async function hacerPredeterminada(direccion) {
    try {
      await editarDireccion(direccion.id, { ...direccion, predeterminada: true })
      mostrarAviso('Dirección predeterminada actualizada')
      recargar()
    } catch (e) {
      mostrarAviso(e.message, 'error')
    }
  }

  async function eliminar(direccion) {
    if (!window.confirm(`¿Eliminar la dirección ${direccion.calle} ${direccion.numeroExterior}?`)) return
    try {
      await eliminarDireccion(direccion.id)
      mostrarAviso('Dirección eliminada')
      recargar()
    } catch (e) {
      mostrarAviso(e.message, 'error')
    }
  }

  return (
    <section>
      <div className="encabezado-seccion">
        <h2 className="titulo-pagina">Mis direcciones</h2>
        <button type="button" className="boton-principal" onClick={() => setEditando({})}>+ Nueva dirección</button>
      </div>

      {cargando && <MensajeEstado texto="Cargando direcciones..." />}
      {!cargando && error && <MensajeError mensaje={error} onReintentar={recargar} />}
      {!cargando && !error && direcciones.length === 0 && (
        <EstadoVacio icono="📍" titulo="No tienes direcciones registradas" texto="Agrega una para agilizar tus compras.">
          <button type="button" className="boton-principal" onClick={() => setEditando({})}>Agregar dirección</button>
        </EstadoVacio>
      )}
      {!cargando && !error && direcciones.length > 0 && (
        <div className="grid-direcciones">
          {direcciones.map((direccion) => (
            <DireccionCard
              key={direccion.id}
              direccion={direccion}
              onEditar={setEditando}
              onEliminar={eliminar}
              onPredeterminada={hacerPredeterminada}
            />
          ))}
        </div>
      )}

      <Modal abierto={Boolean(editando)} titulo={editando?.id ? 'Editar dirección' : 'Nueva dirección'} onCerrar={() => setEditando(null)}>
        {editando && <FormularioDireccion inicial={editando} onGuardar={guardar} onCancelar={() => setEditando(null)} />}
      </Modal>
    </section>
  )
}

export default Direcciones
