/**
 * Single source of truth for site identity, contact and external links.
 *
 * frnq.es is the Spanish commercial surface of FRN.Q. The English,
 * professional/technical portfolio lives at frnq.studio and is linked
 * externally as STUDIO ↗ everywhere. This site is not a translation of it.
 */

export const siteConfig = {
  name: "FRN.Q",
  fullName: "Francisco Muñoz",
  tagline: "Pedidos y portales B2B · Comercio, automatización y seguridad",
  url: "https://frnq.es",
  /** Public contact address shown across the site. */
  email: "info@frnq.studio",
  /**
   * Internal delivery mailbox. Form submissions are sent here. It is the same
   * address as the public one, so no redirect is involved.
   */
  internalEmail: "info@frnq.studio",
  lang: "es",
  locale: "es_ES",
  location: {
    city: "Granada",
    region: "Andalucía",
    country: "ES",
  },
  description:
    "FRN.Q es el estudio técnico independiente de Francisco Muñoz, en Granada. Ordena los pedidos de clientes profesionales de distribuidores y fabricantes con herramientas estándar, pilotos o portales B2B a medida, y trabaja además en ecommerce, automatización e IA aplicada, seguridad y web corporativa para empresas de toda España.",
} as const;

/**
 * External portfolio. frnq.studio is the English professional/technical
 * surface; it is linked, never merged, into the commercial site.
 */
export const portfolioLink = {
  label: "STUDIO",
  title: "Portfolio técnico de sistemas empresariales, automatización y comercio digital", 
  href: "https://frnq.studio/",
} as const;

export interface SocialLink {
  label: string;
  title: string;
  href: string;
}

export const socialLinks: SocialLink[] = [
  { label: "GH", title: "GitHub", href: "https://github.com/FrankmDev" },
];
