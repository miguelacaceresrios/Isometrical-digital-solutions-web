# Isometrical Digital Solutions 

La página con la que conseguimos clientes: 
qué hacemos, cuánto cuesta, quiénes somos y cómo escribirnos. Está inspirada en la interfaz del PSP: una barra de secciones, una lista y un detalle que se deslizan, y ondas de fondo.

**En línea:** https://www.isometricaldigitalsolutions.com

### Cómo se ve cada sección

Cada sección de `CATS` puede tener un campo `view`:

- sin `view`: lista a la izquierda y detalle a la derecha (Inicio, Servicios, Proyectos, Cómo trabajamos, Equipo);
- `view: 'plans'`: las tarjetas de precios lado a lado;
- `view: 'contact'`: el panel de contacto.

### Cosas que conviene saber

- **Enlaces por sección:** `https://www.isometricaldigitalsolutions.com/#planes`, `…/#contacto`, etc. abren directamente esa sección. Sirven para compartir por WhatsApp o redes.
- **Teclado:** izquierda y derecha recorren la barra; abajo entra a la lista o a las tarjetas; arriba desde el primer ítem vuelve a la barra.
- **GitHub permite 60 consultas por hora sin cuenta.** Cada integrante usa 2, así que los perfiles se guardan 3 horas en el navegador del visitante. Si GitHub no responde, se ve el usuario y un recuadro gris en lugar de la foto.
- **Fuentes:** Michroma solo para el título, Outfit para nombres y precios de los planes, e Inter para todo lo demás.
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
