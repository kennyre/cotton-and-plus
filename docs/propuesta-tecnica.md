# Cotton and Plus — Propuesta técnica y estimación

Dec 13, 2026 · @KennyRE

## Resumen

Cotton and Plus será una tienda virtual propia, hecha a medida, para vender ropa deportiva y más adelante ropa interior, bolsos tejidos y bisutería del taller familiar. El desarrollo completo toma **539 a 730 horas** en dos fases; a la tarifa de referencia de $45.000 por hora equivale a **$24.255.000 a $32.850.000 COP**.

- **Fase 1, para empezar a vender (374 a 497 horas, unas 12 a 16 semanas):** tienda con diseño Taller en estilo Material Design, colores personalizables desde el panel, carrito, pago con Wompi, cuentas de cliente con historial de pedidos, gestor de productos y pedidos, envíos con número de guía y WhatsApp.
- **Fase 2, para crecer (165 a 233 horas, unas 5 a 7 semanas):** versión en inglés, seguimiento automático de entregas con la transportadora, chatbot con inteligencia artificial y panel de estadísticas.

Todo queda preparado para sumar nuevas líneas de producto, idiomas o canales de venta sin rehacer la plataforma.

## Identidad visual

La marca usa la paleta Taller, con un color por función, y todos los colores salen de variables que se cambian desde el panel sin tocar código.

| Rol | Color | Dónde se usa |
| --- | --- | --- |
| Marca | Morado #6B2FA0 | Títulos destacados, enlaces, franjas |
| Marca oscura | Morado #4B1F7A | Barra superior, sección Plus+, pie de página |
| Acción | Naranja #F26B1D | Botones de compra, carrito, «+» |
| Apoyo | Lila #F1E8FB | Fondos de tarjetas y secciones |
| Fondo | Crema #FFFAF5 | Fondo general (el algodón) |

**Colores personalizables.** Se sigue el sistema de color de Material Design 3: a partir de un color base, la herramienta oficial de Google (Material Color Utilities) genera la paleta completa con tonos claros, oscuros y combinaciones que se leen bien. En el panel hay una pantalla de «Apariencia» con dos selectores (color de marca y color de acción), vista previa en vivo y botón para volver a Taller. También queda listo el modo oscuro.

**Logo.** En el lienzo de diseño hay tres propuestas basadas en la costura: un monograma C+ hecho con hilo y punto de cruz, una etiqueta de ropa cosida y un carrete con aguja que forma el «+». Al elegir una se entrega en versiones a color, una tinta, ícono para redes y favicon.

## Arquitectura y tecnologías

Se recomienda la misma base moderna de Natural World: una sola aplicación con Next.js para la tienda y Payload CMS como gestor, sobre PostgreSQL. Tienda y panel comparten datos al instante, y los colores e idiomas viven en ajustes que se cambian desde el panel.

&#91;embedded content: Arquitectura propuesta · tienda, panel, datos e integraciones\]

El cliente compra en la tienda y paga con Wompi; la confirmación cambia el pedido de estado sola. La transportadora informa cada movimiento del paquete hasta «Entregado», y el cliente lo ve en su historial.

| Pieza | Tecnología | Por qué |
| --- | --- | --- |
| Tienda | Next.js con React y TypeScript | Páginas rápidas, buen posicionamiento en Google |
| Componentes visuales | Material Design 3 (MUI) + Material Color Utilities | Estilo de Google, accesible, paleta generada desde un color |
| Idiomas | next-intl | Rutas /es y /en, textos y productos traducibles |
| Gestor y backend | Payload CMS | Panel a la medida, usuarios y roles incluidos |
| Cuentas de cliente | Autenticación de Payload + inicio con Google | Registro sencillo e historial de compras |
| Base de datos | PostgreSQL | Estándar y estable para tiendas |
| Pagos | Wompi | Tarjeta, PSE y Nequi en Colombia |
| Chatbot | Modelo de IA por API (por ejemplo, Claude) | Responde con los datos reales de productos y pedidos |
| Alojamiento | Vercel | Publicación automática y certificado de seguridad |

## Alcance funcional

La plataforma tiene tres partes: lo que ve el cliente, lo que administra Cotton and Plus y las conexiones con otros servicios. Entre paréntesis, la fase en que entra cada función.

**Tienda (lo que ve el cliente)**

- Inicio, catálogo, ficha de producto, carrito lateral y pago en pocos pasos (F1)
- Filtros por talla, color, categoría, actividad (gym, running) y precio; buscador con sugerencias (F1)
- Variantes por talla y color con inventario propio, guía de tallas y aviso de «Avísame cuando llegue» (F1)
- Cuenta de cliente: registro con correo o Google, direcciones, favoritos e historial de compras con el estado de cada pedido (F1)
- Sección «Nuestro taller» con la historia de la familia y las líneas hechas a mano (F1)
- Botón de WhatsApp con mensaje prellenado según el producto o el carrito (F1)
- Selector de idioma español / inglés (F2)
- Seguimiento del envío en línea paso a paso: preparando, enviado, en camino, entregado (F2)
- Chatbot que responde dudas de tallas, materiales, envíos y el estado del pedido, y pasa a WhatsApp si hace falta (F2)

