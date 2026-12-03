/**
 * ============================================================
 * CATÁLOGO DE PRODUCTOS — BAMBIPET PERÚ (SOLES S/)
 * ============================================================
 * 16 productos para perros en 7 categorías:
 * Salud & Vitaminas, Paseo, Descanso, Alimentación, Juguetes,
 * Cuidado y Accesorios.
 */
window.BAMBI_PRODUCTS = [
  {
    id: "multivitaminico-provital",
    name: "Multivitamínico Masticable Pro-Vital",
    category: "Salud & Vitaminas",
    price: 89.0,
    originalPrice: 109.0,
    rating: 5.0,
    reviews: 81,
    badge: "-18% DTO",
    badgeType: "accent",
    featured: true,
    image: "assets/images/prod-vitaminas.svg",
    shortDesc: "Vitaminas A, C, D3, E, complejo B y probióticos en masticables suaves.",
    description:
      "Fórmula diaria completa en masticables suaves que fortalecen el sistema inmune, elevan su energía y mejoran la digestión. Apto para cachorros, adultos y seniors de todas las razas.",
    variantsLabel: "Presentación",
    variants: ["Frasco 60 chews", "Frasco 120 chews"],
    highlights: [
      "Complejo multivitamínico + probióticos activos para flora intestinal",
      "Textura blanda y sabor natural sin azúcar ni colorantes",
      "Refuerza defensas, apetito y vitalidad diaria"
    ],
    featuredOrder: 1
  },
  {
    id: "arnes-ergonomico-comfort",
    name: "Arnés Ergonómico Antitirones Comfort",
    category: "Paseo",
    price: 119.0,
    originalPrice: 145.0,
    rating: 4.9,
    reviews: 64,
    badge: "Más vendido",
    badgeType: "accent",
    featured: true,
    image: "assets/images/prod-arnes.jpg",
    shortDesc: "Acolchado respirable antitirones con herrajes metálicos reforzados.",
    description:
      "Diseñado para proteger el cuello y el pecho de tu perro en cada paseo. Su interior acolchado y ajuste en 4 puntos evitan rozaduras y brindan control seguro sin tirones.",
    variantsLabel: "Talla",
    variants: ["Talla XS", "Talla S", "Talla M", "Talla L"],
    highlights: [
      "Sistema antitirones con doble anilla (pecho y espalda)",
      "Interior acolchado transpirable para paseos largos",
      "Herrajes metálicos resistentes al agua y al desgaste"
    ],
    featuredOrder: 2
  },
  {
    id: "aceite-salmon-omega3",
    name: "Aceite de Salmón Puro Omega-3 & 6",
    category: "Salud & Vitaminas",
    price: 78.0,
    originalPrice: 92.0,
    rating: 4.9,
    reviews: 69,
    badge: "Pelo brillante",
    badgeType: "sage",
    featured: true,
    image: "assets/images/prod-omega3.svg",
    shortDesc: "Prensado en frío para pelaje sedoso, piel hidratada y menos caída.",
    description:
      "Suplemento líquido 100% natural rico en EPA y DHA. Reduce la caída excesiva de pelo, alivia la resequedad cutánea y aporta brillo intenso al pelaje de razas de pelo corto o largo.",
    variantsLabel: "Tamaño",
    variants: ["Frasco 250ml", "Frasco 500ml"],
    highlights: [
      "Dosificador pump práctico: agrégalo directo sobre su alimento",
      "Aporta brillo al manto y alivia picazón por piel seca",
      "Apoya la salud cardiovascular y cognitiva en todas las edades"
    ],
    featuredOrder: 3
  },
  {
    id: "cama-nube-ortopedica",
    name: "Cama Ortopédica Viscoelástica Premium",
    category: "Descanso",
    price: 229.0,
    originalPrice: 279.0,
    rating: 5.0,
    reviews: 48,
    badge: "-18% DTO",
    badgeType: "accent",
    featured: true,
    image: "assets/images/prod-cama.jpg",
    shortDesc: "Espuma viscoelástica con bordes mullidos y funda desmontable lavable.",
    description:
      "Descanso profundo que protege las articulaciones de tu perro. Combina una base ortopédica de alta densidad con bordes elevados que le dan soporte cervical y sensación de seguridad.",
    variantsLabel: "Tamaño",
    variants: ["Pequeña (60cm)", "Mediana (80cm)", "Grande (100cm)"],
    highlights: [
      "Base de espuma viscoelástica ortopédica de alta densidad",
      "Funda desmontable con cierre, lavable en lavadora",
      "Base antideslizante e impermeable para mayor durabilidad"
    ],
    featuredOrder: 4
  },
  {
    id: "condroprotector-articular",
    name: "Condroprotector Glucosamina + Condroitina",
    category: "Salud & Vitaminas",
    price: 96.0,
    originalPrice: null,
    rating: 4.9,
    reviews: 37,
    badge: "Salud articular",
    badgeType: "dark",
    featured: false,
    image: "assets/images/prod-articulaciones.svg",
    shortDesc: "Masticables con glucosamina, MSM y cúrcuma para caderas fuertes.",
    description:
      "Cuida las articulaciones y cartílagos de tu perro para mantenerlo ágil y activo. Recomendado para perros deportivos, razas medianas/grandes o perros adultos con rigidez.",
    variantsLabel: "Presentación",
    variants: ["Frasco 60 chews", "Frasco 120 chews"],
    highlights: [
      "Con glucosamina, condroitina, MSM y cúrcuma natural",
      "Favorece la flexibilidad, movilidad y recuperación diaria",
      "Fórmula segura para uso continuo sin molestias gástricas"
    ],
    featuredOrder: 5
  },
  {
    id: "limpiador-auricular-botanico",
    name: "Limpiador Auricular Botánico Sin Alcohol",
    category: "Cuidado",
    price: 54.0,
    originalPrice: null,
    rating: 5.0,
    reviews: 52,
    badge: "Higiene suave",
    badgeType: "sage",
    featured: false,
    image: "assets/images/prod-limpiador-orejas.svg",
    shortDesc: "Solución con aloe vera y caléndula que limpia y previene malos olores.",
    description:
      "Higiene semanal segura para todo tipo de orejas, especialmente útil en razas de orejas caídas. Disuelve el cerumen con suavidad, refresca el canal auditivo y evita irritaciones.",
    variantsLabel: "Presentación",
    variants: ["Frasco 120ml", "Frasco 240ml"],
    highlights: [
      "Libre de alcohol: no arde ni irrita los oídos sensibles",
      "Extracto calmante de aloe vera, manzanilla y caléndula",
      "Boquilla anatómica suave para limpieza práctica en casa"
    ],
    featuredOrder: 6
  },
  {
    id: "sticks-dentales-menta",
    name: "Sticks Dentales Naturales Menta & Clorofila",
    category: "Alimentación",
    price: 42.0,
    originalPrice: null,
    rating: 4.8,
    reviews: 61,
    badge: "Aliento fresco",
    badgeType: "sage",
    featured: false,
    image: "assets/images/prod-dental.svg",
    shortDesc: "Masticables estriados que reducen el sarro y refrescan el aliento.",
    description:
      "Limpieza dental diaria que disfrutan como premio. Su textura estriada masajea las encías y ayuda a remover placa bacteriana mientras la menta y clorofila combaten el mal aliento.",
    variantsLabel: "Tamaño del perro",
    variants: ["Mini / Pequeño (14 u.)", "Mediano / Grande (10 u.)"],
    highlights: [
      "Bajos en calorías y fáciles de digerir",
      "Ayudan a prevenir sarro y placa con 1 stick diario",
      "Aroma fresco natural a menta y perejil"
    ],
    featuredOrder: 7
  },
  {
    id: "peluche-sensorial-suave",
    name: "Peluche Sensorial Reforzado con Sonido",
    category: "Juguetes",
    price: 69.0,
    originalPrice: null,
    rating: 4.9,
    reviews: 53,
    badge: "Nuevo",
    badgeType: "dark",
    featured: false,
    image: "assets/images/prod-peluche.jpg",
    shortDesc: "Pana suave con costuras dobles, ojitos bordados y sonido relajante.",
    description:
      "Juguete de compañía confeccionado en pana resistente y felpa suave, con detalles 100% bordados (sin piezas plásticas pequeñas) y sonido crinkle estimulante para horas de juego seguro.",
    variantsLabel: "Tamaño",
    variants: ["Estándar (24cm)", "Mini Cachorro (16cm)"],
    highlights: [
      "Detalles 100% bordados, cero piezas desprendibles",
      "Sonido crinkle suave + chirriador interior discreto",
      "Costuras dobles reforzadas para mayor duración"
    ],
    featuredOrder: 8
  },
  {
    id: "correa-manos-libres",
    name: "Correa Impermeable Manos Libres",
    category: "Paseo",
    price: 95.0,
    originalPrice: null,
    rating: 4.8,
    reviews: 39,
    badge: null,
    badgeType: null,
    featured: false,
    image: "assets/images/prod-correa.jpg",
    shortDesc: "Recubrimiento impermeable antimanchas con mosquetones reforzados.",
    description:
      "Pasea con comodidad en ciudad, parque o playa. Úsala cruzada al cuerpo, a la cintura o en la mano. Su superficie impermeable se limpia en segundos y no absorbe malos olores.",
    variantsLabel: "Longitud",
    variants: ["Estándar (1.8m)", "Multipunto (2.4m)"],
    highlights: [
      "100% impermeable, lavable y libre de olores",
      "Tacto suave antideslizante que no lastima tus manos",
      "Anilla metálica para portabolsas o accesorios"
    ],
    featuredOrder: 9
  },
  {
    id: "comedero-ceramica-bambu",
    name: "Comedero Doble Elevado Cerámica & Bambú",
    category: "Alimentación",
    price: 149.0,
    originalPrice: 175.0,
    rating: 4.9,
    reviews: 41,
    badge: "-15% DTO",
    badgeType: "accent",
    featured: false,
    image: "assets/images/prod-comedero.jpg",
    shortDesc: "Doble plato de cerámica higiénica sobre soporte elevado de bambú.",
    description:
      "Mejora la postura al comer y beber favoreciendo una digestión más cómoda. Sus platos de cerámica pesada sin plomo evitan bacterias y son súper fáciles de lavar.",
    variantsLabel: "Capacidad",
    variants: ["Talla S (400ml c/u)", "Talla M (850ml c/u)"],
    highlights: [
      "Cerámica higiénica apta para lavavajillas",
      "Soporte de bambú natural sellado contra la humedad",
      "Base con topes antideslizantes silenciosos"
    ],
    featuredOrder: 10
  },
  {
    id: "cepillo-bambu-desenredante",
    name: "Dúo Cepillo Bambú + Spray Desenredante",
    category: "Cuidado",
    price: 68.0,
    originalPrice: 82.0,
    rating: 4.9,
    reviews: 44,
    badge: "Pack x2",
    badgeType: "dark",
    featured: false,
    image: "assets/images/prod-cepillo.svg",
    shortDesc: "Cepillo con puntas redondeadas + bruma sin enjuague con argán.",
    description:
      "Mantén el pelaje libre de nudos y pelo muerto entre baños. Desenreda sin jalones, protege la piel sensible y deja un aroma fresco y suave al instante.",
    variantsLabel: "Tipo de pelaje",
    variants: ["Pelo Medio / Largo", "Pelo Rizado / Abundante"],
    highlights: [
      "Cerdas con puntas protegidas que masajean sin raspar",
      "Spray desenredante vegano con aceite de argán y avena",
      "Mango ergonómico de bambú resistente"
    ],
    featuredOrder: 11
  },
  {
    id: "snacks-salmon-camote",
    name: "Snacks Naturales de Salmón y Camote",
    category: "Alimentación",
    price: 45.0,
    originalPrice: null,
    rating: 5.0,
    reviews: 72,
    badge: "Natural",
    badgeType: "sage",
    featured: false,
    image: "assets/images/prod-snacks.jpg",
    shortDesc: "Horneados artesanalmente, ricos en Omega-3 y sin conservantes.",
    description:
      "Premios saludables elaborados con salmón, camote peruano y avena sin gluten. Perfectos para entrenamiento diario o premiar a tu perro cuidando su digestión y pelaje.",
    variantsLabel: "Presentación",
    variants: ["Bolsa 200g", "Pack Ahorro 450g"],
    highlights: [
      "100% ingredientes naturales sin harinas refinadas",
      "Ricos en Omega-3 para piel sana y pelo brillante",
      "Textura crujiente fácil de partir en trozos pequeños"
    ],
    featuredOrder: 12
  },
  {
    id: "set-juguetes-ecorope",
    name: "Set Interactivo Cuerda Algodón & Pelota",
    category: "Juguetes",
    price: 75.0,
    originalPrice: 89.0,
    rating: 4.8,
    reviews: 29,
    badge: "Pack x2",
    badgeType: "accent",
    featured: false,
    image: "assets/images/prod-juguetes.jpg",
    shortDesc: "Cuerda de algodón resistente + pelota dispensadora de snacks.",
    description:
      "Juego activo y estimulación mental en un solo pack. La cuerda limpia sus dientes jugando, mientras la pelota dispensadora se rellena con premios para reducir el estrés y aburrimiento.",
    variantsLabel: "Tamaño",
    variants: ["Perros Pequeños", "Perros Medianos / Grandes"],
    highlights: [
      "Algodón natural sin tintes tóxicos que cuida encías",
      "Pelota dispensadora en caucho natural resistente",
      "Ideal para reducir ansiedad cuando se queda en casa"
    ],
    featuredOrder: 13
  },
  {
    id: "shampoo-avena-manzanilla",
    name: "Shampoo Botánico de Avena y Manzanilla",
    category: "Cuidado",
    price: 62.0,
    originalPrice: null,
    rating: 4.9,
    reviews: 57,
    badge: "pH Canino",
    badgeType: "sage",
    featured: false,
    image: "assets/images/prod-shampoo.jpg",
    shortDesc: "Fórmula hipoalergénica sin sulfatos ni parabenos (350ml / 500ml).",
    description:
      "Limpieza suave que calma la picazón y deja el pelaje limpio, esponjoso y brillante. Formulado específicamente para el pH de la piel canina, seguro incluso para cachorros.",
    variantsLabel: "Presentación",
    variants: ["Frasco 350ml", "Familiar 500ml"],
    highlights: [
      "Sin parabenos, sulfatos ni fragancias irritantes",
      "Extracto de avena coloidal y manzanilla calmante",
      "Apto para baños frecuentes y cachorros desde 3 meses"
    ],
    featuredOrder: 14
  },
  {
    id: "balsamo-patitas-nariz",
    name: "Bálsamo Reparador de Patitas y Nariz",
    category: "Cuidado",
    price: 48.0,
    originalPrice: null,
    rating: 4.9,
    reviews: 34,
    badge: null,
    badgeType: null,
    featured: false,
    image: "assets/images/prod-balsamo.jpg",
    shortDesc: "Manteca de karité, coco y caléndula · 100% seguro si lo lame.",
    description:
      "Hidrata y repara almohadillas agrietadas por el asfalto caliente, la playa o largas caminatas. Se absorbe rápido y está hecho únicamente con ingredientes vegetales seguros.",
    variantsLabel: "Tamaño",
    variants: ["Lata Viajera 50g", "Lata Hogar 100g"],
    highlights: [
      "Ingredientes naturales seguros en caso de lamido",
      "Alivio e hidratación visible desde los primeros usos",
      "Envase metálico práctico y reutilizable"
    ],
    featuredOrder: 15
  },
  {
    id: "bandana-plaquita-dorada",
    name: "Set Bandana Algodón + Plaquita Grabable",
    category: "Accesorios",
    price: 79.0,
    originalPrice: 95.0,
    rating: 5.0,
    reviews: 45,
    badge: "Personalizable",
    badgeType: "dark",
    featured: false,
    image: "assets/images/prod-bandana.jpg",
    shortDesc: "Bandana ligera de algodón con medalla identificadora grabada.",
    description:
      "Combina estilo y seguridad en cada salida. Incluye bandana transpirable de algodón con broches cómodos y plaquita metálica con grabado láser de nombre y teléfono.",
    variantsLabel: "Talla",
    variants: ["Talla S (Cuello 20–32cm)", "Talla M (Cuello 32–44cm)", "Talla L (Cuello 44–56cm)"],
    highlights: [
      "Grabado láser gratuito incluido (coordínalo por WhatsApp)",
      "Algodón transpirable con ajuste seguro",
      "Plaquita en acero inoxidable bañado en oro resistente"
    ],
    featuredOrder: 16
  }
];
