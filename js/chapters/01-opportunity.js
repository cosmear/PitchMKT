import { META, TEAM, OPPORTUNITY as O } from "../content.js";
import { chain, cubic, fracAtX } from "../thread.js";
import { OUT, header, enterHeader, rise, sink, stroke } from "./shared.js";

// Portada → problema → mercado → posicionamiento. El hilo cambia de forma en cada escena.
const COLS = [120, 560, 1000, 1440];
const base = chain([0, 640], [1760, 640], cubic([1760, 640], [1870, 640], [1850, 600], [1920, 600]));
// Problema: una señal débil y plano: la línea intenta avanzar y se detiene.
const problem = chain([0, 336], [270, 336], [288, 316], [304, 352], [320, 328], [334, 336], [1840, 336], cubic([1840, 336], [1890, 336], [1880, 600], [1920, 600]));

// Mercado: compuertas con altura PROPORCIONAL a cada valor; el zigzag se estrecha con el mercado.
const CY = 560, H0 = 400, GX = [300, 560, 820, 1080, 1340], QX = 1500;
const M = O.market;
const half = M.stages.map((s) => (H0 / 2) * (s.value / M.stages[0].value));
const halfAt = (x) => {
  for (let i = 0; i < GX.length - 1; i += 1) if (x <= GX[i + 1]) return half[i] + (half[i + 1] - half[i]) * ((x - GX[i]) / (GX[i + 1] - GX[i]));
  return half.at(-1);
};
const zig = [];
for (let x = GX[0], k = 0; x <= GX.at(-1); x += 13, k += 1) zig.push([x, CY + (k % 2 ? 1 : -1) * halfAt(x)]);
const funnel = chain(
  [0, 600], [150, 600], cubic([150, 600], [250, 600], [250, CY - half[0]], [GX[0], CY - half[0]]),
  zig, [GX.at(-1), CY], [QX, CY], cubic([QX, CY], [1700, CY], [1800, 600], [1920, 600]),
);
const statement = chain([0, 600], [1920, 600]);
// El hilo pasa del punto de detención del problema (P0) al final del embudo (P1) en 3 s.
const P0 = fracAtX(problem, 640), P1 = fracAtX(funnel, GX.at(-1));

