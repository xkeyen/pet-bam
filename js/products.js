/**
 * ============================================================
 * CATÁLOGO DE PRODUCTOS — BAMBI BOUTIQUE
 * ============================================================
 * Puedes agregar, editar o quitar productos fácilmente aquí.
 */
window.BAMBI_PRODUCTS = [
  {
    id: "arnes-bambi-walk",
    name: 'Arnés Ergonómico "Bambi Walk"',
    category: "Paseo",
    price: 34.9,
    originalPrice: 42.0,
    rating: 4.9,
    reviews: 64,
    badge: "Más vendido",
    badgeType: "accent",
    image: "assets/images/prod-arnes.jpg",
    shortDesc: "Acolchado antitirones en tono terracota con herrajes dorados.",
    description:
      "Diseñado para proteger el cuello y el pecho de tu perrito en cada paseo. Su tela respirable de tacto suave y correas ajustables en 4 puntos ofrecen máxima comodidad sin rozaduras.",
    variantsLabel: "Talla",
    variants: ["Talla XS", "Talla S", "Talla M", "Talla L"],
    highlights: [
      "Sistema antitirones con doble anilla (pecho y espalda)",
      "Interior acolchado transpirable ideal para pieles sensibles",
      "Herrajes metálicos en acabado oro cepillado resistentes al agua"
    ],
    featuredOrder: 1
  },
  {
    id: "cama-nube-ortopedica",
    name: "Cama Nube Ortopédica Avena",
    category: "Descanso",
    price: 68.0,
    originalPrice: 79.0,
    rating: 5.0,
    reviews: 48,
    badge: "Nuevo",
    badgeType: "dark",
    image: "assets/images/prod-cama.jpg",
    shortDesc: "Espuma viscoelástica con bordes mullidos y funda lavable.",
    description:
      "El descanso que tu mejor amigo merece. Combina una base ortopédica que cuida sus articulaciones con bordes elevados tipo nube que le brindan sensación de calma y abrigo.",
    variantsLabel: "Tamaño",
    variants: ["Pequeña (60cm)", "Mediana (80cm)", "Grande (100cm)"],
    highlights: [
      "Base de espuma viscoelástica de alta densidad",
      "Funda desmontable en tela bouclé lavable en lavadora",
      "Base antideslizante e impermeable para mayor durabilidad"
    ],
    featuredOrder: 2
  },
  {
    id: "peluche-venadito-bambi",
    name: 'Peluche Sensorial "Venadito Bambi"',
    category: "Juguetes",
    price: 19.9,
    originalPrice: null,
    rating: 4.9,
    reviews: 53,
    badge: "Edición Bambi",
    badgeType: "accent",
    image: "assets/images/prod-peluche.jpg",
    shortDesc: "Pana suave con costuras reforzadas y sonido relajante.",
    description:
      "Nuestro juguete insignia inspirado en Bambi. Confeccionado en pana texturizada y borreguito ultra suave, con ojitos bordados 100% seguros (sin piezas plásticas) y sonido crinkle en las orejitas.",
    variantsLabel: "Versión",
    variants: ["Clásico (24cm)", "Mini Puppy (16cm)"],
    highlights: [
      "Ojos y detalles 100% bordados, cero piezas desprendibles",
      "Sonido suave tipo crinkle + chirriador interior discreto",
      "Costuras dobles reforzadas para juegos duraderos"
    ],
    featuredOrder: 3
  },
  {
    id: "correa-manos-libres",
    name: "Correa Manos Libres Arena",
    category: "Paseo",
    price: 28.5,
    originalPrice: null,
    rating: 4.8,
    reviews: 39,
    badge: null,
    badgeType: null,
    image: "assets/images/prod-correa.jpg",
    shortDesc: "Silicona impermeable antimanchas con mosquetones dorados.",
    description:
      "Pasea con total libertad y estilo. Úsala cruzada al cuerpo, a la cintura o en la mano. Su recubrimiento impermeable se limpia en segundos con un paño húmedo y nunca guarda olores.",
    variantsLabel: "Longitud",
    variants: ["Estándar (1.8m)", "Multipunto (2.4m)"],
    highlights: [
      "100% impermeable, antiolores y fácil de lavar",
      "Tacto aterciopelado que no lastima tus manos",
      "Anilla integrada para portabolsas o accesorios"
    ],
    featuredOrder: 4
  },
  {
    id: "comedero-ceramica-bambu",
    name: "Comedero Elevado Cerámica & Bambú",
    category: "Alimentación",
    price: 42.0,
    originalPrice: 49.0,
    rating: 4.9,
    reviews: 41,
    badge: "Más vendido",
    badgeType: "accent",
    image: "assets/images/prod-comedero.jpg",
    shortDesc: "Doble plato de cerámica artesanal sobre base de bambú.",
    description:
      "Eleva la hora de comer cuidando la postura cervical y favoreciendo una mejor digestión. Sus platos de cerámica pesada sin plomo evitan bacterias y combinan con cualquier rincón de tu hogar.",
    variantsLabel: "Tamaño",
    variants: ["Talla S (400ml c/u)", "Talla M (850ml c/u)"],
    highlights: [
      "Cerámica apta para lavavajillas e higiénica (anti-acné canino)",
      "Soporte de bambú natural sellado contra la humedad",
      "Almohadillas antideslizantes silenciosas"
    ],
    featuredOrder: 5
  },
  {
    id: "snacks-salmon-camote",
    name: "Snacks Naturales Salmón y Camote",
    category: "Alimentación",
    price: 14.5,
    originalPrice: null,
    rating: 5.0,
    reviews: 72,
    badge: "Orgánico",
    badgeType: "sage",
    image: "assets/images/prod-snacks.jpg",
    shortDesc: "Horneados artesanalmente, ricos en Omega-3 y sin conservantes.",
    description:
      "Premios irresistibles elaborados con salmón fresco, camote dulce y avena sin gluten. Ideales para entrenamiento diario o consentir a tu perrito mientras cuidas el brillo de su pelaje.",
    variantsLabel: "Presentación",
    variants: ["Bolsa 200g", "Pack Ahorro 450g"],
    highlights: [
      "100% ingredientes grado humano, sin harinas refinadas",
      "Ricos en Omega-3 para piel sana y pelo brillante",
      "Textura crujiente fácil de partir para razas pequeñas"
    ],
    featuredOrder: 6
  },
  {
    id: "set-juguetes-ecorope",
    name: "Set Interactivo Eco-Rope & Pelota",
    category: "Juguetes",
    price: 22.0,
    originalPrice: 26.5,
    rating: 4.8,
    reviews: 29,
    badge: "Pack x2",
    badgeType: "sage",
    image: "assets/images/prod-juguetes.jpg",
    shortDesc: "Cuerda de algodón orgánico + pelota dispensadora de snacks.",
    description:
      "Estimulación mental y física en un solo dúo. La cuerda de algodón natural ayuda a limpiar sus dientes jugando, mientras la pelota de caucho natural se rellena con premios para vencer el aburrimiento.",
    variantsLabel: "Tamaño",
    variants: ["Perros Pequeños", "Perros Medianos / Grandes"],
    highlights: [
      "Algodón orgánico sin tintes tóxicos que cuida encías y dientes",
      "Pelota interactiva dispensadora en caucho natural resistente",
      "Reduce la ansiedad por separación con juego enriquecedor"
    ],
    featuredOrder: 7
  },
  {
    id: "shampoo-avena-manzanilla",
    name: "Shampoo Botánico Avena & Manzanilla",
    category: "Cuidado",
    price: 18.5,
    originalPrice: null,
    rating: 4.9,
    reviews: 57,
    badge: "Orgánico",
    badgeType: "sage",
    image: "assets/images/prod-shampoo.jpg",
    shortDesc: "Fórmula pH canino hipoalergénica sin sulfatos (350ml).",
    description:
      "Limpieza delicada que calma la picazón y deja el pelaje sedoso con un aroma sutil a manzanilla fresca. Formulado especialmente para el pH natural de la piel canina, apto para cachorros.",
    variantsLabel: "Presentación",
    variants: ["Frasco 350ml", "Familiar 500ml"],
    highlights: [
      "Sin parabenos, sulfatos ni fragancias artificiales fuertes",
      "Extracto de avena coloidal y manzanilla calmante",
      "Apto para baños frecuentes y cachorros desde los 3 meses"
    ],
    featuredOrder: 8
  },
  {
    id: "balsamo-patitas-nariz",
    name: "Bálsamo Reparador Patitas y Nariz",
    category: "Cuidado",
    price: 13.9,
    originalPrice: null,
    rating: 4.9,
    reviews: 34,
    badge: null,
    badgeType: null,
    image: "assets/images/prod-balsamo.jpg",
    shortDesc: "Manteca de karité, coco y caléndula · 100% seguro si lo lame.",
    description:
      "Hidrata y protege almohadillas resecas o agrietadas por el pavimento caliente, el frío o largos paseos. Se absorbe rápido y está elaborado únicamente con aceites vegetales comestibles.",
    variantsLabel: "Tamaño",
    variants: ["Lata Viajera 50g", "Lata Hogar 100g"],
    highlights: [
      "Ingredientes 100% naturales y seguros en caso de lamido",
      "Alivio visible desde las primeras aplicaciones",
      "Empaque metálico reutilizable y libre de plástico"
    ],
    featuredOrder: 9
  },
  {
    id: "bandana-plaquita-dorada",
    name: "Set Bandana Waffle + Plaquita Dorada",
    category: "Accesorios",
    price: 24.0,
    originalPrice: 29.0,
    rating: 5.0,
    reviews: 45,
    badge: "Personalizable",
    badgeType: "dark",
    image: "assets/images/prod-bandana.jpg",
    shortDesc: "Algodón waffle tono terracota con medalla grabable a medida.",
    description:
      "El toque boutique perfecto para destacar en el parque. Incluye nuestra bandana artesanal en algodón waffle súper ligero y una plaquita metálica donde grabamos el nombre de tu perrito y tu teléfono.",
    variantsLabel: "Talla",
    variants: ["Talla S (Cuello 20–32cm)", "Talla M (Cuello 32–44cm)", "Talla L (Cuello 44–56cm)"],
    highlights: [
      "Grabado láser gratuito incluido (coordínalo por WhatsApp)",
      "Algodón waffle transpirable con broches seguros",
      "Plaquita en acero inoxidable bañado en oro silenciosa"
    ],
    featuredOrder: 10
  }
];
