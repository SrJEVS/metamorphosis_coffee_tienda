# Metamorphosis · Specialty Coffee

Tienda web de café de especialidad de Costa Rica. Permite explorar cafés y artículos de marca, elegir variantes, armar un carrito y preparar un pedido para coordinarlo por WhatsApp. La página también presenta la historia de la marca y el recorrido del café desde la cereza hasta la taza.

[Ver demostración en GitHub Pages](https://srjevs.github.io/metamorphosis_coffee_tienda/)

## Explorar y preparar un pedido

El catálogo reúne cuatro cafés de muestra en las líneas Regular y Premium. Cada ficha muestra precio en colones, notas de cata, variedad, proceso y región. Se puede elegir café en grano o molido, cantidad y frecuencia: compra única, semanal, quincenal o mensual. Las bolsas son de 250 g. El catálogo de merch incluye camiseta, tote, medias y gorra, con tallas y colores según el artículo.

El carrito conserva las selecciones en este navegador. En **Tu pedido** se revisan las cantidades y el subtotal, se elige SINPE Móvil, transferencia o efectivo, y se prepara un mensaje para WhatsApp. La persona compradora debe enviarlo desde la conversación; el envío, el pago y las entregas recurrentes se coordinan manualmente. También se puede copiar el resumen.

La interfaz tiene tema claro y oscuro y navegación para móvil. Los bloques de contenido aparecen con un desvanecimiento suave la primera vez que entran en pantalla y respetan la preferencia de movimiento reducido. El formulario de contacto prepara un correo con `mailto:` cuando existe un correo configurado; las reseñas nuevas se guardan como borradores en el navegador.

**Estado actual:** demostración de portafolio con datos e imágenes de muestra. No hay base de datos, cuentas de usuario, cobro en línea ni gestión automática de inventario o suscripciones. Las reseñas no se publican de forma centralizada. En la exportación de GitHub Pages, WhatsApp y correo están desactivados deliberadamente.

## Stack técnico

| Capa | Tecnología |
| --- | --- |
| Aplicación y rutas | Next.js 16.5.1 con App Router |
| Interfaz | React y React DOM 19.3.1 |
| Lenguaje | TypeScript 5.9.3 |
| Estilos | CSS propio y variables en `tokens.css` |
| Animación | CSS, Web Animations API e Intersection Observer |
| Tipografía | Baskervville y Source Sans 3, servidas localmente mediante Fontsource |
| Estado persistente | `localStorage` del navegador |
| Pruebas | Ejecutor integrado de Node.js (`node --test`) |
| Publicación | GitHub Actions y GitHub Pages con exportación estática |

Las versiones exactas instaladas quedan fijadas en `app/package-lock.json`. Se necesita **Node.js 22.18 o posterior** y npm.

## Ejecutar en local

```powershell
git clone https://github.com/SrJEVS/metamorphosis_coffee_tienda.git
cd metamorphosis_coffee_tienda/app
npm ci
npm run dev
```

Abrí [localhost:3000](http://localhost:3000). Para habilitar los canales de contacto en una compilación normal, copiá la plantilla desde `app`:

```powershell
Copy-Item .env.example .env.local
```

| Variable | Uso |
| --- | --- |
| `WHATSAPP_NUMERO` | Número oficial de Costa Rica con prefijo `506`, sin `+`, espacios ni guiones |
| `CONTACTO_CORREO` | Dirección que recibe las consultas preparadas en la aplicación de correo |
| `INSTAGRAM_URL` | URL HTTPS del perfil oficial en `instagram.com` o `www.instagram.com` |
| `FACEBOOK_URL` | URL HTTPS de la página oficial en `facebook.com` o `www.facebook.com` |

Los valores vacíos o inválidos dejan los canales correspondientes sin habilitar. Reiniciá el servidor después de cambiarlos. Para producción, configurá las variables antes de compilar: los datos de contacto se incorporan al sitio generado y son públicos. `.env.local` queda fuera de Git.

## Comandos

Ejecutalos dentro de `app`:

| Comando | Función |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm test` | Prueba el carrito, el mensaje de pedido y la selección de tema |
| `npm run check` | Comprueba los tipos con TypeScript |
| `npm run build` | Genera la compilación de producción |
| `npm start` | Sirve una compilación normal de Next.js después de `npm run build` |

## Editar contenido y diseño

Las rutas están en `app/src/app`, las pantallas en `app/src/screens` y los componentes compartidos en `app/src/components`. El contenido se mantiene en archivos TypeScript, sin CMS:

| Archivo o carpeta | Contenido |
| --- | --- |
| `app/src/data/cafes.ts` | Lotes, precios, notas de cata, presentación, frecuencia e imágenes del empaque |
| `app/src/data/merch.ts` | Artículos, tallas, colores y fotografías de merch |
| `app/src/data/` | Textos de inicio, historia, contacto, navegación y reseñas visibles |
| `app/src/styles/` | Colores, tipografía, disposición y movimiento; `tokens.css` define las variables visuales |
| `app/src/services/` | Carrito, precios, contactos, tema y rutas de recursos |
| `app/public/` | Logos SVG e imágenes utilizadas por la página |
| `app/tests/` | Pruebas de lógica |
| `.github/workflows/pages.yml` | Compilación y despliegue de la demostración |

Para usar fotografías de café, definí `foto` y `fotoReverso` en su registro y guardá los archivos en `app/public/images/productos`. Las rutas de los recursos públicos comienzan con `/images/` o `/brand/`; `ruta-publica.ts` incorpora la ruta base de Pages.

Antes de usar la tienda con clientes, confirmá precios, existencias, información de cada lote, canales oficiales, condiciones de envío y pago. Reemplazá fotografías, historias y reseñas ilustrativas por material autorizado. Las opciones de frecuencia expresan una solicitud de entrega; no crean una suscripción ni un cobro recurrente.

## GitHub Pages

En **Settings → Pages → Build and deployment**, elegí **GitHub Actions** como fuente. Cada actualización de `main` ejecuta `.github/workflows/pages.yml`: instala dependencias con `npm ci`, corre las pruebas, exporta el sitio y publica `app/out`. También se puede iniciar desde **Actions → Publicar vista previa en GitHub Pages → Run workflow**.

Para comprobar la misma exportación en PowerShell desde `app`:

```powershell
$env:GITHUB_PAGES_EXPORT = '1'
$env:PAGES_BASE_PATH = '/metamorphosis_coffee_tienda'
npm run build
```

`GITHUB_PAGES_EXPORT=1` activa `output: "export"`, las rutas con barra final y las imágenes sin optimización de servidor. `PAGES_BASE_PATH` indica la subruta de publicación; el workflow la obtiene de la configuración de Pages. El resultado es estático y se sirve desde `app/out`, sin servidor Node.js. `npm start` corresponde a la compilación normal, no a esta exportación.

Para habilitar las redes oficiales en la demo, configurá `FACEBOOK_URL` e `INSTAGRAM_URL` como variables del repositorio en **Settings → Secrets and variables → Actions → Variables**. El workflow las toma en el siguiente despliegue.

Para volver al modo normal en la misma terminal:

```powershell
Remove-Item Env:GITHUB_PAGES_EXPORT -ErrorAction SilentlyContinue
Remove-Item Env:PAGES_BASE_PATH -ErrorAction SilentlyContinue
npm run build
npm start
```

## Repositorio y materiales locales

El repositorio conserva el código, los recursos utilizados, la configuración, las pruebas y este README. Los prototipos, originales de marca, referencias y notas de trabajo se conservan únicamente en local y están excluidos mediante `.gitignore`, junto con las dependencias, los resultados de compilación y los archivos de entorno privados.

Para proponer cambios, abrí un pull request con una descripción del resultado y ejecutá `npm test`, `npm run check` y `npm run build` antes de enviarlo.
