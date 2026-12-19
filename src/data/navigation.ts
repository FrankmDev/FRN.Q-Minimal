/**
 * Single source of truth for navigation and the contact CTA.
 *
 * Primary items mix home anchors (sections without a dedicated route:
 * servicios, sobre-mi, contacto) with real subpages (casos, precios,
 * soporte), so the header works from any route, including case, legal or
 * solution pages. frnq.studio is linked externally only as STUDIO ↗
 * (textual secondary link); HABLEMOS remains the only highlighted CTA.
 */

import { complementaryService, serviceAreas } from "./services";
import { getSolutionForService, solutionPath } from "./solutions";

export interface NavItem {
  href: string;
  label: string;
}

/** Header primary navigation, in commercial order. */
export const navItems: NavItem[] = [
  { href: "/#servicios", label: "Soluciones" },
  { href: "/casos/", label: "Casos" },
  { href: "/precios/", label: "Precios" },
  { href: "/soporte/", label: "Mantenimiento" },
  { href: "/#sobre-mi", label: "Estudio" },
  { href: "/#contacto", label: "Contacto" },
];

/**
 * Secondary destinations: real routes without a slot in the primary bar.
 * Rendered as the mobile menu "Más" index; the footer index carries the
 * full set.
 */
export const secondaryNavItems: NavItem[] = [
  { href: "/guias/", label: "Guías" },
];

export interface SolutionNavItem {
  href: string;
  label: string;
  short: string;
  num: string;
}

/**
 * Solution routes in commercial order: the three business lines (B2B and
 * Ecommerce under Comercio & Sistemas B2B, then Operaciones & Integraciones,
 * then Seguridad & Mantenimiento on `/soporte/`). Rendered as the desktop
 * "Soluciones" dropdown and the mobile menu group.
 */
const lineAreaIds = ["b2b", "ecommerce", "sistemas"] as const;

export const solutionNav: SolutionNavItem[] = [
  ...lineAreaIds.flatMap((id) => {
    const area = serviceAreas.find((item) => item.id === id);
    const solution = getSolutionForService(id);
    if (!area || !solution) return [];
    return [{ href: solutionPath(solution.slug), label: area.title, short: area.short }];
  }),
  {
    href: "/soporte/",
    label: "Seguridad & Mantenimiento",
    short: "Permisos, accesos, copias, actualizaciones y mantenimiento preventivo de lo que ya funciona.",
  },
].map((item, index) => ({ ...item, num: String(index + 1).padStart(2, "0") }));

/** The complementary service, closing the Soluciones group below a rule. */
export const complementaryNav = {
  href: complementaryService.href,
  label: complementaryService.title,
  short: "Webs corporativas, reparación de webs existentes y SEO técnico.",
  tag: "Complementario",
} as const;

/** Header action. Primary conversion path into the contact section. */
export const headerCta = {
  label: "Hablemos",
  href: "/#contacto",
} as const;
