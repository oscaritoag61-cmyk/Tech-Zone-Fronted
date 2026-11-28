import { useState } from 'react'
import CampoFormulario from '../CampoFormulario.jsx'
import { hayErrores, validarProducto } from '../../utils/validaciones.js'

const PRODUCTO_VACIO = { nombre: '', descripcion: '', precio: '', stock: '', imagenUrl: '', categoriaId: '', activo: true }

function convertirAFormulario(producto) {
  if (!producto) return PRODUCTO_VACIO
  return {
    nombre: producto.nombre,
    descripcion: producto.descripcion,
    precio: String(producto.precio),
    stock: String(producto.stock),
    imagenUrl: producto.imagenUrl,
    categoriaId: String(producto.categoriaId),
    activo: producto.activo,
  }
}

// Formulario de producto del administrador (crear y editar)
function ProductoForm({ inicial, categorias, onGuardar, onCancelar }) {
  const [form, setForm] = useState(() => convertirAFormulario(inicial))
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
    const encontrados = validarProducto(form)
    setErrores(encontrados)
    if (hayErrores(encontrados)) return

    setGuardando(true)
    setErrorGeneral('')
    try {
      await onGuardar({
        ...form,
        nombre: form.nombre.trim(),
        imagenUrl: form.imagenUrl.trim(),
        precio: Number(form.precio),
        stock: Number(form.stock),
        categoriaId: Number(form.categoriaId),
      })
    } catch (error) {
      setErrorGeneral(error.message)
      setErrores(error.errores ?? {})
    } finally {
      setGuardando(false)
    }
  }

  const opcionesCategoria = [
    { valor: '', etiqueta: 'Selecciona una categoría' },
    ...categorias.map((c) => ({ valor: String(c.id), etiqueta: c.nombre + (c.activa ? '' : ' (inactiva)') })),
  ]

  return (
    <form className="formulario" onSubmit={enviar} noValidate>
      {errorGeneral && <p className="alerta alerta-error">{errorGeneral}</p>}
      <div className="grid-form">
        <CampoFormulario etiqueta="Nombre" nombre="nombre" valor={form.nombre} onChange={cambiar} error={errores.nombre} requerido className="ancho-completo" />
        <CampoFormulario etiqueta="Descripción" nombre="descripcion" tipo="textarea" valor={form.descripcion} onChange={cambiar} error={errores.descripcion} className="ancho-completo" />
        <CampoFormulario etiqueta="Precio (MXN)" nombre="precio" tipo="number" min="0.01" step="0.01" valor={form.precio} onChange={cambiar} error={errores.precio} requerido />
        <CampoFormulario etiqueta="Stock" nombre="stock" tipo="number" min="1" step="1" valor={form.stock} onChange={cambiar} error={errores.stock} requerido />
        <CampoFormulario etiqueta="Categoría" nombre="categoriaId" tipo="select" opciones={opcionesCategoria} valor={form.categoriaId} onChange={cambiar} error={errores.categoriaId} requerido className="ancho-completo" />
        <CampoFormulario etiqueta="URL de la imagen" nombre="imagenUrl" tipo="url" valor={form.imagenUrl} onChange={cambiar} error={errores.imagenUrl} requerido placeholder="https://..." className="ancho-completo" />
        <CampoFormulario etiqueta="Producto activo (visible en la tienda)" nombre="activo" tipo="checkbox" valor={form.activo} onChange={cambiar} className="ancho-completo" />
      </div>
      <div className="acciones-form">
        <button type="button" className="boton-secundario" onClick={onCancelar} disabled={guardando}>Cancelar</button>
        <button type="submit" className="boton-principal" disabled={guardando}>{guardando ? 'Guardando...' : 'Guardar producto'}</button>
      </div>
    </form>
  )
}

export default ProductoForm
