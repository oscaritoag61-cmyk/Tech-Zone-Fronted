import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="not-found">
      <span className="not-found-codigo">404</span>
      <h2>Página no encontrada</h2>
      <p className="texto-suave">La página que buscas no existe o fue movida.</p>
      <Link to="/" className="boton-principal">Volver al inicio</Link>
    </section>
  )
}

export default NotFound
