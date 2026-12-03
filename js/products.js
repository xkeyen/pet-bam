/**
 * ============================================================
 * CATÁLOGO DE PRODUCTOS — BAMBI BOUTIQUE (PRECIOS EN SOLES S/)
 * ============================================================
 * 16 productos curados para perros: vitaminas, suplementos,
 * paseo, descanso, alimentación, juguetes, cuidado y accesorios.
 */
window.BAMBI_PRODUCTS = [
  {
    id: "multivitaminico-bambi-vital",
    name: 'Multivitamínico Masticable "Bambi Vital"',
    category: "Salud & Vitaminas",
    price: 89.0,
    originalPrice: 105.0,
    rating: 5.0,
    reviews: 81,
    badge: "Más vendido",
    badgeType: "accent",
    featured: true,
    image: "assets/images/prod-vitaminas.svg",
    shortDesc: "Vitaminas A, C, D3, E, complejo B y probióticos en premios suaves.",
    description:
      "Fórmula diaria completa en deliciosos masticables sabor hígado suave que fortalecen el sistema inmune, elevan su energía y mejoran la digestión. Apto desde cachorros hasta adultos.",
    variantsLabel: "Presentación",
    variants: ["Frasco 60 chews", "Frasco 120 chews"],
    highlights: [
      "Complejo multivitamínico + probióticos activos para flora intestinal",
      "Textura suave y sabor natural irresistible (sin azúcar ni colorantes)",
      "Ideal para reforzar defensas, apetito y vitalidad diaria"
    ],
    featuredOrder: 1
  },
  {
    id: "arnes-bambi-walk",
    name: 'Arnés Ergonómico "Bambi Walk"',
    category: "Paseo",
    price: 119.0,
    originalPrice: 145.0,
    rating: 4.9,
    reviews: 64,
    badge: "Más vendido",
    badgeType: "accent",
    featured: true,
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
    featuredOrder: 2
  },
  {
    id: "aceite-salmon-omega3",
    name: "Aceite de Salmón Puro Omega-3 & 6",
    category: "Salud & Vitaminas",
    price: 78.0,
    originalPrice: null,
    rating: 4.9,
    reviews: 69,
    badge: "Pelo brillante",
    badgeType: "sage",
    featured: true,
    image: "assets/images/prod-omega3.svg",
    shortDesc: "Prensado en frío para pelaje sedoso, piel hidratada y menos caída.",
    description:
      "Suplemento líquido 100% natural rico en EPA y DHA. Reduce notablemente la caída de pelo, alivia la piel seca y mantiene el manto largo y ondulado (como el de los Cocker Spaniel) súper brillante.",
    variantsLabel: "Tamaño",
    variants: ["Frasco 250ml", "Frasco 500ml"],
    highlights: [
      "Dosificador pump práctico: agrégalo directo sobre su comida",
      "Aporta brillo intenso y reduce resequedad o alergias cutáneas",
      "Apoya la salud cardiovascular y cognitiva en todas las etapas"
    ],
    featuredOrder: 3
  },
  {
    id: "cama-nube-ortopedica",
    name: "Cama Nube Ortopédica Avena",
    category: "Descanso",
    price: 229.0,
    originalPrice: 269.0,
    rating: 5.0,
    reviews: 48,
    badge: "Nuevo",
    badgeType: "dark",
    featured: true,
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
    badgeType: "sage",
    featured: false,
    image: "assets/images/prod-articulaciones.svg",
    shortDesc: "Masticables con glucosamina, MSM y cúrcuma para caderas fuertes.",
    description:
      "Cuida las articulaciones y cartílagos de tu perrito hoy para que siga corriendo feliz mañana. Ideal para perros activos, razas medianas/grandes o adultos mayores con rigidez.",
    variantsLabel: "Presentación",
    variants: ["Frasco 60 chews", "Frasco 120 chews"],
    highlights: [
      "Con glucosamina, condroitina, MSM y cúrcuma antiinflamatoria",
      "Favorece la flexibilidad, movilidad y recuperación tras paseos",
      "Fórmula avalada para uso diario continuo sin molestias gástricas"
    ],
    featuredOrder: 5
  },
  {
    id: "limpiador-auricular-botanico",
    name: "Limpiador Auricular Botánico Orejas Largas",
    category: "Cuidado",
    price: 54.0,
    originalPrice: null,
    rating: 5.0,
    reviews: 52,
    badge: "Ideal Cocker",
    badgeType: "accent",
    featured: false,
    image: "assets/images/prod-limpiador-orejas.svg",
    shortDesc: "Solución suave con aloe vera y caléndula para orejitas caídas.",
    description:
      "Especialmente pensado para razas de orejas largas como Cocker Spaniel, Beagle o Golden. Disuelve cerumen con suavidad, neutraliza malos olores y ayuda a mantener los oídos frescos y secos.",
    variantsLabel: "Presentación",
    variants: ["Frasco 120ml", "Frasco 240ml"],
    highlights: [
      "Libre de alcohol: no arde ni irrita el canal auditivo",
      "Extracto calmante de aloe vera, manzanilla y caléndula",
      "Boquilla anatómica suave para una limpieza rápida en casa"
    ],
    featuredOrder: 6
  },
  {
    id: "peluche-venadito-bambi",
    name: 'Peluche Sensorial "Venadito Bambi"',
    category: "Juguetes",
    price: 69.0,
    originalPrice: null,
    rating: 4.9,
    reviews: 53,
    badge: "Edición Bambi",
    badgeType: "accent",
    featured: false,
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
    featuredOrder: 7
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
      "Limpieza dental deliciosa todos los días. Su textura flexible con estrías masajea las encías y remueve placa bacteriana mientras la menta y la clorofila combaten el mal aliento.",
    variantsLabel: "Tamaño del perro",
    variants: ["Mini / Pequeño (14 u.)", "Mediano / Grande (10 u.)"],
    highlights: [
      "Sin granos pesados, fáciles de digerir y bajos en calorías",
      "Ayudan a prevenir sarro y gingivitis con 1 stick al día",
      "Aroma fresco a hierbabuena y perejil natural"
    ],
    featuredOrder: 8
  },
  {
    id: "correa-manos-libres",
    name: "Correa Manos Libres Arena",
    category: "Paseo",
    price: 95.0,
    originalPrice: null,
    rating: 4.8,
    reviews: 39,
    badge: null,
    badgeType: null,
    featured: false,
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
    featuredOrder: 9
  },
  {
    id: "comedero-ceramica-bambu",
    name: "Comedero Elevado Cerámica & Bambú",
    category: "Alimentación",
    price: 149.0,
    originalPrice: 175.0,
    rating: 4.9,
    reviews: 41,
    badge: "Más vendido",
    badgeType: "accent",
    featured: false,
    image: "assets/images/prod-comedero.jpg",
    shortDesc: "Doble plato de cerámica artesanal sobre base de bambú.",
    description:
      "Eleva la hora de comer cuidando la postura cervical y favoreciendo una mejor digestión. Sus platos de cerámica pesada sin plomo evitan bacterias y combinan con cualquier rincón de tu hogar.",
    variantsLabel: "Tamaño",
    variants: ["Talla S (400ml c/u)", "Talla M (850ml c/u)"],
    highlights: [
      "Cerámica higiénica apta para lavavajillas (anti-acné canino)",
      "Soporte de bambú natural sellado contra la humedad",
      "Almohadillas antideslizantes silenciosas"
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
    shortDesc: "Cepillo ergonómico con puntas suaves y bruma sin enjuague.",
    description:
      "Mantén el pelaje libre de nudos y súper esponjoso entre baños. Ideal para orejas largas y mantos sedosos como el de Bambi: desenreda sin tirones y deja un aroma ligero a algodón limpio.",
    variantsLabel: "Tipo de pelo",
    variants: ["Pelo Medio / Largo", "Pelo Rizado / Abundante"],
    highlights: [
      "Cerdas con puntas protegidas que masajean sin raspar la piel",
      "Spray desenredante vegano con aceite de argán y avena",
      "Mango ergonómico de bambú sustentable"
    ],
    featuredOrder: 11
  },
  {
    id: "snacks-salmon-camote",
    name: "Snacks Naturales Salmón y Camote",
    category: "Alimentación",
    price: 45.0,
    originalPrice: null,
    rating: 5.0,
    reviews: 72,
    badge: "Orgánico",
    badgeType: "sage",
    featured: false,
    image: "assets/images/prod-snacks.jpg",
    shortDesc: "Horneados artesanalmente, ricos en Omega-3 y sin conservantes.",
    description:
      "Premios irresistibles elaborados con salmón fresco, camote peruano y avena sin gluten. Ideales para entrenamiento diario o consentir a tu perrito mientras cuidas el brillo de su pelaje.",
    variantsLabel: "Presentación",
    variants: ["Bolsa 200g", "Pack Ahorro 450g"],
    highlights: [
      "100% ingredientes grado humano, sin harinas refinadas",
      "Ricos en Omega-3 para piel sana y pelo brillante",
      "Textura crujiente fácil de partir para premios de paseo"
    ],
    featuredOrder: 12
  },
  {
    id: "set-juguetes-ecorope",
    name: "Set Interactivo Eco-Rope & Pelota",
    category: "Juguetes",
    price: 75.0,
    originalPrice: 89.0,
    rating: 4.8,
    reviews: 29,
    badge: "Pack x2",
    badgeType: "sage",
    featured: false,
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
    featuredOrder: 13
  },
  {
    id: "shampoo-avena-manzanilla",
    name: "Shampoo Botánico Avena & Manzanilla",
    category: "Cuidado",
    price: 62.0,
    originalPrice: null,
    rating: 4.9,
    reviews: 57,
    badge: "Orgánico",
    badgeType: "sage",
    featured: false,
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
    featuredOrder: 14
  },
  {
    id: "balsamo-patitas-nariz",
    name: "Bálsamo Reparador Patitas y Nariz",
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
      "Hidrata y protege almohadillas resecas o agrietadas por el pavimento caliente, la playa o largos paseos. Se absorbe rápido y está elaborado únicamente con aceites vegetales comestibles.",
    variantsLabel: "Tamaño",
    variants: ["Lata Viajera 50g", "Lata Hogar 100g"],
    highlights: [
      "Ingredientes 100% naturales y seguros en caso de lamido",
      "Alivio visible desde las primeras aplicaciones",
      "Empaque metálico reutilizable y libre de plástico"
    ],
    featuredOrder: 15
  },
  {
    id: "bandana-plaquita-dorada",
    name: "Set Bandana Waffle + Plaquita Dorada",
    category: "Accesorios",
    price: 79.0,
    originalPrice: 95.0,
    rating: 5.0,
    reviews: 45,
    badge: "Personalizable",
    badgeType: "dark",
    featured: false,
    image: "assets/images/prod-bandana.jpg",
    shortDesc: "Algodón waffle tono terracota con medalla grabable a medida.",
    description:
      "El toque boutique perfecto para destacar en el parque. Incluye nuestra bandana artesanal en algodón waffle súper ligero y una plaquita metálica donde grabamos el nombre de tu perrito y tu celular.",
    variantsLabel: "Talla",
    variants: ["Talla S (Cuello 20–32cm)", "Talla M (Cuello 32–44cm)", "Talla L (Cuello 44–56cm)"],
    highlights: [
      "Grabado láser gratuito incluido (coordínalo por WhatsApp)",
      "Algodón waffle transpirable con broches seguros",
      "Plaquita en acero inoxidable bañado en oro silenciosa"
    ],
    featuredOrder: 16
  }
];