export default {
  shapes: { base, problem, funnel, statement },
  html: `
    <h1 class="blk abs c1-title" data-type="chars" data-delay=".7"><span data-ls-line>${META.game}</span></h1>
    <p class="blk abs c1-tag">“${META.tagline}”</p>
    <p class="blk abs c1-pitch">${META.pitch}</p>
    <div class="blk abs c1-context">
      <div><p class="mono mono--rec">Proyecto analizado</p><p class="small">${META.project}</p></div>
      <div><p class="mono">${META.course}</p></div>
      <div><p class="mono dim">${META.date}</p></div>
    </div>
    <p class="blk abs mono c1-team-label">Equipo consultor</p>
    ${TEAM.map((m, i) => `
      <article class="blk member" style="left:${COLS[i]}px">
        <i class="member__node"></i><i class="member__tick"></i>
        <p class="mono">${m.role}</p>
        <h3>${m.name}</h3>
      </article>`).join("")}

    ${header({ n: "01", title: O.title, hook: O.hook, typed: false })}

    <p class="blk abs mono c1-scene" data-scene="problem">${O.problem.label}</p>
    ${O.problem.cols.map((c, i) => `
      <section class="blk abs c2-col c1-p${i}" style="left:${[120, 710, 1300][i]}px">
        <p class="big">${c.big}</p>
        <p class="c2-cap">${c.cap}</p>
      </section>`).join("")}
    <p class="blk abs c1-effect">${O.problem.effect}</p>

    <p class="blk abs mono c1-scene c1-scene--market">${M.label}</p>
    <svg class="blk art c4-funnel" viewBox="0 0 1920 1080" aria-hidden="true">
      <g class="c4-guides">${GX.map((x) => `<line x1="${x}" x2="${x}" y1="${CY - H0 / 2}" y2="${CY + H0 / 2}"/>`).join("")}</g>
      <g class="c4-env">${GX.slice(1).map((_, i) => `<path class="seg-${i + 1}" pathLength="1" d="M${GX[i]} ${CY - half[i]}L${GX[i + 1]} ${CY - half[i + 1]}M${GX[i]} ${CY + half[i]}L${GX[i + 1]} ${CY + half[i + 1]}"/>`).join("")}</g>
      <g class="c4-gates">${GX.map((x, i) => `<g class="c4-gate-${i}"><line x1="${x}" x2="${x}" y1="${CY - half[i]}" y2="${CY + half[i]}"/><circle cx="${x}" cy="${CY - half[i] - 10}" r="5"/></g>`).join("")}</g>
    </svg>
    ${M.stages.map((s, i) => `
      <div class="blk abs c4-label c4-label-${i}" style="left:${GX[i]}px">
        <p class="mono">${s.pct ? `× ${s.pct}` : "Universo"}</p><b>${s.text}</b><span>${s.label}</span><small>${s.source}</small>
      </div>`).join("")}
    <div class="blk abs c4-q">
      <p class="mono">${M.demand.label}</p>
      <b>${M.demand.text}</b>
      <p class="small">${M.demand.calc}</p>
    </div>
    <dl class="blk abs c1-share">${M.share.map((s) => `<div><dt>${s.k}</dt><dd><b>${s.pct}</b> ${s.v}</dd></div>`).join("")}</dl>

    <p class="blk abs mono c1-scene c1-scene--pos">${O.positioning.label}</p>
    <p class="blk abs c1-statement">“${O.positioning.statement}”</p>
    <dl class="blk abs c1-facts">${O.positioning.facts.map((f) => `<div><dt class="mono">${f.k}</dt><dd>${f.v}</dd></div>`).join("")}</dl>`,
  steps: [
    {
      name: "PORTADA",
      thread: { p: fracAtX(base, 1760), duration: 2.4, ease: "power2.inOut" },
      build(tl) {
        rise(tl, ".c1-tag", 1.2, { duration: 0.9 });
        rise(tl, ".c1-pitch", 1.5);
      },
    },
    {
      name: "EQUIPO",
      build(tl) {
        rise(tl, ".c1-context > div", 0, { stagger: 0.12 });
        tl.from(".c1-team-label", { ...OUT, x: -16, duration: 0.5 }, 0.1);
        COLS.forEach((_, i) => {
          const at = 0.2 + i * 0.2, m = `.member:nth-of-type(${i + 1})`;
          tl.from(`${m} .member__node`, { scale: 0, duration: 0.5, ease: "back.out(2.5)" }, at)
            .from(`${m} .member__tick`, { scaleY: 0, transformOrigin: "50% 0", duration: 0.4 }, at + 0.15)
            .from(`${m} > :is(p, h3)`, { ...OUT, y: 22, duration: 0.6, stagger: 0.07, ease: "power3.out" }, at + 0.2);
        });
      },
    },
    {
      name: "PROBLEMA",
      thread: { shape: "problem", p: P0, duration: 1.4 },
      build(tl) {
        sink(tl, [".c1-title", ".c1-tag", ".c1-pitch", ".c1-context", ".c1-team-label", ".member"], 0);
        tl.set([".ch-head", ".ch-num"], { autoAlpha: 1 }, 0.45);
        enterHeader(tl, 0.45);
        tl.from(".ch-title", { ...OUT, y: 30, duration: 0.8, ease: "power3.out" }, 0.5);
        tl.set("[data-scene='problem']", { autoAlpha: 1 }, 0.9);
        [0, 1, 2].forEach((i) => {
          const at = 1.0 + i * 0.35;
          tl.set(`.c1-p${i}`, { autoAlpha: 1 }, at)
            .from(`.c1-p${i} .big`, { ...OUT, scale: 1.4, transformOrigin: "0 100%", duration: 1, ease: "expo.out" }, at);
          rise(tl, `.c1-p${i} .c2-cap`, at + 0.3);
        });
        tl.set(".c1-effect", { autoAlpha: 1 }, 2.1);
        rise(tl, ".c1-effect", 2.1);
      },
    },
    {
      name: "MERCADO",
      thread: { shape: "funnel", p: P1, duration: 3, ease: "none" },
      build(tl) {
        sink(tl, ["[data-scene='problem']", ".c2-col", ".c1-effect"], 0);
        tl.set([".c1-scene--market", ".c4-funnel"], { autoAlpha: 1 }, 0.5);
        tl.from(".c4-guides line", { scaleY: 0, transformOrigin: "50% 50%", duration: 0.8, stagger: 0.06, ease: "power3.out" }, 0.5);
        // Cada compuerta aparece cuando el hilo llega a ella.
        GX.forEach((x, i) => {
          const at = 0.2 + Math.min(1, Math.max(0, (fracAtX(funnel, x) - P0) / (P1 - P0))) * 2.6;
          tl.from(`.c4-gate-${i} line`, { scaleY: 0, transformOrigin: "50% 50%", duration: 0.6, ease: "power3.out" }, at)
            .from(`.c4-gate-${i} circle`, { scale: 0, transformOrigin: "50% 50%", duration: 0.4, ease: "back.out(2)" }, at + 0.15);
          if (i) stroke(tl, `.c4-env .seg-${i}`, at - 0.4, { duration: 0.5 });
          tl.set(`.c4-label-${i}`, { autoAlpha: 1 }, at);
          rise(tl, `.c4-label-${i} > *`, at + 0.1, { stagger: 0.06 });
        });
      },
    },
    {
      name: "DEMANDA",
      thread: { p: fracAtX(funnel, QX) },
      build(tl) {
        tl.set([".c4-q", ".c1-share"], { autoAlpha: 1 }, 0);
        tl.from(".c4-q .mono", { ...OUT, y: 14, duration: 0.5 }, 0)
          .from(".c4-q b", { ...OUT, scale: 1.25, transformOrigin: "0 100%", duration: 1, ease: "expo.out" }, 0.15);
        rise(tl, [".c4-q .small", ".c1-share > div"], 0.5, { stagger: 0.12 });
      },
    },
    {
      name: "POSICIONAMIENTO",
      thread: { shape: "statement", p: fracAtX(statement, 1560), duration: 1.3 },
      build(tl) {
        sink(tl, [".c1-scene--market", ".c4-funnel", ".c4-label", ".c4-q", ".c1-share"], 0);
        tl.set([".c1-scene--pos", ".c1-statement", ".c1-facts"], { autoAlpha: 1 }, 0.6);
        rise(tl, ".c1-scene--pos", 0.6);
        tl.from(".c1-statement", { ...OUT, y: 40, duration: 1.1, ease: "expo.out" }, 0.7);
        rise(tl, ".c1-facts > div", 1.2, { stagger: 0.12 });
      },
    },
  ],
};
