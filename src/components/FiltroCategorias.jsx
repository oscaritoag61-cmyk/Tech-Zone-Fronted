// Botones de categorías. La categoría seleccionada vive en el padre (Catalogo): estado "levantado"
function FiltroCategorias({ categorias, seleccionada, onSeleccionar }) {
  return (
    <div className="categorias">
      <button type="button" className={!seleccionada ? 'activo' : ''} onClick={() => onSeleccionar(null)}>
        Todos
      </button>
      {categorias.map((categoria) => (
        <button
          type="button"
          key={categoria.id}
          className={seleccionada === categoria.id ? 'activo' : ''}
          onClick={() => onSeleccionar(categoria.id)}
        >
          {categoria.nombre} ({categoria.totalProductos})
        </button>
      ))}
    </div>
  )
}

export default FiltroCategorias
