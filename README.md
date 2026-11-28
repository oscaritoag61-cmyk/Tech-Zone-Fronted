# TechZone — Frontend (React + Vite)

Tienda en línea que consume la **TechZone API**. Está hecha sobre la misma base que la práctica *Tech Store* (MY-FIRST-REACT):
mismo `package.json`, `eslint.config.js`, `App.css`/`index.css`, servicios con `fetch` y componentes `function` + `export default`.
Ningún dato está fijo en el código: todo viene de la API.

## Correr en local
```bash
npm install
cp .env.example .env    # VITE_API_URL=http://localhost:5106/api
npm run dev             # http://localhost:5173
npm run lint            # ESLint sin errores
```

## Estructura
```
src/
├── components/        Componentes reutilizables (admin/ para el panel)
├── context/           AuthContext (sesión), CartContext (carrito), ToastContext (avisos)
├── pages/             Una página por ruta (admin/ para el administrador)
├── services/          TODAS las peticiones con fetch + async/await (api.js tiene la URL del .env)
├── utils/             Formatos, validaciones y constantes de negocio
├── App.jsx            Rutas con React Router
├── App.css            Estilos (misma paleta que Tech Store)
└── main.jsx           Providers: Router, Toast, Auth, Cart
```

## Componentes
| Componente | Qué hace |
|---|---|
| `Layout` | Header + página actual (`<Outlet />`) + Footer |
| `Header` | Logo, menú según el rol, botón del carrito con contador, menú ☰ en celular |
| `Footer` / `Hero` | Pie de página y presentación del catálogo |
| `ProductList` / `ProductCard` | Lista y tarjeta de producto (imagen, precio, stock, etiqueta "Agotado"/"Últimas") |
| `BotonAgregarCarrito` | Agrega al carrito; manda a login si no hay sesión; se deshabilita sin stock |
| `FiltroCategorias` / `BarraBusqueda` | Filtro por categoría y búsqueda por nombre |
| `SelectorCantidad` | − / + respetando el stock |
| `CartItem` | Renglón del carrito |
| `ResumenCompra` | Subtotal, envío y total |
| `FormularioDireccion` / `DireccionCard` | Crear/editar direcciones; tarjeta con acciones o seleccionable |
| `EstadoBadge` | Etiqueta de color con el estado del pedido |
| `CampoFormulario` | Input/select/textarea/checkbox controlado con su error |
| `Modal` | Ventana para los formularios (direcciones, productos, categorías) |
| `MensajeEstado` / `MensajeError` / `EstadoVacio` | Carga, error (con Reintentar) y sin datos |
| `ImagenProducto` | Imagen del producto |
| `RutaProtegida` / `RutaInvitado` | Protegen rutas de cliente/admin y ocultan login si ya hay sesión |
| `admin/AdminLayout` · `admin/TarjetaEstadistica` · `admin/ProductoForm` · `admin/CategoriaForm` | Panel del administrador |

## Rutas
| Ruta | Acceso |
|---|---|
| `/` · `/producto/:id` | Público |
| `/login` · `/registro` | Solo sin sesión |
| `/carrito` · `/checkout` · `/mis-pedidos` · `/mis-pedidos/:id` · `/direcciones` · `/perfil` | Cliente con sesión |
| `/admin` · `/admin/pedidos` · `/admin/productos` · `/admin/categorias` | Solo Administrador |
| `*` | 404 |

## Consumo de la API
- **Token:** se guarda en `localStorage` (`techzone_token`) junto con el usuario; por eso la sesión sigue al recargar. Al abrir la app, `AuthContext` lo valida con `GET /auth/perfil`.
- **Envío:** la función `peticion()` de `services/api.js` agrega `Authorization: Bearer <token>` a cada `fetch`.
- **Errores:** si la respuesta no es correcta, `peticion()` lanza un `Error` con un mensaje en español (y `errores` por campo en validaciones). Las páginas lo muestran con `MensajeError` + botón Reintentar; los formularios pintan cada error en su campo. Un 401 con sesión activa cierra la sesión.
- **Carga:** cada página usa el patrón de Tech Store: `useEffect` + `let activo = true` + estados `cargando` / `error`.

## Publicar en Vercel
Importar el repo (framework Vite) → variable `VITE_API_URL = https://<tu-api>.onrender.com/api` → Deploy. `vercel.json` hace que React Router funcione al recargar.
