import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'

// Estructura común de todas las páginas: Header + página actual (<Outlet />) + Footer
function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="app">
      <Header />
      <main className="contenido-principal">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default Layout
