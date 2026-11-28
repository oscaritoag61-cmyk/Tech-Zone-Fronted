import { useEffect, useState } from 'react'
import CategoriaForm from '../../components/admin/CategoriaForm.jsx'
import Modal from '../../components/Modal.jsx'
import MensajeEstado from '../../components/MensajeEstado.jsx'
import MensajeError from '../../components/MensajeError.jsx'
import EstadoVacio from '../../components/EstadoVacio.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { crearCategoria, desactivarCategoria, editarCategoria, obtenerCategorias } from '../../services/categoryService.js'

function AdminCategorias() {
  const mostrarAviso = useToast()
  const [categorias, setCategorias] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [recarga, setRecarga] = useState(0)
  const [editando, setEditando] = useState(null)

  // Reintentar: marca 'cargando' y cambia 'recarga' para que el useEffect vuelva a consultar
  function recargar() {
    setCargando(true)
    setError('')
    setRecarga((n) => n + 1)
  }

  useEffect(() => {
    let activo = true

    obtenerCategorias(true)
      .then((datos) => {
        if (activo) setCategorias(datos)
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

  async function guardar(form) {
    if (editando.id) {
      const actualizada = await editarCategoria(editando.id, form)
      setCategorias((actual) => actual.map((c) => (c.id === actualizada.id ? actualizada : c)))
      mostrarAviso('Categoría actualizada')
    } else {
      const nueva = await crearCategoria(form)
      setCategorias((actual) => [...actual, nueva].sort((a, b) => a.nombre.localeCompare(b.nombre)))
      mostrarAviso('Categoría creada')
    }
    setEditando(null)
  }

  async function desactivar(categoria) {
    if (!window.confirm(`¿Desactivar la categoría "${categoria.nombre}"?`)) return
    try {
      await desactivarCategoria(categoria.id)
      setCategorias((actual) => actual.map((c) => (c.id === categoria.id ? { ...c, activa: false } : c)))
      mostrarAviso('Categoría desactivada')
    } catch (e) {
      mostrarAviso(e.message, 'error')
    }
  }

  return (
    <>
      <div className="encabezado-seccion">
        <h2 className="titulo-pagina">Categorías</h2>
        <button type="button" className="boton-principal" onClick={() => setEditando({})}>+ Nueva categoría</button>
      </div>

      {cargando && <MensajeEstado texto="Cargando categorías..." />}
      {!cargando && error && <MensajeError mensaje={error} onReintentar={recargar} />}
      {!cargando && !error && categorias.length === 0 && (
        <EstadoVacio icono="🗂️" titulo="No hay categorías" texto="Crea la primera para empezar a cargar productos." />
      )}
      {!cargando && !error && categorias.length > 0 && (
        <div className="tarjeta tabla-scroll">
          <table className="tabla">
            <thead>
              <tr><th>Nombre</th><th className="ocultar-movil">Descripción</th><th className="ocultar-movil">Productos activos</th><th>Estado</th><th>Acciones</th></tr>
            </thead>
            <tbody>
              {categorias.map((categoria) => (
                <tr key={categoria.id} className={!categoria.activa ? 'fila-inactiva' : ''}>
                  <td><strong>{categoria.nombre}</strong></td>
                  <td className="texto-suave ocultar-movil">{categoria.descripcion || '—'}</td>
                  <td className="ocultar-movil">{categoria.totalProductos}</td>
                  <td>
                    <span className={`badge ${categoria.activa ? 'badge-entregado' : 'badge-cancelado'}`}>{categoria.activa ? 'Activa' : 'Inactiva'}</span>
                  </td>
                  <td className="acciones-tabla">
                    <button type="button" className="boton-secundario boton-chico" onClick={() => setEditando(categoria)}>Editar</button>
                    <button type="button" className="boton-eliminar" onClick={() => desactivar(categoria)} disabled={!categoria.activa}>Desactivar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal abierto={Boolean(editando)} titulo={editando?.id ? 'Editar categoría' : 'Nueva categoría'} onCerrar={() => setEditando(null)}>
        {editando && <CategoriaForm inicial={editando.id ? editando : null} onGuardar={guardar} onCancelar={() => setEditando(null)} />}
      </Modal>
    </>
  )
}

export default AdminCategorias
