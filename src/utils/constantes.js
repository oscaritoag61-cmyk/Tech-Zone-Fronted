// Reglas de negocio que el frontend refleja (quien las aplica de verdad es la API)
export const ENVIO_COSTO = 99
export const ENVIO_GRATIS_DESDE = 999
export const STOCK_BAJO = 5

export const ESTADOS_PEDIDO = ['Pendiente', 'Pagado', 'Enviado', 'Entregado', 'Cancelado']

// Flujo permitido de estados (igual que en la API)
export const SIGUIENTES_ESTADOS = {
  Pendiente: ['Pagado', 'Cancelado'],
  Pagado: ['Enviado', 'Cancelado'],
  Enviado: ['Entregado', 'Cancelado'],
  Entregado: [],
  Cancelado: [],
}

export const METODOS_PAGO = [
  { valor: 'Tarjeta', etiqueta: 'Tarjeta de crédito/débito', icono: '💳', detalle: 'Pago simulado' },
  { valor: 'Transferencia', etiqueta: 'Transferencia bancaria', icono: '🏦', detalle: 'Recibirás los datos por correo' },
  { valor: 'ContraEntrega', etiqueta: 'Pago contra entrega', icono: '📦', detalle: 'Pagas al recibir' },
]

export function etiquetaMetodoPago(valor) {
  return METODOS_PAGO.find((metodo) => metodo.valor === valor)?.etiqueta ?? valor
}
