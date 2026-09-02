# K-E-Y Studio

Tienda de moda front-end preparada para conectar con backend.

## Estructura

- `index.html`: experiencia publica y compra como invitado.
- `styles.css`: sistema visual principal.
- `script.js`: carrito, filtros, busqueda, favoritos y checkout demo.
- `src/data/products.js`: fuente de productos y adaptador temporal con `localStorage`.
- `src/auth/auth.js`: login opcional y sesion demo.
- `src/config/supabase.js`: configuracion publicable de Supabase y URL REST.
- `src/auth/auth.css`: interfaz animada del acceso.
- `admin/index.html`: panel de gestion de inventario.
- `admin/admin.js`: alta, edicion, preview y borrado de productos.
- `admin/admin.css`: estilos del panel interno.
- `supabase/schema.sql`: tabla `"Correos"`, RLS y trigger de perfiles.

## Uso local

Abre la tienda en `http://127.0.0.1:4173` con un servidor estatico. El panel esta en `http://127.0.0.1:4173/admin/`.

## Conexion backend

1. Ejecuta `supabase/schema.sql` en el SQL Editor de Supabase. El login y registro usan Supabase Auth en `/auth/v1/` y el trigger crea el perfil en `"Correos"`.
2. Sustituye la carga de `window.KEY_PRODUCTS` en `src/data/products.js` por `fetch(window.KEY_SUPABASE.restUrl + 'products')` usando la clave publicable.
3. En `admin/admin.js`, conecta el submit a `POST /api/products` y la edicion/borrado a `PUT`/`DELETE`.
4. Para fotos, reemplaza el campo URL por un uploader hacia S3, Cloudinary o el almacenamiento elegido.
5. Protege `/admin/` en el servidor con rol `admin`; la contraseña del menu es solo una barrera temporal de desarrollo y no debe usarse en producción.

La clave `sb_publishable_...` es apta para frontend. Nunca pongas una `service_role` key en estos archivos.

El frontend no envia contrasenas a `"Correos"`. `"id"` usa el UUID de `auth.users`, `"Fecha_registro"` usa `now()` y el resto de columnas respeta exactamente la estructura solicitada.
