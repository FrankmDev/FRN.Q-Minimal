/**
 * Single source of truth for the commercial service areas.
 *
 * Order is intentional: it drives the Home Services composition, where the
 * first entry becomes the priority feature plate.
 *   1. PORTALES & SISTEMAS B2B
 *   2. ECOMMERCE & SHOPIFY
 *   3. SISTEMAS & INTEGRACIONES
 *   4. WEB, SEO & GROWTH — shown publicly as "Web corporativa & SEO"
 *
 * Each area is sold as a solution to a business problem, not as a list of
 * technologies. `problem` states the recognisable situation; `short` states
 * the outcome. `problems` and `includes` feed the matching solution page.
 * Cross-cutting capabilities (UI/UX, frontend, integrations, SEO, analytics,
 * CRO, accessibility, performance) support these areas and are never presented
 * as separate top-level services.
 */

export interface ServiceArea {
  num: string;
  id: string;
  /** Card title used by the Services section. */
  title: string;
  /** Recognisable business problem, stated in one line. */
  problem: string;
  /** One-line outcome used by the Services card. */
  short: string;
  /** Type of business this area is for, shown as the card kicker. */
  audience: string;
  /** Link label used by the card to reach the matching page. */
  linkLabel: string;
  /** Real business problems this area addresses. */
  problems: string[];
  /** What the engagement can cover. Not a promise on every project. */
  includes: string[];
}

export const serviceAreas: ServiceArea[] = [
  {
    num: "01",
    id: "b2b",
    title: "Portales & Sistemas B2B",
    problem:
      "Tus clientes profesionales consultan tarifas y hacen pedidos por email, teléfono o mensajes, mientras el equipo gestiona cuentas y referencias por separado.",
    short:
      "Ordena el canal mayorista con cuentas verificadas, tarifas por cliente, catálogo privado y pedidos en un mismo portal.",
    audience: "Fabricantes, mayoristas y distribuidores",
    linkLabel: "Ver soluciones B2B",
    problems: [
      "Dar de alta y validar empresas antes de mostrarles catálogo y precios",
      "Gestionar referencias, tarifas restringidas, roles y condiciones por cuenta",
      "Recibir pedidos y solicitudes de presupuesto entre email, teléfono y hojas de cálculo",
      "Coordinar al comprador y al equipo comercial sin un recorrido claro de seguimiento",
    ],
    includes: [
      "Registro y validación de empresas; usuarios, roles y permisos según el alcance",
      "Catálogo privado, referencias y precios o tarifas restringidas por cuenta",
      "Solicitudes de presupuesto, pedidos, reposición y seguimiento comercial",
      "CRM, ERP u otras conexiones solo cuando sean necesarias y viables",
    ],
  },
  {
    num: "02",
    id: "ecommerce",
    title: "Ecommerce & Shopify",
    problem:
      "Necesitas abrir o mejorar un canal de venta online sin separar la tienda de la gestión de catálogo, stock y pedidos.",
    short:
      "Ecommerce sobre Shopify o a medida, con catálogo, variantes, compra y operación definidos como un mismo recorrido.",
    audience: "Marcas que venden online",
    linkLabel: "Ver soluciones ecommerce",
    problems: [
      "Vender online sin que el catálogo, el stock y los pedidos se descuadren",
      "Depender de una tienda lenta o difícil de gestionar",
      "No saber qué producto, canal o campaña funciona de verdad",
    ],
    includes: [
      "Diseño y desarrollo de tienda sobre Shopify o a medida",
      "Catálogo, variantes, precios y gestión de producto",
      "Checkout, pagos, envíos y fiscalidad",
      "Analítica y medición de conversión",
    ],
  },
  {
    num: "03",
    id: "sistemas",
    title: "Sistemas & Integraciones",
    problem:
      "Tu equipo repite tareas, mueve datos a mano y depende de varias herramientas que no comparten la misma información.",
    short:
      "Conecta herramientas y ordena flujos de trabajo para reducir duplicidades, errores y tareas manuales; IA solo cuando aporta valor y puede supervisarse.",
    audience: "Empresas con procesos y herramientas desconectados",
    linkLabel: "Ver integraciones",
    problems: [
      "Datos de venta, stock, facturación o CRM repartidos en sistemas que no se hablan",
      "Tareas repetitivas que consumen horas y generan errores",
      "Pedidos y solicitudes que se copian a mano entre email, teléfono y hojas de cálculo",
      "Sin una vista clara de qué se ha hecho, qué falta y en qué estado está cada pedido",
      "Procesos internos que solo funcionan si los hace una persona concreta",
    ],
    includes: [
      "Integraciones entre herramientas y servicios que ya usas",
      "Automatización de flujos internos, con IA aplicada donde encaja y revisión humana",
      "Herramientas internas, paneles y aplicaciones a medida",
      "Consolidación y medición de datos",
    ],
  },
  {
    num: "04",
    id: "growth",
    title: "Web corporativa & SEO",
    problem:
      "Tu web no explica bien tu actividad, no aparece en búsquedas relevantes o no facilita que un posible cliente contacte.",
    short:
      "Web corporativa, rendimiento y SEO técnico para explicar mejor tu actividad y facilitar que te encuentren y contacten.",
    audience: "Empresas y profesionales",
    linkLabel: "Ver diseño web y SEO",
    problems: [
      "Web que no comunica lo que haces ni genera consultas",
      "Una web antigua, lenta o rota que conviene recuperar antes de rehacerla",
      "No aparecer en búsquedas locales o sectoriales",
      "Tomar decisiones sin datos fiables de tráfico y conversión",
    ],
    includes: [
      "Diseño y desarrollo web, frontend y accesibilidad",
      "Reparación, recuperación y ampliación de webs existentes",
      "WordPress, Elementor y WooCommerce: diagnóstico, ajustes y mejoras",
      "SEO técnico y local, Search Console y Perfil de Empresa en Google",
      "Analítica, eventos y medición de conversión",
      "CRO, rendimiento y mejora continua",
      "Apoyo de IA en contenido y mantenimiento, con revisión manual",
    ],
  },
];

/**
 * Section header copy for the Services block.
 *
 * Both title lines are kept to a similar length so the `title-mark` slab sits
 * on a line comparable to the first one; an oversized second line squeezes the
 * lead paragraph beside it.
 */
export const servicesCopy = {
  label: "Servicios",
  titleLine: "Para vender.",
  titleHighlight: "Y para operar.",
  lead:
    "Portales B2B, ecommerce, integraciones y desarrollo web. Soluciones distintas para ordenar el canal comercial, conectar la operación y facilitar la relación con tus clientes.",
} as const;