**Gestor (lo que administra Cotton and Plus)**

- Productos con fotos, variantes, precio, oferta, inventario, tela y cuidados (F1)
- Líneas de producto: deportiva, Plus+ (suplementos y accesorios), y luego ropa interior y artesanías (F1)
- Pedidos con estado de pago y envío, número de guía y notas internas; clientes con sus compras (F1)
- Banners, textos del inicio, cupones y combos (F1)
- Apariencia: color de marca, color de acción y modo oscuro, con vista previa (F1)
- Usuarios con roles: administrador, taller (producción), despachos (F1)
- Traducciones de productos y páginas al inglés (F2)
- Estadísticas: ventas del día, semana y mes, ticket promedio, productos y tallas más vendidos, inventario bajo, clientes nuevos y recurrentes, ventas por ciudad, entregas a tiempo y exportación a Excel (F2)

**Integraciones**

- Wompi: tarjeta, PSE y Nequi, confirmación automática y correos al cliente (F1)
- Transportadora: costo de envío por ciudad, guías y estados automáticos (guía manual en F1, automático en F2)
- Google Analytics y píxel de Meta para medir ventas desde redes (F1)

## Seguimiento de entregas

El portal sabe si un pedido se entregó porque la transportadora le avisa cada cambio de estado por internet (webhook). Se recomienda conectarse a través de un agregador colombiano en vez de negociar con cada transportadora.

1. El cliente paga y Wompi confirma: el pedido pasa a **Pagado**.
2. En el panel, despachos marca **Preparando** y crea la guía con un clic; el sistema guarda el número y la transportadora.
3. La transportadora recoge: **En camino**. El cliente recibe correo o WhatsApp con el enlace de seguimiento.
4. Cada movimiento llega solo al portal; si hay una novedad (dirección errada, nadie en casa) el pedido queda marcado para atenderlo.
5. Al confirmarse la entrega, el pedido pasa a **Entregado** en el panel y en el historial del cliente, y cuenta en las estadísticas de entregas a tiempo.

