// Input controlado de búsqueda. El texto vive en el padre
function BarraBusqueda({ valor, onChange, placeholder = 'Buscar producto...' }) {
  return (
    <div className="buscador">
      <input type="search" placeholder={placeholder} value={valor} onChange={(e) => onChange(e.target.value)} aria-label="Buscar" />
    </div>
  )
}

export default BarraBusqueda
