import { createContext, useContext, useState } from 'react'

// Avisos pequeños ("Producto agregado", "Pedido cancelado", etc.)
const ToastContext = createContext(null)
let siguienteId = 1

export function ToastProvider({ children }) {
  const [avisos, setAvisos] = useState([])

  function quitar(id) {
    setAvisos((actual) => actual.filter((aviso) => aviso.id !== id))
  }

  function mostrarAviso(mensaje, tipo = 'exito') {
    const id = siguienteId++
    setAvisos((actual) => [...actual, { id, mensaje, tipo }])
    setTimeout(() => quitar(id), 3500)
  }

  return (
    <ToastContext.Provider value={mostrarAviso}>
      {children}
      <div className="avisos">
        {avisos.map((aviso) => (
          <div key={aviso.id} className={`aviso aviso-${aviso.tipo}`} onClick={() => quitar(aviso.id)}>
            {aviso.tipo === 'error' ? '⚠️' : '✅'} {aviso.mensaje}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useToast() {
  return useContext(ToastContext)
}
