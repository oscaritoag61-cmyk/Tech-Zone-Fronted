// Validaciones de los formularios ANTES de enviar a la API.
// Cada función recibe el formulario y regresa { campo: 'mensaje' }. Si está vacío, es válido.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const TELEFONO_RE = /^\d{10}$/
const CP_RE = /^\d{5}$/

function estaVacio(valor) {
  return !String(valor ?? '').trim()
}

export function validarRegistro(form) {
  const errores = {}
  if (estaVacio(form.nombre)) errores.nombre = 'El nombre es obligatorio'
  if (estaVacio(form.apellidos)) errores.apellidos = 'Los apellidos son obligatorios'
  if (estaVacio(form.email)) errores.email = 'El correo es obligatorio'
  else if (!EMAIL_RE.test(form.email.trim())) errores.email = 'Escribe un correo válido (ej. nombre@correo.com)'
  if (estaVacio(form.telefono)) errores.telefono = 'El teléfono es obligatorio'
  else if (!TELEFONO_RE.test(form.telefono)) errores.telefono = 'El teléfono debe tener 10 dígitos'
  if (estaVacio(form.password)) errores.password = 'La contraseña es obligatoria'
  else if (form.password.length < 6) errores.password = 'Mínimo 6 caracteres'
  if (estaVacio(form.confirmarPassword)) errores.confirmarPassword = 'Confirma tu contraseña'
  else if (form.password !== form.confirmarPassword) errores.confirmarPassword = 'Las contraseñas no coinciden'
  return errores
}

export function validarLogin(form) {
  const errores = {}
  if (estaVacio(form.email)) errores.email = 'El correo es obligatorio'
  else if (!EMAIL_RE.test(form.email.trim())) errores.email = 'Escribe un correo válido'
  if (estaVacio(form.password)) errores.password = 'La contraseña es obligatoria'
  return errores
}

export function validarPerfil(form) {
  const errores = {}
  if (estaVacio(form.nombre)) errores.nombre = 'El nombre es obligatorio'
  if (estaVacio(form.apellidos)) errores.apellidos = 'Los apellidos son obligatorios'
  if (!TELEFONO_RE.test(form.telefono ?? '')) errores.telefono = 'El teléfono debe tener 10 dígitos'
  return errores
}

export function validarDireccion(form) {
  const errores = {}
  if (estaVacio(form.calle)) errores.calle = 'La calle es obligatoria'
  if (estaVacio(form.numeroExterior)) errores.numeroExterior = 'El número exterior es obligatorio'
  if (estaVacio(form.colonia)) errores.colonia = 'La colonia es obligatoria'
  if (estaVacio(form.ciudad)) errores.ciudad = 'La ciudad es obligatoria'
  if (estaVacio(form.estado)) errores.estado = 'El estado es obligatorio'
  if (!CP_RE.test(form.codigoPostal ?? '')) errores.codigoPostal = 'El código postal debe tener 5 dígitos'
  return errores
}

export function validarProducto(form) {
  const errores = {}
  if (estaVacio(form.nombre)) errores.nombre = 'El nombre es obligatorio'
  if (estaVacio(form.precio)) errores.precio = 'El precio es obligatorio'
  else if (Number(form.precio) <= 0) errores.precio = 'El precio debe ser mayor a 0'
  if (estaVacio(form.stock)) errores.stock = 'El stock es obligatorio'
  else if (!Number.isInteger(Number(form.stock)) || Number(form.stock) <= 0) errores.stock = 'El stock debe ser un entero mayor a 0'
  if (!form.categoriaId) errores.categoriaId = 'Selecciona una categoría'
  if (estaVacio(form.imagenUrl)) errores.imagenUrl = 'La URL de la imagen es obligatoria'
  else if (!/^https?:\/\/.+/i.test(form.imagenUrl.trim())) errores.imagenUrl = 'Debe empezar con http:// o https://'
  return errores
}

export function validarCategoria(form) {
  const errores = {}
  if (estaVacio(form.nombre)) errores.nombre = 'El nombre es obligatorio'
  else if (form.nombre.trim().length < 3) errores.nombre = 'Mínimo 3 caracteres'
  return errores
}

export function hayErrores(errores) {
  return Object.keys(errores).length > 0
}
