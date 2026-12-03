# Bambi Boutique Perú 🐾

Tienda online boutique para perros inspirada en **Bambi** (Cocker Spaniel), diseñada para Perú con precios en **Soles (S/)**, catálogo completo de 16 productos (incluyendo vitaminas, Omega-3, condroprotectores, cuidado para orejas largas, paseo, descanso y snacks), carrito persistente y checkout directo a **WhatsApp**.

## Estructura multipágina

- `index.html` — Portada principal con Bambi (Cocker Spaniel), categorías interactivas, productos más vendidos, línea de vitaminas, historia de marca y reseñas.
- `tienda.html` — Página dedicada del catálogo completo con filtros por categoría, búsqueda en vivo, ordenamiento y favoritos.
- `css/styles.css` — Sistema de diseño editorial responsivo (HTML5 + CSS3 puro, sin frameworks).
- `js/config.js` — Configuración rápida del número de WhatsApp (`+51`), moneda (`S/`) y montos de envío.
- `js/products.js` — Catálogo de 16 productos con variantes, precios en Soles y beneficios.
- `js/app.js` — Lógica compartida entre Inicio y Tienda (`localStorage` para carrito y favoritos + generación de pedido por WhatsApp).

## Personalización rápida

Edita `js/config.js` y reemplaza `whatsappNumber` con tu número de Perú (`51` + 9 dígitos, sin `+` ni espacios).
