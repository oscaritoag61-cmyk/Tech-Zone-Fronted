import { useEffect, useState } from 'react'
import Hero from '../components/Hero.jsx'
import ProductList from '../components/ProductList.jsx'
import FiltroCategorias from '../components/FiltroCategorias.jsx'
import BarraBusqueda from '../components/BarraBusqueda.jsx'
import MensajeEstado from '../components/MensajeEstado.jsx'
import MensajeError from '../components/MensajeError.jsx'
import EstadoVacio from '../components/EstadoVacio.jsx'
import { obtenerProductos } from '../services/productService.js'
import { obtenerCategorias } from '../services/categoryService.js'

function Catalogo() {
  const [productos, setProductos] = useState([])
  const [categorias, setCategorias] = useState([])
  // Estado "levantado": FiltroCategorias y BarraBusqueda lo cambian, la lista lo usa
  const [categoriaId, setCategoriaId] = useState(null)
  const [busqueda, setBusqueda] = useState('')
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [recarga, setRecarga] = useState(0)

  useEffect(() => {
    obtenerCategorias()
      .then(setCategorias)
      .catch(() => setCategorias([]))
  }, [])

  useEffect(() => {
    let activo = true

    obtenerProductos({ categoriaId, buscar: busqueda })
      .then((datos) => {
        if (activo) setProductos(datos)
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
  }, [categoriaId, busqueda, recarga])

  const nombreCategoria = categorias.find((c) => c.id === categoriaId)?.nombre

  // Al cambiar de categoría se marca "cargando" y el useEffect consulta la API
  function cambiarCategoria(id) {
    if (id === categoriaId) return
    setCargando(true)
    setError('')
    setCategoriaId(id)
  }

  // Cada vez que se escribe en el buscador se vuelve a consultar la API
  function cambiarBusqueda(texto) {
    setCargando(true)
    setError('')
    setBusqueda(texto)
  }

  function recargar() {
    setCargando(true)
    setError('')
    setRecarga((n) => n + 1)
  }

  function verTodo() {
    cambiarBusqueda('')
    cambiarCategoria(null)
  }

  return (
    <>
      <Hero />

      <section className="catalogo" id="productos">
        <div className="seccion-encabezado">
          <span className="etiqueta">Catálogo</span>
          <h2>{nombreCategoria ?? 'Todos los productos'}</h2>
          <p>Explora el catálogo y agrega tus productos favoritos al carrito.</p>
        </div>

        <BarraBusqueda valor={busqueda} onChange={cambiarBusqueda} />
        <FiltroCategorias categorias={categorias} seleccionada={categoriaId} onSeleccionar={cambiarCategoria} />

        {cargando && <MensajeEstado texto="Cargando productos..." />}
        {!cargando && error && <MensajeError mensaje={error} onReintentar={recargar} />}
        {!cargando && !error && productos.length === 0 && (
          <EstadoVacio icono="🔎" titulo="No encontramos productos" texto={busqueda ? `No hay resultados para "${busqueda}".` : 'Esta categoría aún no tiene productos.'}>
            <button type="button" className="boton-secundario" onClick={verTodo}>Ver todo el catálogo</button>
          </EstadoVacio>
        )}
        {!cargando && !error && productos.length > 0 && (
          <ProductList productos={productos} />
        )}
      </section>
    </>
  )
}

export default Catalogo
