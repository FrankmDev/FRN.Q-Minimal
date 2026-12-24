/**
 * Single source of truth for the commercial offer.
 *
 * Two layers:
 * - `businessLines`: the three commercial lines of FRN.Q, in priority order.
 *   They drive the Home Services section, the About specialities and the
 *   `knowsAbout` schema.
 *     1. COMERCIO & SISTEMAS B2B (Commerce & Business Systems) — main line
 *     2. OPERACIONES & INTEGRACIONES (Operations & Integrations)
 *     3. SEGURIDAD & FIABILIDAD (Security & Reliability)
 * - `serviceAreas`: the solution pages behind those lines. B2B and Ecommerce
 *   belong to line 1, Operaciones to line 2; Web corporativa & SEO is a
 *   complementary service and never leads the positioning. Line 3 lives on
 *   `/soporte/` (maintenance and applied security), not on a solution page.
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
    title: "Operaciones & Integraciones",
    problem:
      "Tu equipo repite tareas, mueve datos a mano y depende de varias herramientas que no comparten la misma información.",
    short:
      "Diseña e implanta automatizaciones, integraciones y soluciones de IA para conectar herramientas, procesar información y reducir tareas manuales, con validación y supervisión donde importa.",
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
      "Diseño e implantación de flujos automatizados y soluciones de IA, con revisión humana",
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

export interface BusinessLine {
  num: string;
  id: "commerce" | "operations" | "security";
  /** Public Spanish title of the line. */
  title: string;
  /** English line name shared with frnq.studio, shown as a mono kicker. */
  line: string;
  audience: string;
  problem: string;
  short: string;
  href: string;
  linkLabel: string;
  /** Other routes that belong to the same line. */
  related?: { href: string; label: string }[];
}

export const businessLines: BusinessLine[] = [
  {
    num: "01",
    id: "commerce",
    title: "Comercio & Sistemas B2B",
    line: "Commerce & Business Systems",
    audience: "Fabricantes, distribuidores y mayoristas",
    problem:
      "Tus clientes profesionales piden tarifas y hacen pedidos por email, teléfono o WhatsApp, y el catálogo, las cuentas y los precios se gestionan por separado.",
    short:
      "Catálogos privados, portales para clientes profesionales, validación de empresas, roles, tarifas por cliente, presupuestos y pedidos; también ecommerce y aplicaciones de gestión.",
    href: "/soluciones/b2b/",
    linkLabel: "Ver portales B2B",
    related: [{ href: "/soluciones/ecommerce/", label: "Ecommerce & Shopify" }],
  },
  {
    num: "02",
    id: "operations",
    title: "Operaciones & Integraciones",
    line: "Operations & Integrations",
    audience: "Empresas con herramientas desconectadas",
    problem:
      "Los datos de productos, clientes y pedidos se copian a mano entre la tienda, el CRM, el ERP y las hojas de cálculo.",
    short:
      "Integraciones por API, sincronización de datos, automatización administrativa e implantación de IA en flujos concretos: documentos, clasificación, consulta y procesamiento asistido, con revisión humana y límites definidos.",
    href: "/soluciones/sistemas/",
    linkLabel: "Ver integraciones",
  },
  {
    num: "03",
    id: "security",
    title: "Seguridad & Fiabilidad",
    line: "Security & Reliability",
    audience: "Empresas con una web, tienda o sistema en marcha",
    problem:
      "Nadie revisa quién tiene acceso a qué, dónde están las credenciales ni si las copias de seguridad se pueden recuperar.",
    short:
      "Revisión de usuarios, permisos y autenticación, políticas de acceso a datos, secretos, dependencias y despliegues; copias, mantenimiento preventivo y mejoras.",
    href: "/soporte/",
    linkLabel: "Ver mantenimiento",
  },
];

/** Complementary service: available, but outside the three-line positioning. */
export const complementaryService = {
  label: "Servicio complementario",
  title: "Web corporativa & SEO",
  href: "/soluciones/desarrollo-web/",
} as const;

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
    "Analizo el proceso y combino sistemas comerciales, automatización, IA aplicada, integraciones y seguridad según lo que necesita cada empresa. Tres líneas de trabajo, con alcance y prioridades definidos antes de implantar.",
} as const;
