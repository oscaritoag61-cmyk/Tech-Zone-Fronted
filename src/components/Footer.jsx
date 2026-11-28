function Footer() {
  const anioActual = new Date().getFullYear()

  return (
    <footer className="pie-de-pagina">
      <p>© {anioActual} TechZone. Envío gratis en compras desde $999.</p>
      <p>Proyecto Final Full Stack · Universidad La Salle Bajío</p>
    </footer>
  )
}

export default Footer
