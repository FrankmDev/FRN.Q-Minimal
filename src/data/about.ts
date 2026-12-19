/**
 * Structured content for the Home "Estudio" section (About.astro).
 *
 * The intro prose stays in the component (same convention as Hero); the two
 * numbered lists live here so the commercial copy has a single source of
 * truth, like services.ts or web-rescue.ts.
 */

export interface NumberedItem {
  num: string;
  title: string;
  desc: string;
}

/**
 * Advantages of hiring FRN.Q directly, without an agency layer. They repeat the
 * three durable promises of the practice: direct contact, understanding the
 * business first and maintainable systems.
 */
export const directAdvantages: NumberedItem[] = [
  {
    num: "01",
    title: "Trato directo",
    desc: "Hablas con Francisco, que define el alcance y participa directamente en las decisiones técnicas y la implementación.",
  },
  {
    num: "02",
    title: "El negocio primero",
    desc: "Primero reviso cómo vendes, gestionas clientes y pedidos; después decido qué plataforma, integración o desarrollo tiene sentido.",
  },
  {
    num: "03",
    title: "Sistemas que puedes mantener",
    desc: "La entrega deja revisados los permisos y las credenciales, y claros los accesos, el código, la documentación y los límites del trabajo, para mantener y evolucionar el sistema después del lanzamiento.",
  },
];

/** Four-phase delivery process shown in the inverted panel. */
export const aboutProcess: NumberedItem[] = [
  {
    num: "01",
    title: "Descubrir y acotar",
    desc: "Entiendo el proceso actual, quién interviene, qué herramientas utiliza y dónde se pierde tiempo o información.",
  },
  {
    num: "02",
    title: "Diseñar",
    desc: "Defino el recorrido, los datos, los permisos y la experiencia a partir de las reglas reales del negocio.",
  },
  {
    num: "03",
    title: "Desarrollar",
    desc: "Implemento el alcance acordado y conecto las herramientas necesarias, comprobando antes sus límites y posibilidades.",
  },
  {
    num: "04",
    title: "Probar, lanzar y mantener",
    desc: "Pruebo los recorridos, los permisos y los escenarios acordados, publico y entrego accesos y documentación. Si lo acordamos, sigo manteniendo y evolucionando el sistema.",
  },
];
