// node js/model.test.mjs — compara el modelo con los valores calculados del Excel.
import assert from "node:assert/strict";
import { model, SCENARIOS } from "./model.js";

const near = (a, b, tol = 1e-6) => assert.ok(Math.abs(a - b) < tol, `${a} != ${b}`);
const excel = {
  pesimista: { wishlists: 27500, copies: 8250, income: 59400, cac: 12.13547237, roi: -0.4066980024, ros: -0.6854822737 },
  base: { wishlists: 45000, copies: 20250, income: 145800, cac: 4.944081336, roi: 0.4562867215, ros: 0.3133220366 },
  optimista: { wishlists: 60000, copies: 36000, income: 259200, cac: 2.781045752, roi: 1.588954172, ros: 0.6137436456 },
};
for (const [k, x] of Object.entries(excel)) {
  const m = model(SCENARIOS[k]);
  near(m.wishlists, x.wishlists); near(m.copies, x.copies); near(m.income, x.income);
  near(m.cac, x.cac, 1e-8); near(m.roi, x.roi, 1e-9); near(m.ros, x.ros, 1e-9);
}
const b = model(SCENARIOS.base);
near(b.ltv, 7.2); near(b.target, 100117.6470588, 1e-6);
assert.equal(b.beCopies, 13906); assert.equal(b.beWishlists, 30903); near(b.wishlistValue, 3.15);
near(b.target - model(SCENARIOS.pesimista).income, 40717.64706, 1e-5); // pérdida pesimista
assert.equal(model(SCENARIOS.pesimista).passes, true); // Escenarios!I15 = "Sí"
assert.equal(model({ cpw: 2.5, conv: 0.15 }).passes, false); // CPW sobre el límite: se detiene
console.log("model ok");
