import { FINANCE as F } from "../content.js";
import { model, SCENARIOS, SUP } from "../model.js";
import { chain, cubic, fracAtX } from "../thread.js";
import { OUT, header, enterHeader, rise, sink, fmt, pct } from "./shared.js";

// Escala del gráfico: 0 a 40.000 copias → x 860 a 1780 · USD 0 a 320.000 → y 900 a 360.
const C = { x0: 860, y0: 900, sx: 920 / 40000, sy: 540 / 320000, maxC: 40000, maxU: 320000 };
const X = (copies) => C.x0 + Math.min(copies, C.maxC) * C.sx;
const Y = (usd) => C.y0 - Math.min(Math.max(usd, 0), C.maxU) * C.sy;

const BASE = model(SCENARIOS.base);
const LTV = BASE.ltv;
const END = { x: X(C.maxC), y: Y(C.maxC * LTV) };

// LTV: divisoria a y = 740. Gráfico: el hilo sube, baja por el eje de USD y se vuelve la recta de ingresos.
const base = chain([0, 740], [1760, 740], cubic([1760, 740], [1880, 740], [1860, 420], [1920, 420]));
const chart = chain(
  cubic([0, 740], [80, 740], [30, 352], [110, 352]), [C.x0 - 40, 352],
  cubic([C.x0 - 40, 352], [C.x0 - 10, 352], [C.x0, 356], [C.x0, Y(C.maxU)]), [C.x0, C.y0],
  [END.x, END.y], cubic([END.x, END.y], [1850, END.y - 30], [1880, 420], [1920, 420]),
);
const BE = { x: X(BASE.beCopies), y: Y(BASE.target) };

const SC = Object.entries(SCENARIOS).map(([key, s]) => ({ key, ...s, m: model(s) }));
// Etiquetas fuera de la recta: pesimista debajo, base y optimista por encima.
const LABEL = {
  pesimista: () => `left:${X(14800)}px; top:812px`, // a la derecha de la línea de equilibrio
  base: (p) => `right:${1920 - p.x + 18}px; top:${p.y - 64}px; text-align:right`,
  optimista: (p) => `right:${1920 - p.x + 12}px; top:${p.y - 72}px; text-align:right`,
};

