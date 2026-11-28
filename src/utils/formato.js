export function formatoMoneda(valor) {
  return Number(valor || 0).toLocaleString('es-MX', { style: 'currency', currency: 'MXN' })
}

export function formatoFecha(fechaIso) {
  return new Date(fechaIso).toLocaleString('es-MX', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function direccionEnTexto(d) {
  if (!d) return ''
  const interior = d.numeroInterior ? ` Int. ${d.numeroInterior}` : ''
  return `${d.calle} ${d.numeroExterior}${interior}, ${d.colonia}, ${d.ciudad}, ${d.estado}, C.P. ${d.codigoPostal}`
}
