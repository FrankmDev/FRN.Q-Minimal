/**
 * Single source of truth for `/fabricacion-3d/`.
 *
 * Secondary line in commercial validation. Rules:
 * - No client case, metric or price is published until one exists.
 * - Images are conceptual renders and say so next to the image.
 * - No food contact, heat, dishwasher or allergen-validation claims.
 */

export interface FabricationFamily {
  num: string;
  title: string;
  audience: string;
  description: string;
  pieces: readonly string[];
}

export interface FabricationStep {
  title: string;
  description: string;
}

export const fabricationPath = "/fabricacion-3d/";

export const fabricationCopy = {
  label: "Fabricación 3D",
  eyebrow: "Piezas para empresas · Series cortas",
  titleLine: "Piezas propias,",
  titleHighlight: "no de catálogo.",
  intro:
    "Diseño y fabrico en Granada piezas impresas en 3D con la identidad de tu empresa: señalización de mesa y bufé, portaprecios y elementos de mostrador. Apruebas una muestra física antes de encargar la serie.",
  audience: "hostelería, catering, eventos, pastelerías, cafeterías y comercios con más de un punto de uso.",
  meta: {
    title: "Fabricación 3D para hostelería y eventos | FRN.Q",
    description:
      "Señalización de mesa y bufé, portaprecios y piezas de mostrador impresas en 3D con la identidad de tu empresa. Muestra física antes de la serie.",
  },
  render: {
    note: "Visualización conceptual. Nombres, platos y precios de ejemplo.",
    tableAlt:
      "Conjunto de tres piezas mate en negro y blanco: cartel de estación, identificador de plato con ficha y número de mesa",
    counterAlt:
      "Cartel de mostrador blanco y tres portaprecios negros con ficha intercambiable",
  },
  families: {
    tag: "Qué fabrico",
    title: "Tres familias que se usan a diario.",
  },
  order: {
    tag: "Cómo se encarga",
    title: "Primero la muestra. Después, la serie.",
  },
  limits: {
    tag: "Límites",
    title: "Lo que conviene saber antes.",
  },
  faqTitle: "Antes de encargar",
  cta: {
    label: "Pedir una propuesta",
    lead: "Cuéntame dónde se usará la pieza, cuántas necesitas y para cuándo.",
    type: "fabricacion",
  },
} as const;

export const fabricationFamilies: readonly FabricationFamily[] = [
  {
    num: "01",
    title: "Mesa y bufé",
    audience: "Catering, hoteles y salones",
    description:
      "Un mismo diseño para toda la sala. La ficha se cambia sin sustituir el soporte.",
    pieces: ["Identificador de plato con ficha", "Número de mesa", "Señal de reservado", "Cartel de estación"],
  },
  {
    num: "02",
    title: "Vitrina y mostrador",
    audience: "Pastelerías, heladerías y cafeterías",
    description:
      "Precios legibles y una presentación igual en todas las tiendas.",
    pieces: ["Portaprecios con ficha", "Cartel de mostrador", "Expositor de producto", "Portatarjetas"],
  },
  {
    num: "03",
    title: "Eventos y marca",
    audience: "Agencias, ferias y comercios",
    description:
      "Piezas para una fecha o una campaña, en cantidades que no justifican un molde.",
    pieces: ["Señalización de acreditación", "Placa con identidad propia", "Llavero", "Pieza a medida"],
  },
];

export const fabricationSteps: readonly FabricationStep[] = [
  {
    title: "Uso y cantidad",
    description: "Dónde va la pieza, cómo se limpia, cuántas hacen falta y para qué fecha.",
  },
  {
    title: "Propuesta visual",
    description: "Forma, color y texto con tu identidad, con las medidas indicadas.",
  },
  {
    title: "Muestra física",
    description: "Una unidad para comprobar tamaño, lectura y estabilidad en tu local.",
  },
  {
    title: "Serie",
    description: "Presupuesto cerrado por cantidad y fabricación por lotes, con fecha de entrega por escrito.",
  },
];

export const fabricationLimits: readonly string[] = [
  "Las piezas no están pensadas para tocar alimentos ni bebidas.",
  "No son aptas para lavavajillas, hornos ni superficies calientes. Se limpian con un paño húmedo.",
  "La información de platos y alérgenos la aporta y la verifica tu empresa.",
  "Solo reproduzco marcas y logotipos que tengas derecho a usar.",
];

export const fabricationFaqs: readonly { q: string; a: string }[] = [
  {
    q: "¿Cuál es la cantidad mínima?",
    a: "Depende de la pieza. Las series cortas encajan bien, pero una sola unidad rara vez compensa el diseño. Te lo digo antes de preparar la propuesta.",
  },
  {
    q: "¿Cuánto cuesta cada pieza?",
    a: "Depende del tamaño, el tiempo de fabricación, los colores y la cantidad. El precio se cierra por escrito después de aprobar la muestra.",
  },
  {
    q: "¿Puedo cambiar los textos más adelante?",
    a: "Sí, en las piezas con ficha: recibes una plantilla editable para imprimirla tú. Los textos en relieve son fijos.",
  },
  {
    q: "¿Qué material usas?",
    a: "PLA o PETG, según la zona de uso. El acabado es mate y las líneas de capa son finas, pero visibles de cerca.",
  },
];