export default {
  shapes: { base, chart },
  html: `
    ${header({ n: "03", title: F.title, hook: F.hook })}

    <div class="blk abs c3s-ltv">
      ${F.ltv.map((t) => `${t.op ? `<span class="c3s-op">${t.op}</span>` : ""}<div class="c3s-term ${t.k.startsWith("LTV") ? "is-ltv" : ""}"><span class="mono">${t.k}</span><b>${t.v}</b></div>`).join("")}
    </div>
    <dl class="blk abs c3s-formulas">
      <div><dt class="mono">Valor de una wishlist</dt><dd>0,45 copias × 6,99 USD = <b>${fmt(BASE.wishlistValue, 2)} USD</b></dd></div>
    </dl>

    <svg class="blk art c3s-chart" viewBox="0 0 1920 1080" aria-hidden="true">
      <g class="c3s-axes">
        <line class="c7-axis" x1="${C.x0}" x2="${X(C.maxC) + 20}" y1="${C.y0}" y2="${C.y0}"/>
        ${[10000, 20000, 30000, 40000].map((c) => `<text x="${X(c)}" y="${C.y0 + 30}" text-anchor="middle">${fmt(c)}</text>`).join("")}
        <text x="${X(C.maxC) + 20}" y="${C.y0 + 56}" text-anchor="end">copias del año 1</text>
        <text x="${C.x0 + 14}" y="${Y(C.maxU) + 6}">USD</text>
      </g>
      <g class="c3s-target">
        <line class="c7-target" x1="${C.x0}" x2="${X(C.maxC) + 20}" y1="${Y(BASE.target)}" y2="${Y(BASE.target)}"/>
        <text class="c7-t-strong" x="${X(C.maxC) + 20}" y="${Y(BASE.target) + 30}" text-anchor="end">Monto a recuperar · USD ${fmt(BASE.target)}</text>
      </g>
      <g class="c3s-be">
        <line class="c7-cross" x1="${BE.x}" x2="${BE.x}" y1="${C.y0}" y2="${BE.y}"/>
        <circle class="c7-bepoint" cx="${BE.x}" cy="${BE.y}" r="9"/>
        <text class="c7-t-strong" x="${BE.x}" y="${C.y0 + 30}" text-anchor="middle" style="fill:var(--rec)">${fmt(BASE.beCopies)}</text>
      </g>
      <g class="c3s-points">${SC.map((s) => `<circle class="c3s-pt c3s-pt--${s.key}" cx="${X(s.m.copies)}" cy="${Y(s.m.income)}" r="8"/>`).join("")}</g>
      <g class="c3s-sim">
        <line class="c3s-sim__ltv" x1="${C.x0}" y1="${C.y0}" x2="${END.x}" y2="${END.y}"/>
        <line class="c3s-sim__exposed" x1="${C.x0}" x2="${X(C.maxC) + 20}" y1="${Y(SUP.introBudget)}" y2="${Y(SUP.introBudget)}"/>
        <text class="c3s-sim__exposedtext" x="${C.x0 + 12}" y="${Y(SUP.introBudget) - 14}">Inversión expuesta · USD ${fmt(SUP.introBudget)}</text>
        <line class="c3s-sim__v" x1="0" x2="0" y1="${C.y0}" y2="${C.y0}"/>
        <circle class="c3s-sim__pt" cx="${X(BASE.copies)}" cy="${Y(BASE.income)}" r="11"/>
      </g>
    </svg>
    ${SC.map((s) => `
      <div class="blk abs c3s-plabel c3s-plabel--${s.key}" style="${LABEL[s.key]({ x: X(s.m.copies), y: Y(s.m.income) })}">
        <b>${s.label} · ${fmt(s.m.copies)} copias</b><span>USD ${fmt(s.m.income)} · ROI ${pct(s.m.roi)}</span>
      </div>`).join("")}

    <div class="blk abs c3s-be-col">
      <p class="mono mono--rec">Punto de equilibrio</p>
      <p class="big">${fmt(BASE.beCopies)}</p>
      <p class="c3s-be-unit">copias para recuperar USD ${fmt(BASE.target)}</p>
      <dl>
        <div><dt>Wishlists de equilibrio</dt><dd>${fmt(BASE.beWishlists)}</dd></div>
        <div><dt>Compradores potenciales</dt><dd>2,3%</dd></div>
      </dl>
    </div>

    <form class="blk abs c3s-sim-panel" aria-label="Simulador financiero" onsubmit="return false">
      <p class="mono mono--rec">Simulador · fórmulas del Excel de escenarios</p>
      <div class="c3s-scen" role="group" aria-label="Escenario">
        ${SC.map((s) => `<button type="button" data-scen="${s.key}" class="${s.key === "base" ? "is-on" : ""}">${s.label}</button>`).join("")}
        <button type="button" data-reset class="c3s-reset">Restablecer base</button>
      </div>
      <label class="c3s-slider"><span>CPW de la pauta</span><output data-out="cpw"></output><input type="range" name="cpw" min="0.5" max="3" step="0.05"></label>
      <label class="c3s-slider"><span>Conversión de wishlist en la semana 1</span><output data-out="conv"></output><input type="range" name="conv" min="0.05" max="0.25" step="0.01"></label>
      <label class="c3s-slider"><span>Compradores que suman el DLC</span><output data-out="dlc"></output><input type="range" name="dlc" min="0" max="0.3" step="0.01"></label>
      <dl class="c3s-out">
        <div><dt>Wishlists al lanzar</dt><dd data-v="wishlists"></dd></div>
        <div><dt>Copias año 1</dt><dd data-v="copies"></dd></div>
        <div><dt>Ingreso neto</dt><dd data-v="income"></dd></div>
        <div><dt>CAC</dt><dd data-v="cac"></dd></div>
        <div><dt>ROI</dt><dd data-v="roi"></dd></div>
        <div><dt>Resultado</dt><dd data-v="result"></dd></div>
      </dl>
      <p class="c3s-gate" data-v="gate" aria-live="polite"></p>
    </form>
    <p class="blk abs small c3s-disclaimer">${F.disclaimer}</p>`,
  steps: [
    { name: "ENTER", thread: { p: fracAtX(base, 160), duration: 1 }, build: (tl) => enterHeader(tl) },
    {
      name: "LTV",
      thread: { p: fracAtX(base, 1760) },
      build(tl) {
        rise(tl, ".c3s-ltv > *", 0, { stagger: 0.12 });
        rise(tl, ".c3s-formulas > div", 0.9, { stagger: 0.12 });
      },
    },
    {
      name: "EQUILIBRIO",
      // La divisoria se curva y se convierte en la recta de ingreso neto (7,20 USD por copia).
      thread: { shape: "chart", p: fracAtX(chart, BE.x), duration: 1.6 },
      build(tl) {
        sink(tl, [".c3s-ltv", ".c3s-formulas"], 0);
        tl.from(".c3s-axes", { ...OUT, duration: 0.6 }, 0.45)
          .from(".c3s-target", { ...OUT, x: -20, duration: 0.6 }, 0.6)
          .from(".c3s-be line", { scaleY: 0, transformOrigin: "50% 100%", duration: 0.5 }, 1.45)
          .from(".c3s-be circle", { scale: 0, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(2.4)" }, 1.55)
          .from(".c3s-be text", { ...OUT, duration: 0.4 }, 1.6);
        rise(tl, ".c3s-be-col > *", 0.9, { stagger: 0.1 });
      },
    },
    {
      name: "ESCENARIOS",
      thread: { p: fracAtX(chart, END.x) },
      build(tl) {
        tl.from(".c3s-pt", { scale: 0, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(2)", stagger: 0.35 }, 0.3);
        rise(tl, ".c3s-plabel", 0.5, { stagger: 0.35 });
        rise(tl, ".c3s-disclaimer", 1.3);
      },
    },
    {
      name: "SIMULADOR",
      build(tl) {
        sink(tl, ".c3s-be-col", 0);
        tl.to(".c3s-plabel", { opacity: 0.35, duration: 0.5 }, 0);
        tl.set([".c3s-sim-panel", ".c3s-sim"], { autoAlpha: 1 }, 0.4);
        rise(tl, ".c3s-sim-panel > *", 0.4, { stagger: 0.07 });
        tl.from(".c3s-sim", { opacity: 0, duration: 0.5 }, 0.6);
      },
    },
  ],
  // Simulador: mismas fórmulas que el Excel (js/model.js). Distingue ejecución completa y corte.
  mount(el) {
    const form = el.querySelector(".c3s-sim-panel");
    const q = (s) => form.querySelector(s);
    const inputs = { cpw: q("[name=cpw]"), conv: q("[name=conv]"), dlc: q("[name=dlc]") };
    const outs = { cpw: q("[data-out=cpw]"), conv: q("[data-out=conv]"), dlc: q("[data-out=dlc]") };
    const v = (k) => form.querySelector(`[data-v=${k}]`);
    const svg = el.querySelector(".c3s-sim");
    const pt = svg.querySelector(".c3s-sim__pt"), vline = svg.querySelector(".c3s-sim__v"), ltvLine = svg.querySelector(".c3s-sim__ltv");

    function render() {
      const cpw = Number(inputs.cpw.value), conv = Number(inputs.conv.value), dlcRate = Number(inputs.dlc.value);
      const m = model({ cpw, conv, dlcRate });
      outs.cpw.textContent = `${fmt(cpw, 2)} USD`;
      outs.conv.textContent = `${fmt(conv * 100)}%`;
      outs.dlc.textContent = `${fmt(dlcRate * 100)}%`;
      v("wishlists").textContent = fmt(m.wishlists);
      svg.classList.toggle("is-stopped", !m.passes);
      form.classList.toggle("is-stopped", !m.passes);
      form.classList.toggle("is-loss", m.passes && m.result < 0);
      if (m.passes) {
        v("copies").textContent = fmt(m.copies);
        v("income").textContent = `USD ${fmt(m.income)}`;
        v("cac").textContent = `${fmt(m.cac, 2)} USD`;
        v("roi").textContent = pct(m.roi);
        v("result").textContent = `${m.result < 0 ? "−" : "+"}USD ${fmt(Math.abs(m.result))}`;
        v("gate").textContent = `Punto de control superado: ${fmt(m.wishlists)} wishlists y CPW ${fmt(cpw, 2)} USD ≤ 2 USD. Se ejecutan los USD 100.000. ` +
          (m.result >= 0 ? `Supera el equilibrio (${fmt(m.beCopies)} copias).` : `No llega al equilibrio (${fmt(m.beCopies)} copias): pérdida.`);
        const x = X(m.copies), y = Y(m.income);
        pt.setAttribute("cx", x); pt.setAttribute("cy", y);
        vline.setAttribute("x1", x); vline.setAttribute("x2", x); vline.setAttribute("y2", y);
        ltvLine.setAttribute("x2", X(C.maxC)); ltvLine.setAttribute("y2", Y(C.maxC * m.ltv));
        svg.classList.toggle("is-ltv", m.ltv !== LTV);
        svg.classList.toggle("is-out", m.copies > C.maxC);
      } else {
        ["copies", "income", "cac", "roi"].forEach((k) => { v(k).textContent = "—"; });
        v("result").textContent = `−USD ${fmt(m.exposed)} máx.`;
        v("gate").textContent = (cpw > SUP.cpwLimit ? `CPW ${fmt(cpw, 2)} USD > 2 USD` : `${fmt(m.wishlists)} wishlists < 20.000`) +
          `: no pasa el punto de control. No se liberan los USD ${fmt(SUP.gatedBudget)}; la inversión queda limitada a USD ${fmt(m.exposed)}.`;
      }
      form.querySelectorAll("[data-scen]").forEach((b) => {
        const s = SCENARIOS[b.dataset.scen];
        b.classList.toggle("is-on", s.cpw === cpw && s.conv === conv && dlcRate === SUP.dlcRate);
      });
    }
    const set = ({ cpw, conv }, dlc = SUP.dlcRate) => { inputs.cpw.value = cpw; inputs.conv.value = conv; inputs.dlc.value = dlc; render(); };
    const onClick = (e) => {
      const b = e.target.closest("[data-scen], [data-reset]");
      if (!b) return;
      set(b.dataset.reset !== undefined ? SCENARIOS.base : SCENARIOS[b.dataset.scen]);
      b.blur();
    };
    form.addEventListener("input", render);
    form.addEventListener("click", onClick);
    set(SCENARIOS.base);
    return () => { form.removeEventListener("input", render); form.removeEventListener("click", onClick); };
  },
};
