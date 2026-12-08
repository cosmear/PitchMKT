import { MONETIZATION as M } from "../content.js";
import { model, SCENARIOS } from "../model.js";
import { chain, cubic, fracAtX } from "../thread.js";
import { OUT, header, enterHeader, rise, sink, fmt, pct } from "./shared.js";

// Un solo trazo a y = 600 sirve a las cuatro escenas: eje de precios, límite de CPW (2 USD),
// línea de tiempo del presupuesto y divisoria del ROI.
const Y = 600;
const base = chain([0, Y], [1700, Y], cubic([1700, Y], [1830, Y], [1840, 740], [1920, 740]));

// Eje de precios: USD 0 a 70 entre x 200 y 1700.
const AX = { x0: 200, x1: 1700, max: 70 };
const px = (usd) => AX.x0 + (usd / AX.max) * (AX.x1 - AX.x0);
const ticks = [0, 10, 20, 30, 40, 50, 60, 70];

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

    <svg class="blk art c3-axis c2m-axis" viewBox="0 0 1920 1080" aria-hidden="true">
      ${ticks.map((t) => `<g><line x1="${px(t)}" x2="${px(t)}" y1="${Y - 8}" y2="${Y + 8}"/><text x="${px(t)}" y="${Y + 32}" text-anchor="middle">${t === 0 ? "USD 0" : t}</text></g>`).join("")}
    </svg>
    <svg class="blk art c3-stems c2m-stems" viewBox="0 0 1920 1080" aria-hidden="true">
      ${M.prices.map((m) => `<g class="c3-stem"><line class="${m.footage ? "is-footage" : ""}" x1="${px(m.price)}" x2="${px(m.price)}" y1="${Y}" y2="${m.top + 4}"/><circle class="${m.footage ? "is-footage" : ""}" cx="${px(m.price)}" cy="${Y}" r="${m.footage ? 9 : 7}"/></g>`).join("")}
    </svg>
    ${M.prices.map((m) => `
      <div class="blk abs c3-mk ${m.footage ? "c3-mk--footage" : ""} ${m.right ? "c3-mk--right" : ""}"
        style="top:${m.top - (m.footage ? 72 : 60)}px; left:${m.right ? px(m.price) - 520 : px(m.price) + 14}px">
        <h4>${m.name}</h4><p>${m.text}</p>
      </div>`).join("")}
    <dl class="blk abs c2m-model">${M.model.map((r) => `<div><dt class="mono">${r.k}</dt><dd>${r.v}</dd></div>`).join("")}</dl>

    <p class="blk abs mono c2m-scene">${M.wishlistValue.label}</p>
    <svg class="blk art c2m-bars" viewBox="0 0 1920 1080" aria-hidden="true">
      <line class="c2m-base" x1="200" x2="1380" y1="${VB}" y2="${VB}"/>
      ${M.wishlistValue.rows.map((r, i) => `<rect class="c2m-bar ${r.chosen ? "is-chosen" : r.value < 2 ? "is-under" : ""}" x="${BX[i] - BW / 2}" y="${VB - r.value * VS}" width="${BW}" height="${r.value * VS}"/>`).join("")}
    </svg>
    ${M.wishlistValue.rows.map((r, i) => `
      <div class="blk abs c2m-val ${r.chosen ? "is-chosen" : ""} ${r.value < 2 ? "is-inside" : ""}" style="left:${BX[i]}px; top:${r.value < 2 ? VB - r.value * VS + 12 : VB - r.value * VS - 78}px"><b>${r.text}</b><span class="mono">${r.margin}</span></div>
      <div class="blk abs c2m-price ${r.chosen ? "is-chosen" : ""}" style="left:${BX[i]}px"><b>${r.price}</b><span class="mono">${r.tag}</span></div>`).join("")}
    <div class="blk abs c2m-limit"><p class="mono mono--rec">Límite de CPW · 2 USD</p><p class="small">Se corta la pauta de un canal que lo supere.</p></div>
    <p class="blk abs small c2m-note">${M.wishlistValue.note}</p>

    <p class="blk abs mono c2m-scene c2m-scene--budget">${M.budget.label}</p>
    <div class="blk abs c2m-budget" role="group" aria-label="Etapas del presupuesto">
      ${segs.map((s, i) => `<button type="button" class="c2m-seg c2m-seg--${s.key}" data-stage="${i}" style="left:${s.x - BUD.x0}px; width:${s.w}px" aria-label="${s.name}: USD ${s.text}"></button>`).join("")}
    </div>
    <div class="blk abs c2m-blabel" style="left:${segs[0].x}px"><b>${segs[0].name}</b><span class="mono">${segs[0].period}</span><em>USD ${segs[0].text} · ${segs[0].pct}</em></div>
    <div class="blk abs c2m-blabel" style="left:${segs[1].x + 16}px"><b>${segs[1].name}</b><span class="mono">${segs[1].period}</span><em>USD ${segs[1].text} · ${segs[1].pct}</em></div>
    <div class="blk abs c2m-blabel c2m-blabel--r" style="top:330px"><b>${segs[2].name} · USD ${segs[2].text}</b><span class="mono">${segs[2].period}</span></div>
    <div class="blk abs c2m-blabel c2m-blabel--r" style="top:384px"><b>${segs[3].name} · USD ${segs[3].text}</b><span class="mono">${segs[3].period}</span></div>
    <svg class="blk art c2m-gate" viewBox="0 0 1920 1080" aria-hidden="true">
      <line class="c2m-gate__line" x1="${gateX}" x2="${gateX}" y1="380" y2="720"/>
      <path class="c2m-gate__bracket" d="M${gateX + 4} 668V680H${segs[3].x - 4}V668"/>
    </svg>
    <div class="blk abs c2m-gatetext" style="left:${gateX + 16}px"><p class="mono mono--rec">${M.budget.gate.title}</p><p class="small">${M.budget.gate.rule} · ${M.budget.gate.gated}</p></div>
    <div class="blk abs c2m-items" aria-live="polite"></div>

    <p class="blk abs mono c2m-scene c2m-scene--roi">Proyección · escenario base</p>
    <div class="blk abs c2m-roi"><b>${pct(b.roi)}</b><span>ROI del primer año</span></div>
    <dl class="blk abs c2m-roieq">
      <div><dt>Ingreso neto proyectado</dt><dd>USD ${fmt(b.income)}</dd></div>
      <div><dt>Monto a recuperar (presupuesto + 118 USD de Playday)</dt><dd>USD ${fmt(b.target)}</dd></div>
    </dl>
    <dl class="blk abs c2m-cac">
      <div><dt class="mono">CAC base</dt><dd>${fmt(b.cac, 2)} USD</dd></div>
      <div><dt class="mono">LTV · CAC máximo admisible</dt><dd>${fmt(b.ltv, 2)} USD</dd></div>
    </dl>`,
  steps: [
    { name: "ENTER", thread: { p: fracAtX(base, AX.x0), duration: 1 }, build: (tl) => enterHeader(tl) },
    {
      name: "PRECIO",
      thread: { p: fracAtX(base, AX.x1), duration: 1.2 },
      build(tl) {
        tl.from(".c2m-axis g", { ...OUT, y: 10, duration: 0.4, stagger: 0.05 }, 0)
          .from(".c2m-stems line", { scaleY: 0, transformOrigin: "50% 100%", duration: 0.7, ease: "power3.out", stagger: 0.12 }, 0.4)
          .from(".c2m-stems circle", { scale: 0, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(2)", stagger: 0.12 }, 0.35);
        rise(tl, ".c3-mk", 0.6, { stagger: 0.12 });
        rise(tl, ".c2m-model > div", 1.1, { stagger: 0.1 });
      },
    },
    {
      name: "VALOR_WISHLIST",
      thread: { p: fracAtX(base, 1500) },
      build(tl) {
        sink(tl, [".c2m-axis", ".c2m-stems", ".c3-mk", ".c2m-model"], 0);
        rise(tl, ".c2m-scene:not(.c2m-scene--budget):not(.c2m-scene--roi)", 0.4);
        tl.from(".c2m-base", { ...OUT, duration: 0.3 }, 0.45)
          .from(".c2m-bar", { scaleY: 0, transformOrigin: "50% 100%", duration: 0.9, ease: "power3.out", stagger: 0.15 }, 0.5);
        rise(tl, [".c2m-val", ".c2m-price"], 0.8, { stagger: 0.08 });
        rise(tl, [".c2m-limit", ".c2m-note"], 1.3);
      },
    },
    {
      name: "PRESUPUESTO",
      thread: { p: fracAtX(base, 1700) },
      build(tl) {
        sink(tl, [".c2m-scene:not(.c2m-scene--budget):not(.c2m-scene--roi)", ".c2m-bars", ".c2m-val", ".c2m-price", ".c2m-limit", ".c2m-note"], 0);
        rise(tl, ".c2m-scene--budget", 0.4);
        tl.from(".c2m-seg", { scaleX: 0, transformOrigin: "0 50%", duration: 0.7, ease: "power3.out", stagger: 0.2 }, 0.5);
        rise(tl, ".c2m-blabel", 0.8, { stagger: 0.12 });
        tl.from(".c2m-gate__line", { scaleY: 0, transformOrigin: "50% 50%", duration: 0.6 }, 1.4)
          .from(".c2m-gate__bracket", { ...OUT, duration: 0.4 }, 1.6);
        rise(tl, [".c2m-gatetext", ".c2m-items"], 1.5, { stagger: 0.1 });
      },
    },
    {
      name: "ROI",
      build(tl) {
        sink(tl, [".c2m-scene--budget", ".c2m-budget", ".c2m-blabel", ".c2m-gate", ".c2m-gatetext", ".c2m-items"], 0);
        rise(tl, ".c2m-scene--roi", 0.4);
        tl.from(".c2m-roi b", { ...OUT, scale: 1.3, transformOrigin: "0 100%", duration: 1.1, ease: "expo.out" }, 0.45);
        rise(tl, [".c2m-roi span", ".c2m-roieq > div", ".c2m-cac > div"], 0.8, { stagger: 0.12 });
      },
    },
  ],
  // Cada etapa del presupuesto se abre para ver sus partidas (información secundaria).
  mount(el) {
    const items = el.querySelector(".c2m-items");
    const btns = [...el.querySelectorAll(".c2m-seg")];
    // Las partidas se muestran solo al tocar una etapa; por defecto, una indicación.
    const show = (i) => {
      btns.forEach((x, k) => x.classList.toggle("is-on", k === i));
      if (i === null) { items.innerHTML = `<p class="mono dim">Clic en una etapa para ver sus partidas</p>`; return; }
      const s = M.budget.stages[i];
      items.innerHTML = `<p class="mono">${s.name} · ${s.period} · USD ${s.text}</p><ul>${s.items.map(([k, v]) => `<li><span>${k}</span><b>${v}</b></li>`).join("")}</ul>`;
    };
    show(null);
    const onClick = (e) => { const x = e.target.closest(".c2m-seg"); if (x) { show(Number(x.dataset.stage)); x.blur(); } };
    el.addEventListener("click", onClick);
    return () => el.removeEventListener("click", onClick);
  },
};
