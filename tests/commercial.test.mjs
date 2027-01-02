import { expect, test } from "bun:test";
import { publicAmounts, pricingGroups, lineAmount, rescueOffers } from "../src/data/pricing.ts";
import { solutionPages, solutionContactTypes } from "../src/data/solutions.ts";
import { serviceAreas } from "../src/data/services.ts";
import { isContactType } from "../src/data/contact-contract.ts";
import { supportPrice } from "../src/data/support.ts";
import { webRescueCopy, webRescueOffers } from "../src/data/web-rescue.ts";

test("the approved public price references stay central and discovery-led work has no figure", () => {
  expect(publicAmounts.map(({ minimum }) => minimum)).toEqual([690, 990, 1390, 1990, 3190, 49, 150]);
  expect(rescueOffers.slice(0, 2).map(({ amount }) => amount)).toEqual([99, 299]);
  expect(supportPrice.amount).toBe(publicAmounts.find(({ id }) => id === "care").minimum);
  for (const group of pricingGroups) {
    for (const offer of group.offers) {
      expect(offer.mode === "scoped" ? lineAmount(offer) === undefined : lineAmount(offer) > 0).toBe(true);
    }
  }
  expect(webRescueOffers().map((offer) => offer.price ?? offer.priceSpecification.minPrice)).toEqual(webRescueCopy.prices.filter(({ amount }) => amount).map(({ amount }) => amount));
});

test("Home leads with B2B commerce and every solution resolves to a valid consultation type", () => {
  expect(serviceAreas.map(({ id }) => id)).toEqual(["b2b", "ecommerce", "sistemas", "growth"]);
  for (const solution of solutionPages) expect(isContactType(solutionContactTypes[solution.id])).toBe(true);
});

test("the offer is three business lines in priority order, with web as a complementary service", async () => {
  const { businessLines, complementaryService } = await import("../src/data/services.ts");
  expect(businessLines.map(({ id }) => id)).toEqual(["commerce", "operations", "security"]);
  expect(businessLines.map(({ href }) => href)).toEqual(["/soluciones/b2b/", "/soluciones/sistemas/", "/soporte/"]);
  expect(complementaryService.href).toBe("/soluciones/desarrollo-web/");
  expect(isContactType("seguridad")).toBe(true);
});

test("B2B publishes every step, from the standard tool to the order portal", () => {
  const b2b = pricingGroups.find(({ id }) => id === "b2b").offers;
  expect(b2b.map((offer) => [offer.name, offer.mode, lineAmount(offer)])).toEqual([
    ["Herramienta B2B estándar", "from", 690],
    ["Piloto de entrada de pedidos", "fixed", 890],
    ["Catálogo privado B2B", "from", 2400],
    ["Portal de pedidos B2B", "from", 3400],
  ]);
});
