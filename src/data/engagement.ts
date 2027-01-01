/**
 * Single source of truth for engagement, pricing philosophy and FAQ.
 *
 * PRICING RULES
 * - No fixed public price list. Prices are scope-specific and agreed after
 *   discovery.
 * - No guaranteed ROI, no invented metrics, no outcome promises.
  * - Form budget options live in contact-contract.ts, not a quote.
 */

import { formatPrice, getPublicAmount } from "./pricing";

export interface FaqItem {
  q: string;
  a: string;
}

// The CARE figure is read from pricing.ts so the FAQ can never drift from
// /precios/ and /soporte/ (same pattern as support.ts).
const careAmount = getPublicAmount("care");

export const faqItems: FaqItem[] = [
  {
    q: "¿Por dónde empezamos?",
    a: "Por un solo problema. Me cuentas cómo trabajas hoy y qué te frena, y te digo si puedo ayudar. Si hace falta analizarlo a fondo o revisar la seguridad, acordamos alcance y precio antes de empezar.",
  },
  {
    q: "¿Cuánto cuesta un proyecto?",
    a: "Consulta los precios de partida para webs, tiendas y mantenimiento. Tras revisar tus necesidades, concretamos una propuesta por escrito con alcance, entregables, calendario y coste. La herramienta B2B estándar y el piloto de pedidos tienen precio publicado; el portal B2B y los sistemas a medida se valoran según el proceso.",
  },
  {
    q: "¿Cuánto tarda un proyecto?",
    a: "Definimos el calendario antes de empezar, según alcance, contenidos e integraciones. La propuesta recoge las fases y dependencias para que sepas qué esperar.",
  },
  {
    q: "¿Qué pasa después del lanzamiento?",
    a: "Entrego documentación y accesos. Si lo necesitas, puedo seguir con mejoras y mantenimiento. En los proyectos que lo incluyen, tienes acceso a FRN.Q Portal, un espacio privado para consultar la información y los materiales del proyecto.",
  },
  {
    q: "¿Puedo contratar solo el mantenimiento?",
    a: careAmount && careAmount.billing === "monthly"
      ? `Sí. El plan CARE parte de ${formatPrice(careAmount.minimum)}/mes para contenido, ajustes y pequeñas mejoras, sin permanencia obligatoria. También puedo hacerme cargo de webs hechas por terceros si son mantenibles; antes reviso su estado y sus accesos.`
      : "Sí. El alcance del mantenimiento se acuerda por escrito según lo que tu proyecto necesite.",
  },
  {
    q: "¿Haces auditorías de seguridad o pentesting?",
    a: "No como servicio especializado: no hago pentesting, auditorías de cumplimiento ni certificaciones. Sí reviso la seguridad aplicada de webs, tiendas y sistemas: usuarios y permisos, autenticación, políticas de acceso a datos, secretos y credenciales, dependencias, copias de seguridad y configuración de despliegues, y corrijo lo que encuentro dentro del alcance acordado.",
  },
  {
    q: "¿Trabajas solo con empresas de Granada?",
    a: "No. Granada y Andalucía son mi mercado más cercano, pero trabajo en remoto con empresas de toda España.",
  },
  {
    q: "¿Puedes arreglar mi web actual?",
    a: "Sí. Empiezo por el Diagnóstico Web 360: reviso la web en marcha y te entrego un informe con hallazgos y prioridades. Su importe se descuenta de una reparación elegible contratada en los 30 días siguientes; las reparaciones mayores se presupuestan tras el diagnóstico. Trabajo con WordPress, Elementor, WooCommerce y otras plataformas.",
  },
];
