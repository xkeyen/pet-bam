# BambiPet Perú 🐾

Tienda online comercial de productos para perros en Perú, con precios en **Soles (S/)**, diseño multipágina, catálogo de 16 productos (vitaminas, suplementos Omega-3, paseo, descanso, alimentación, juguetes, cuidado e higiene), filtros por categoría y ofertas, carrito persistente y checkout directo por **WhatsApp**.

## Estructura

- `index.html` — Portada comercial con slider promocional, ofertas web, productos más vendidos, banners por categoría y bloque de satisfacción garantizada.
- `tienda.html` — Página dedicada del catálogo completo con buscador, filtros por categoría/ofertas/favoritos y ordenamiento.
- `css/styles.css` — Estilos responsivos (HTML5 + CSS3 puro, sin frameworks externos).
- `js/config.js` — Configuración del número de WhatsApp (`51` + 9 dígitos), moneda (`S/`) y montos de envío.
- `js/products.js` — Catálogo editable de 16 productos con variantes y precios en Soles.
- `js/app.js` — Lógica interactiva compartida entre Inicio y Tienda (`localStorage` + generación de pedido por WhatsApp).
