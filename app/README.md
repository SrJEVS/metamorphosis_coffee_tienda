# Metamorphosis Specialty Coffee

Aplicación de Next.js con App Router, TypeScript, CSS y GSAP. Usá Node 22.18 o superior.

```powershell
npm ci
npm run dev
```

Abrí [localhost:3000](http://localhost:3000). Corré `npm test` para probar la lógica, `npm run check` para revisar los tipos y `npm run build` para preparar una compilación de producción. Para correr esa compilación usá `npm start`.

## Editar el sitio

- El catálogo y el empaque se editan en `src/data/cafes.ts`. Completá los datos de cada lote y usá `foto` y `fotoReverso` para reemplazar el mockup frontal o trasero por una foto. Guardá las fotos en `public/images/productos`.
- Los artículos, tallas, colores e imágenes de merch están en `src/data/merch.ts`. Las fotos de muestra están en `public/images`. Cambiá las rutas en los archivos de datos al incorporar fotos reales.
- Los textos editables y las reseñas visibles están en `src/data`. Reemplazá los textos y fotos de muestra con material autorizado. El formulario de reseñas guarda un borrador en el navegador. La recepción y publicación centralizadas están pendientes.
- Los colores salen de `../docs/colores.json`. Las fuentes Baskervville y Source Sans 3 se sirven desde el sitio con Fontsource. Las variantes del logo están en `public/brand`.

## Pedido y contacto

Copiá `.env.example` a `.env.local` y configurá los canales oficiales. Reiniciá el servidor después de cambiarlos. En producción, definí las variables antes de compilar.

- `WHATSAPP_NUMERO` recibe el número costarricense con prefijo `506`. El pedido arma el mensaje con las variantes, cantidades, subtotal y método de pago. La persona compradora confirma el envío del mensaje en WhatsApp.
- `CONTACTO_CORREO` habilita un borrador en la aplicación de correo. `INSTAGRAM_URL` agrega el enlace al perfil oficial.
- La tienda coordina costos de envío, pagos y entregas recurrentes por WhatsApp. Los métodos de pago se muestran en el resumen.

Revisá [los datos comerciales pendientes](../docs/PENDIENTES.md) antes de usar la tienda con clientes.

## GitHub Pages

El workflow publica una demostración estática al actualizar la rama `main`. En GitHub Pages, la fuente de publicación es **GitHub Actions**. La compilación toma la ruta base de Pages y publica `app/out`. Los canales comerciales quedan desactivados en esa demostración.

Para comprobar la exportación en PowerShell desde `app`:

```powershell
$env:GITHUB_PAGES_EXPORT = '1'
$env:PAGES_BASE_PATH = '/metamorphosis_coffee_tienda'
npm run build
```
