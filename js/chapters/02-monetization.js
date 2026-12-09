import { MONETIZATION as M } from "../content.js";
import { model, SCENARIOS } from "../model.js";
import { chain, cubic, fracAtX } from "../thread.js";
import { OUT, header, enterHeader, rise, sink, fmt, pct } from "./shared.js";

// Dos estados: por qué 9,99 USD (valor de la wishlist) → presupuesto por etapas y ROI.
// Un solo trazo a y = 600: es el límite de CPW de 2 USD y después la línea del presupuesto.
const Y = 600;
const base = chain([0, Y], [1700, Y], cubic([1700, Y], [1830, Y], [1840, 740], [1920, 740]));

// Valor de la wishlist: base y = 880, 140 px por dólar → el límite de 2 USD cae justo en y = 600.
const VB = 880, VS = 140, BX = [330, 630, 930, 1230], BW = 150;

// Presupuesto: barra apilada de x 120 a 1800 (1.680 px = 100.000 USD).
const BUD = { x0: 120, w: 1680, total: 100000 };
let acc = 0;
const segs = M.budget.stages.map((s) => { const x = BUD.x0 + (acc / BUD.total) * BUD.w; acc += s.value; return { ...s, x, w: (s.value / BUD.total) * BUD.w }; });
const gateX = segs[1].x;

const b = model(SCENARIOS.base);

export default {
  shapes: { base },
  html: `
    ${header({ n: "02", title: M.title, hook: M.hook })}

    <p class="blk abs mono c2m-scene">${M.model}</p>
    <svg class="blk art c2m-bars" viewBox="0 0 1920 1080" aria-hidden="true">
      <line class="c2m-base" x1="200" x2="1380" y1="${VB}" y2="${VB}"/>
      ${M.wishlistValue.rows.map((r, i) => `<rect class="c2m-bar ${r.chosen ? "is-chosen" : r.value < 2 ? "is-under" : ""}" x="${BX[i] - BW / 2}" y="${VB - r.value * VS}" width="${BW}" height="${r.value * VS}"/>`).join("")}
    </svg>
    ${M.wishlistValue.rows.map((r, i) => `
      <div class="blk abs c2m-val ${r.chosen ? "is-chosen" : ""} ${r.value < 2 ? "is-inside" : ""}" style="left:${BX[i]}px; top:${r.value < 2 ? VB - r.value * VS + 12 : VB - r.value * VS - 78}px"><b>${r.text}</b><span class="mono">${r.margin}</span></div>
      <div class="blk abs c2m-price ${r.chosen ? "is-chosen" : ""}" style="left:${BX[i]}px"><b>${r.price}</b><span class="mono">${r.tag}</span></div>`).join("")}
    <div class="blk abs c2m-limit"><p class="mono mono--rec">Límite de CPW · 2 USD</p><p class="small">Se corta la pauta de un canal que lo supere.</p></div>
    <p class="blk abs small c2m-note">${M.wishlistValue.label}. ${M.wishlistValue.note}</p>

    <p class="blk abs mono c2m-scene c2m-scene--budget">${M.budget.label}</p>
    <div class="blk abs c2m-budget" aria-label="Etapas del presupuesto">
      ${segs.map((s) => `<span class="c2m-seg c2m-seg--${s.key}" style="left:${s.x - BUD.x0}px; width:${s.w}px"></span>`).join("")}
    </div>
    <div class="blk abs c2m-blabel" style="left:${segs[0].x}px"><b>${segs[0].name}</b><span class="mono">${segs[0].period}</span><em>USD ${segs[0].text} · ${segs[0].pct}</em></div>
    <div class="blk abs c2m-blabel" style="left:${segs[1].x + 16}px"><b>${segs[1].name}</b><span class="mono">${segs[1].period}</span><em>USD ${segs[1].text} · ${segs[1].pct}</em></div>
    <div class="blk abs c2m-blabel c2m-blabel--r" style="top:330px"><b>${segs[2].name} · USD ${segs[2].text}</b><span class="mono">${segs[2].period}</span></div>
    <div class="blk abs c2m-blabel c2m-blabel--r" style="top:384px"><b>${segs[3].name} · USD ${segs[3].text}</b><span class="mono">${segs[3].period}</span></div>
    <svg class="blk art c2m-gate" viewBox="0 0 1920 1080" aria-hidden="true">
      <line class="c2m-gate__line" x1="${gateX}" x2="${gateX}" y1="380" y2="690"/>
      <path class="c2m-gate__bracket" d="M${gateX + 4} 656V668H${segs[3].x - 4}V656"/>
    </svg>
    <p class="blk abs c2m-gatetext" style="left:${gateX + 16}px"><span class="mono mono--rec">Punto de control · Next Fest</span> ${M.budget.gate.rule}</p>

    <div class="blk abs c2m-roi"><span class="mono">ROI proyectado · escenario base</span><b>${pct(b.roi)}</b></div>
    <dl class="blk abs c2m-kpis">
      <div><dt class="mono">Ingreso neto proyectado</dt><dd>USD ${fmt(b.income)}</dd></div>
      <div><dt class="mono">Monto a recuperar</dt><dd>USD ${fmt(b.target)}</dd></div>
      <div><dt class="mono">CAC base · LTV</dt><dd>${fmt(b.cac, 2)} <small>≤</small> ${fmt(b.ltv, 2)} USD</dd></div>
    </dl>`,
  steps: [
    {
      name: "PRECIO",
      thread: { p: fracAtX(base, 1500), duration: 1.4 },
      build(tl) {
        enterHeader(tl);
        rise(tl, ".c2m-scene:not(.c2m-scene--budget)", 0.5);
        tl.from(".c2m-base", { ...OUT, duration: 0.3 }, 0.6)
          .from(".c2m-bar", { scaleY: 0, transformOrigin: "50% 100%", duration: 0.9, ease: "power3.out", stagger: 0.15 }, 0.7);
        rise(tl, [".c2m-val", ".c2m-price"], 1.0, { stagger: 0.08 });
        rise(tl, [".c2m-limit", ".c2m-note"], 1.5);
      },
    },
    {
      name: "PRESUPUESTO_ROI",
      thread: { p: fracAtX(base, 1700) },
      build(tl) {
        sink(tl, [".c2m-scene:not(.c2m-scene--budget)", ".c2m-bars", ".c2m-val", ".c2m-price", ".c2m-limit", ".c2m-note"], 0);
        rise(tl, ".c2m-scene--budget", 0.4);
        tl.from(".c2m-seg", { scaleX: 0, transformOrigin: "0 50%", duration: 0.7, ease: "power3.out", stagger: 0.2 }, 0.5);
        rise(tl, ".c2m-blabel", 0.8, { stagger: 0.12 });
        tl.from(".c2m-gate__line", { scaleY: 0, transformOrigin: "50% 50%", duration: 0.6 }, 1.3)
          .from(".c2m-gate__bracket", { ...OUT, duration: 0.4 }, 1.5);
        rise(tl, ".c2m-gatetext", 1.5);
        tl.from(".c2m-roi b", { ...OUT, scale: 1.3, transformOrigin: "0 100%", duration: 1.1, ease: "expo.out" }, 1.8);
        rise(tl, [".c2m-roi .mono", ".c2m-kpis > div"], 1.9, { stagger: 0.12 });
      },
    },
  ],
};
