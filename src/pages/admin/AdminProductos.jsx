import { useEffect, useState } from 'react'
import ProductoForm from '../../components/admin/ProductoForm.jsx'
import Modal from '../../components/Modal.jsx'
import ImagenProducto from '../../components/ImagenProducto.jsx'
import MensajeEstado from '../../components/MensajeEstado.jsx'
import MensajeError from '../../components/MensajeError.jsx'
import EstadoVacio from '../../components/EstadoVacio.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { crearProducto, desactivarProducto, editarProducto, obtenerProductos } from '../../services/productService.js'
import { obtenerCategorias } from '../../services/categoryService.js'
import { formatoMoneda } from '../../utils/formato.js'
import { STOCK_BAJO } from '../../utils/constantes.js'

function AdminProductos() {
  const mostrarAviso = useToast()
  const [productos, setProductos] = useState([])
  const [categorias, setCategorias] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [recarga, setRecarga] = useState(0)
  const [editando, setEditando] = useState(null) // null = cerrado, {} = nuevo, producto = editar

  // Reintentar: marca 'cargando' y cambia 'recarga' para que el useEffect vuelva a consultar
  function recargar() {
    setCargando(true)
    setError('')
    setRecarga((n) => n + 1)
  }

  useEffect(() => {
    let activo = true

    // Productos (incluye inactivos) y categorías al mismo tiempo
    Promise.all([obtenerProductos({ incluirInactivos: true }), obtenerCategorias(true)])
      .then(([listaProductos, listaCategorias]) => {
        if (!activo) return
        setProductos(listaProductos)
        setCategorias(listaCategorias)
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

  async function guardar(datos) {
    if (editando.id) {
      const actualizado = await editarProducto(editando.id, datos)
      setProductos((actual) => actual.map((p) => (p.id === actualizado.id ? actualizado : p)))
      mostrarAviso('Producto actualizado')
    } else {
      const nuevo = await crearProducto(datos)
      setProductos((actual) => [nuevo, ...actual])
      mostrarAviso('Producto creado')
    }
    setEditando(null)
  }

  async function desactivar(producto) {
    if (!window.confirm(`¿Desactivar "${producto.nombre}"? Ya no se mostrará en la tienda.`)) return
    try {
      await desactivarProducto(producto.id)
      setProductos((actual) => actual.map((p) => (p.id === producto.id ? { ...p, activo: false } : p)))
      mostrarAviso('Producto desactivado')
    } catch (e) {
      mostrarAviso(e.message, 'error')
    }
  }

  return (
    <>
      <div className="encabezado-seccion">
        <h2 className="titulo-pagina">Productos</h2>
        <button type="button" className="boton-principal" onClick={() => setEditando({})} disabled={categorias.length === 0}>
          + Nuevo producto
        </button>
      </div>

      {cargando && <MensajeEstado texto="Cargando productos..." />}
      {!cargando && error && <MensajeError mensaje={error} onReintentar={recargar} />}
      {!cargando && !error && productos.length === 0 && (
        <EstadoVacio icono="🏷️" titulo="No hay productos" texto="Crea el primer producto de la tienda." />
      )}
      {!cargando && !error && productos.length > 0 && (
        <div className="tarjeta tabla-scroll">
          <table className="tabla">
            <thead>
              <tr><th>Producto</th><th className="ocultar-movil">Categoría</th><th>Precio</th><th>Stock</th><th className="ocultar-movil">Estado</th><th>Acciones</th></tr>
            </thead>
            <tbody>
              {productos.map((producto) => (
                <tr key={producto.id} className={!producto.activo ? 'fila-inactiva' : ''}>
                  <td>
                    <div className="celda-producto">
                      <ImagenProducto src={producto.imagenUrl} alt={producto.nombre} />
                      <strong>{producto.nombre}</strong>
                    </div>
                  </td>
                  <td className="ocultar-movil">{producto.categoriaNombre}</td>
                  <td>{formatoMoneda(producto.precio)}</td>
                  <td className={producto.stock === 0 ? 'texto-error' : producto.stock <= STOCK_BAJO ? 'texto-alerta' : ''}>{producto.stock}</td>
                  <td className="ocultar-movil">
                    <span className={`badge ${producto.activo ? 'badge-entregado' : 'badge-cancelado'}`}>{producto.activo ? 'Activo' : 'Inactivo'}</span>
                  </td>
                  <td className="acciones-tabla">
                    <button type="button" className="boton-secundario boton-chico" onClick={() => setEditando(producto)}>Editar</button>
                    <button type="button" className="boton-eliminar" onClick={() => desactivar(producto)} disabled={!producto.activo}>Desactivar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal abierto={Boolean(editando)} titulo={editando?.id ? 'Editar producto' : 'Nuevo producto'} onCerrar={() => setEditando(null)} ancho={640}>
        {editando && <ProductoForm inicial={editando.id ? editando : null} categorias={categorias} onGuardar={guardar} onCancelar={() => setEditando(null)} />}
      </Modal>
    </>
  )
}

export default AdminProductos