| Opción | Qué ofrece | Cuándo conviene |
| --- | --- | --- |
| [Mi Paquete](https://apps.shopify.com/logistica-envios-ecommerce?locale=es) | Guías con Servientrega, Coordinadora, Envía, TCC y Deprisa sin negociar con cada una, cotización en el pago, contraentrega y avisos por WhatsApp; se paga por envío | Opción principal recomendada para Colombia |
| [TrackingMore](https://www.trackingmore.com/es/colombia-post-tracking-api) | API y webhook solo de rastreo para cientos de transportadoras, con prueba gratuita | Si las guías se hacen por fuera y solo se quiere el seguimiento |
| Convenio directo con una transportadora | API propia de la empresa elegida | Cuando el volumen de envíos justifique negociar tarifas |

En la fase 1 la guía se escribe a mano en el panel y el cliente ve el número; en la fase 2 se automatiza. Antes de desarrollar se debe confirmar con el agregador elegido el acceso a su API y sus tarifas.

## Estimación de horas por fase

El proyecto completo toma entre 539 y 730 horas. El valor en pesos usa $45.000 por hora como referencia de mercado: si lo desarrollas tú, es la medida de tu tiempo; si contratas, es lo que costaría.

| Fase | Etapa | Qué incluye | Horas | Valor de referencia (COP) |
| --- | --- | --- | --- | --- |
| 1 | Diseño final | Taller en todas las pantallas, Material Design 3, móvil, logo final | 40 – 56 | $1.800.000 – $2.520.000 |
| 1 | Arquitectura | Proyecto, base de datos, servidores de prueba, publicación automática | 12 – 16 | $540.000 – $720.000 |
| 1 | Tienda | Inicio, catálogo, filtros, ficha con tallas, carrito, pago, Nuestro taller, páginas legales | 100 – 130 | $4.500.000 – $5.850.000 |
| 1 | Cuentas de cliente | Registro, Google, direcciones, favoritos, historial de pedidos | 24 – 32 | $1.080.000 – $1.440.000 |
| 1 | Colores personalizables | Paleta desde un color, pantalla Apariencia, modo oscuro | 12 – 18 | $540.000 – $810.000 |
| 1 | Gestor y backend | Productos con variantes, inventario, pedidos, clientes, cupones, banners, roles | 80 – 100 | $3.600.000 – $4.500.000 |
| 1 | Pagos Wompi | Pago, confirmación automática, estados y correos | 24 – 32 | $1.080.000 – $1.440.000 |
| 1 | Envíos básicos | Costo por ciudad y número de guía manual | 8 – 12 | $360.000 – $540.000 |
| 1 | WhatsApp | Botón con mensaje según producto o carrito | 4 – 8 | $180.000 – $360.000 |
| 1 | SEO y rendimiento | Velocidad, datos para Google, analítica, accesibilidad | 12 – 16 | $540.000 – $720.000 |
| 1 | Pruebas y lanzamiento | Celular y computador, correcciones, salida a producción | 24 – 32 | $1.080.000 – $1.440.000 |
| 1 | Gestión (10 %) | Seguimiento y entregas | 34 – 45 | $1.530.000 – $2.025.000 |
|  | **Subtotal fase 1** |  | **374 – 497** | **$16.830.000 – $22.365.000** |
| 2 | Inglés | Interfaz, productos y páginas traducibles, selector de idioma | 16 – 24 | $720.000 – $1.080.000 |
| 2 | Seguimiento automático | Guías y estados por API del agregador, avisos al cliente | 24 – 32 | $1.080.000 – $1.440.000 |
| 2 | Chatbot con IA | Respuestas con datos reales de productos y pedidos, paso a WhatsApp | 32 – 48 | $1.440.000 – $2.160.000 |
| 2 | Estadísticas | Panel de ventas, inventario, clientes, entregas y exportación | 60 – 84 | $2.700.000 – $3.780.000 |
| 2 | Pruebas | Pruebas de la fase y ajustes | 12 – 16 | $540.000 – $720.000 |
| 2 | Capacitación | Sesión y manual corto para la familia | 6 – 8 | $270.000 – $360.000 |
| 2 | Gestión (10 %) | Seguimiento y entregas | 15 – 21 | $675.000 – $945.000 |
|  | **Subtotal fase 2** |  | **165 – 233** | **$7.425.000 – $10.485.000** |
|  | **Total** |  | **539 – 730** | **$24.255.000 – $32.850.000** |

A unas 32 horas por semana, la fase 1 toma de 12 a 16 semanas y la fase 2 de 5 a 7. Si se factura con IVA u otras retenciones, se suman sobre estos valores.

## Costos mensuales y cómo empezar con poco presupuesto

Sin local físico, los costos fijos son bajos: casi todo se paga solo cuando hay ventas o envíos.

| Concepto | Valor de referencia | Frecuencia |
| --- | --- | --- |
| Comisión Wompi ([Bancolombia](https://www.bancolombia.com/negocios/productos/recaudos/datafono)) | 2,65 % + $700 + impuestos por venta aprobada, sin mensualidad | Por venta |
| Alojamiento Vercel Pro ([Vercel](https://docs.vercel.com/docs/plans/pro-plan)) | USD 20 al mes; al inicio puede bastar el plan gratuito | Mensual |
| Base de datos e imágenes | \[COTIZAR SEGÚN PROVEEDOR\]; hay planes gratuitos para empezar | Mensual |
| Envíos con agregador ([Mi Paquete](https://apps.shopify.com/logistica-envios-ecommerce?locale=es)) | Se paga por cada envío; se puede trasladar al cliente | Por envío |
| Chatbot con IA (fase 2) | \[SEGÚN USO\], se paga por mensajes procesados | Mensual |
| Dominio (por ejemplo, cottonandplus.com.co) | \[CONSULTAR DISPONIBILIDAD Y PRECIO\] | Anual |

Ejemplo: en una venta de $80.000, Wompi cobra $2.120 + $700 = $2.820, más impuestos.

**Para arrancar sin esperar todo el desarrollo:** lanzar primero la fase 1 con el plan gratuito de alojamiento y solo la línea deportiva, vender con envíos de guía manual y usar las ventas para financiar la fase 2. Las líneas del taller (ropa interior, bolsos, bisutería) se activan desde el gestor cuando haya producto, sin desarrollo adicional.

## Escalabilidad, supuestos y próximos pasos

**Preparado para crecer**

- **Nuevas líneas:** cada línea (deportiva, Plus+, ropa interior, bolsos, bisutería) es una colección en el gestor con sus propios filtros y banner; se crea sin programar.
- **Productos a medida:** el modelo de datos admite variantes y opciones, útil para confección por encargo del taller.
- **Más idiomas:** añadir uno nuevo es traducir textos; la estructura /es y /en ya existe.
- **Nuevos colores o marca:** todo sale de las variables de Apariencia.
- **Otros canales:** el gestor expone una API para conectar después una app móvil, el catálogo de Instagram o WhatsApp Business.
- **Más tráfico:** el alojamiento crece según las visitas, sin cambiar de servidor.

**No incluido**

- Fotografía de producto y textos de cada producto
- Pauta en redes o Google
- Costos de terceros: alojamiento, base de datos, dominio, envíos, chatbot y comisiones de Wompi

**Supuestos**

- Cotton and Plus abre cuenta en Wompi y en el agregador de envíos elegido
- Se elige un solo logo y hay hasta dos rondas de ajustes de diseño
- La familia entrega fotos, precios, textos legales y datos de contacto
- Jornada de unas 32 horas semanales

**Próximos pasos**

1. Elegir una de las tres propuestas de logo del lienzo
2. Definir el catálogo inicial (productos, tallas, colores y precios)
3. Abrir las cuentas de Wompi y del agregador de envíos
4. Iniciar el diseño final y el desarrollo de la fase 1
