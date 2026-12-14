# Cotton and Plus — guía del proyecto para Claude Code

Lee este archivo completo antes de escribir código. Todo lo definido aquí ya fue aprobado por el dueño del proyecto; no cambies colores, logo, tipografías ni alcance sin preguntar.

## Qué es

Tienda virtual propia (sin local físico) de una familia colombiana con un taller de confección.

- **Cotton**: prendas de algodón confeccionadas por la mamá (modista profesional, 5 máquinas industriales).
- **Plus**: todo lo que suma: ropa deportiva importada a buen precio (lycras, leggings, shorts, tops), y más adelante suplementos, accesorios, ropa interior, bolsos tejidos y bisutería hechos a mano por la familia.
- Público: unisex, gym y running, compra desde el celular, precio accesible.
- Idioma principal: español de Colombia. Segundo idioma: inglés (fase 2).
- Moneda: pesos colombianos (COP), formato `$59.900`.

## Archivos de este kit

| Ruta | Qué es |
| --- | --- |
| `docs/propuesta-tecnica.md` | Propuesta técnica: arquitectura, alcance por fases, horas, costos, envíos |
| `brand/tokens.css` | Variables CSS de la paleta Taller, tipografías y radios. Fuente única de verdad de los colores |
| `brand/tokens.json` | Los mismos tokens en JSON (para el tema de Material UI y para el panel) |
| `brand/logo/` | Logo elegido «Etiqueta C+»: horizontal, una tinta, ícono, favicon, monograma y PNG |
| `design/pantallas/*.html` | Diseños aprobados en HTML estático. Ábrelos en el navegador y úsalos como referencia visual exacta |
| `design/referencia/tienda-interactiva.dc.html` | Prototipo interactivo (formato de diseño, no HTML estándar). Úsalo como referencia de comportamiento: selector ES/EN, panel de colores, carrito lateral y chatbot. Su lógica está en el bloque `<script type="text/x-dc">` al final |

Textos entre `[corchetes]` y precios `$00.000` en los diseños son marcadores: no son datos reales.

## Identidad visual (no cambiar)

**Paleta Taller.** Cada color tiene una sola función:

| Rol | Hex | Uso |
| --- | --- | --- |
| Marca | `#6B2FA0` | Títulos destacados, enlaces, franja animada |
| Marca oscura | `#4B1F7A` | Barra superior, sección Plus+, pie de página |
| Acción | `#F26B1D` | SOLO botones de compra, carrito y «+» de producto |
| Texto sobre acción | `#2A1740` | El texto sobre naranja va oscuro (blanco no cumple contraste) |
| Apoyo | `#F1E8FB` | Fondos de tarjetas, chips, secciones |
| Fondo | `#FFFAF5` | Fondo general (el algodón) |
| Texto | `#2A1740` / secundario `#5D5068` | |

**Tipografía:** Poppins 600–800 para títulos, Roboto 400–700 para texto (Google Fonts).

**Estilo:** Material Design 3: esquinas redondeadas (tarjetas 24 px, botones en píldora), superficies tonales, botón flotante del chat, contraste AA mínimo, áreas táctiles de 44 px o más.

**Logo «Etiqueta C+»:** etiqueta morada con costura punteada naranja; adentro, una C blanca con puntadas y un «+» naranja. En tamaños pequeños (favicon) se quitan las puntadas. Los SVG con texto usan Poppins: para impresión, convertir el texto a trazos.

**Animaciones:** signos «+» flotando en el hero, franja de palabras en movimiento continuo, tarjetas que se elevan al pasar el mouse, carrito y paneles que entran deslizando. Respetar `prefers-reduced-motion`.

## Colores personalizables (requisito)

Ningún color va escrito a mano en los componentes: todo sale de variables.

- Los colores viven en un global de Payload `appearance` (`brandColor`, `actionColor`, `darkMode`).
- Al cargar, el servidor genera la paleta completa con `@material/material-color-utilities` a partir de esos dos colores y la inyecta como variables CSS (`--cp-*`) y como tema de MUI.
- El texto sobre el color de acción se elige por luminancia (oscuro o blanco) para mantener contraste.
- Pantalla «Apariencia» en el panel con dos selectores, vista previa en vivo y botón «Volver a Taller».

## Tecnologías

- Next.js (App Router) + React + TypeScript
- Payload CMS 3 dentro de la misma app Next.js (gestor, autenticación, API)
- PostgreSQL
- MUI (Material UI) con tema Material 3 + `@material/material-color-utilities`
- `next-intl` para idiomas, rutas `/es` y `/en`
- Wompi para pagos (tarjeta, PSE, Nequi), confirmación por webhook
- Envíos: agregador colombiano (recomendado Mi Paquete) con guías y estados por API/webhook
- Chatbot: modelo de IA por API (por ejemplo Claude) con herramientas para consultar productos y pedidos
- Despliegue en Vercel

## Modelo de datos (Payload)

- `products`: nombre (traducible), slug, línea, categoría, actividad (gym/running), descripción, tela, cuidados, fotos, precio, precio oferta, estado
- `variants`: producto, talla (XS–XXL), color, SKU, inventario
- `lines`: deportiva, plus (suplementos y accesorios), ropa-interior, artesanias. Estado: activa / próximamente / borrador
- `categories`, `coupons`, `banners`, `pages` (incluida «Nuestro taller»)
- `customers` (auth): nombre, correo, Google, direcciones, favoritos
- `orders`: cliente, líneas, totales, pago (estado Wompi), envío (transportadora, guía, estado), historial de estados con fecha
- `users` del panel con roles: administrador, taller (producción), despachos
- Globals: `appearance`, `shipping` (tarifas por ciudad), `settings` (WhatsApp, redes)

Estados del pedido: `pendiente_pago → pagado → preparando → en_camino → entregado`, más `novedad` y `cancelado`. El cliente ve el mismo estado en «Mi cuenta».

## Fases

**Fase 1 (empezar a vender):** tienda (inicio, catálogo con filtros de talla/color/categoría/actividad/precio, ficha con variantes y guía de tallas, carrito lateral, pago Wompi, «Nuestro taller», páginas legales), cuentas de cliente con historial, gestor completo, apariencia personalizable, envío con guía manual, botón de WhatsApp con mensaje prellenado, SEO y analítica (GA4, píxel de Meta).

**Fase 2 (crecer):** inglés, seguimiento automático de entregas por webhook, chatbot con IA, panel de estadísticas (ventas, ticket promedio, más vendidos por talla, inventario bajo, clientes, ciudades, entregas a tiempo, exportar a Excel).

## Convenciones

- Interfaz en español; todo texto visible pasa por `next-intl` desde el primer día, aunque el inglés llegue en fase 2.
- Mobile first: diseñar y probar primero a 390 px.
- Accesibilidad: elementos reales (`button`, `a`, `label`), `aria-label` en botones de solo ícono.
- Precios en enteros COP; formatear con `Intl.NumberFormat('es-CO')`.
- Las líneas nuevas (ropa interior, bolsos, bisutería) deben activarse desde el panel sin tocar código.

## Primer paso sugerido

1. Crear el proyecto con la plantilla oficial de Payload + Next.js y PostgreSQL.
2. Cargar `brand/tokens.css`, las fuentes y el tema MUI generado desde `brand/tokens.json`.
3. Construir el encabezado, el pie y la página de inicio comparando con `design/pantallas/01-inicio.html`.
