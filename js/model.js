// Modelo financiero de Footage: réplica de Footage_Escenarios_USD100k.xlsx
// (hojas Supuestos, Presupuesto y Escenarios). Mismas fórmulas, mismos redondeos.

export const SUP = {
  price: 9.99, dlcPrice: 2.99, fee: 0.3, dlcRate: 0.1, mult: 3,
  budget: 100000, paid: 35000, creatorsBudget: 8000, creatorsCPW: 2, organic: 6000,
  cpwLimit: 2, minWishlists: 20000, spentARS: 200000, fx: 1700,
  introBudget: 67000, gatedBudget: 29000,
};

// Supuestos!B5:B7 y Escenarios!B y G.
export const SCENARIOS = {
  pesimista: { label: "Pesimista", cpw: 2, conv: 0.1 },
  base: { label: "Base", cpw: 1, conv: 0.15 },
  optimista: { label: "Optimista", cpw: 0.7, conv: 0.2 },
};

const round2 = (x) => Math.round((x + Number.EPSILON) * 100) / 100; // ROUND(x;2) de Excel para valores positivos

export function model({ cpw, conv, dlcRate = SUP.dlcRate }) {
  const net = SUP.price * (1 - SUP.fee); // Supuestos!B9
  const dlcNet = SUP.dlcPrice * (1 - SUP.fee); // B10
  const ltv = round2(net + dlcRate * dlcNet); // B11
  const spentUSD = SUP.spentARS / SUP.fx; // B22
  const target = SUP.budget + spentUSD; // B23: monto a recuperar
  const wlPaid = SUP.paid / cpw; // Escenarios!C
  const wlCreators = SUP.creatorsBudget / SUP.creatorsCPW; // D
  const wishlists = wlPaid + wlCreators + SUP.organic; // F
  const week1 = wishlists * conv; // H
  const copies = week1 * SUP.mult; // I
  const income = copies * ltv; // J
  const cac = copies ? target / copies : 0; // K
  const roi = (income - target) / target; // L
  const ros = income ? (income - target) / income : 0; // M
  const beCopies = Math.ceil(target / ltv); // I11
  const beWishlists = Math.ceil(beCopies / (conv * SUP.mult)); // I12, con la conversión elegida
  const wishlistValue = round2(conv * SUP.mult * net); // I13
  const passes = wishlists >= SUP.minWishlists && cpw <= SUP.cpwLimit; // I15
  return {
    net, ltv, target, spentUSD, wlPaid, wlCreators, wlOrganic: SUP.organic, wishlists, week1, copies,
    income, cac, roi, ros, result: income - target, beCopies, beWishlists, wishlistValue, passes,
    exposed: SUP.introBudget, // I16: inversión expuesta si no pasa el punto de control
  };
}
