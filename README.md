# Isometrical Digital Solutions 

La página con la que conseguimos clientes: 
qué hacemos, cuánto cuesta, quiénes somos y cómo escribirnos. Está inspirada en la interfaz del PSP: una barra de secciones, una lista y un detalle que se deslizan, y ondas de fondo.

**En línea:** https://www.isometricaldigitalsolutions.com

### Cómo se ve cada sección

Cada sección de `CATS` puede tener un campo `view`:

- `view: 'home'`: la portada, con la propuesta y las razones a la vista de una vez (Inicio);
- sin `view`: lista a la izquierda y detalle a la derecha (Servicios, Proyectos, Cómo trabajamos, Equipo);
- `view: 'plans'`: las tarjetas de precios lado a lado;
- `view: 'contact'`: el panel de contacto.

### Cosas que conviene saber

- **WhatsApp es el canal principal.** Los botones para clientes abren el chat con el mensaje ya escrito (`chat()` en `content.js`). En celular hay además un botón flotante de WhatsApp, salvo en Inicio y Contacto, que ya tienen el suyo a la vista. El correo queda como segunda opción en Contacto y para quien quiere unirse al equipo.
- **Datos de contacto repetidos:** el número y el correo están en `js/content.js` y también en `index.html` (aviso `<noscript>` y datos para Google en `application/ld+json`) y en `404.html`. Si cambian, cámbielos en los tres archivos.
- **Plantillas:** un ítem cuyo título sigue entre `[corchetes]` no se publica. Llene el dato real y aparece solo.
- **Equipo:** nombre, rol y descripción se escriben a mano en `TEAM`. De GitHub solo salen la foto y el enlace al perfil, así que no hay límite de consultas ni aparece lo que cada quien tenga en su perfil.
- **Enlaces por sección:** `https://www.isometricaldigitalsolutions.com/#planes`, `…/#contacto`, etc. abren directamente esa sección. Sirven para compartir por WhatsApp o redes. Las secciones de la barra son enlaces: se pueden abrir en otra pestaña o copiar con un toque largo. Cada sección abierta con clic queda en el historial: "atrás" vuelve a la anterior.
- **Página 404:** `404.html` se muestra en cualquier dirección que no existe. Usa los mismos estilos con rutas desde la raíz (`/css/…`), porque puede abrirse en `/algo/mal`.
- **Vista previa al compartir:** la imagen es `og.png` (1200×630). Si cambia la propuesta, actualícela.
- **Teclado:** izquierda y derecha recorren la barra; abajo entra a la sección; arriba desde lo primero vuelve a la barra.
- **Fuentes:** Michroma solo para el título, Outfit para nombres y precios de los planes, e Inter para todo lo demás. Están en `fonts/` (servidas por la misma página, sin Google Fonts) con su licencia OFL al lado; `css/fonts.css` las declara.
- **Movimiento reducido:** si el sistema del visitante lo pide, la página queda quieta. Respete esto en todo lo nuevo que se mueva.

## Reglas para escribir textos

- Español, tratando al cliente de **usted**.
- Frases cortas y directas, sin eslóganes ni frases de publicidad.
- Sin tecnicismos: diga qué gana el negocio, no qué tecnología usamos.
- No prometa nada que no ofrezcamos. Los precios van solo en `PRICES`.
- Antes de agregar a alguien a `TEAM`, avisa.

## Despliegue

- Vercel publica solo cada push a `main`. No hay paso de build: se sirven tal cual los archivos de la raíz del repo (Root Directory vacío).
- El dominio `isometricaldigitalsolutions.com` lleva a `www.isometricaldigitalsolutions.com`.
- El DNS está en Cloudflare: `A @ → 76.76.21.21` y `CNAME www → cname.vercel-dns.com`, los dos en **Solo DNS** (nube gris). Con el proxy activo, el HTTPS de Vercel deja de funcionar (error 525).
- Los headers de seguridad están en `vercel.json`. La política de contenido (`Content-Security-Policy`) solo deja cargar lo que la página usa hoy: sus propios archivos y las fotos de GitHub. Si suman un servicio externo (mapas, un video, una fuente de Google), agréguelo ahí o el navegador lo bloquea. La analítica de Vercel no necesita cambios: se sirve desde el mismo dominio.
- `vercel.json` también fija el caché: las fuentes se guardan un año (no cambian nunca; si cambian, cambie el nombre del archivo) y las imágenes un día.
- `robots.txt` y `sitemap.xml` le indican a Google qué indexar.
