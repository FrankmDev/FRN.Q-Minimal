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
  tagline: "Soluciones para empresas · Automatización, IA y sistemas",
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
    "FRN.Q es el estudio técnico independiente de Francisco Muñoz, en Granada, que ayuda a empresas de toda España a mejorar cómo venden, gestionan información y operan. Analiza procesos y diseña, implanta e integra soluciones de comercio digital, sistemas empresariales, automatización e IA aplicada, con seguridad, pruebas y mantenimiento proporcionados al alcance.",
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
