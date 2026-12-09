import { META, TEAM, OPPORTUNITY as O } from "../content.js";
import { chain, cubic, fracAtX } from "../thread.js";
import { OUT, header, enterHeader, rise, sink, stroke } from "./shared.js";

// Dos estados: portada con el equipo → oportunidad (embudo de demanda y posicionamiento).
const COLS = [120, 560, 1000, 1440];
const base = chain([0, 640], [1760, 640], cubic([1760, 640], [1870, 640], [1850, 600], [1920, 600]));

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

export default {
  shapes: { base, funnel },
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
    <dl class="blk abs c1-share">${M.share.map((s) => `<div><dt>${s.k}</dt><dd><b>${s.pct}</b> ${s.v}</dd></div>`).join("")}</dl>`,
  steps: [
    {
      name: "PORTADA",
      thread: { p: fracAtX(base, 1760), duration: 2.4, ease: "power2.inOut" },
      build(tl) {
        rise(tl, ".c1-tag", 1.2, { duration: 0.9 });
        rise(tl, ".c1-pitch", 1.5);
        rise(tl, ".c1-context > div", 1.7, { stagger: 0.12 });
        tl.from(".c1-team-label", { ...OUT, x: -16, duration: 0.5 }, 1.9);
        // Los integrantes cuelgan de la línea a medida que pasa.
        COLS.forEach((x, i) => {
          const at = 0.3 + (x / 1760) * 2.0, m = `.member:nth-of-type(${i + 1})`;
          tl.from(`${m} .member__node`, { scale: 0, duration: 0.5, ease: "back.out(2.5)" }, at)
            .from(`${m} .member__tick`, { scaleY: 0, transformOrigin: "50% 0", duration: 0.4 }, at + 0.15)
            .from(`${m} > :is(p, h3)`, { ...OUT, y: 22, duration: 0.6, stagger: 0.07, ease: "power3.out" }, at + 0.2);
        });
      },
    },
    {
      name: "OPORTUNIDAD",
      thread: { shape: "funnel", p: fracAtX(funnel, QX), duration: 2.4, ease: "power2.inOut" },
      build(tl) {
        sink(tl, [".c1-title", ".c1-tag", ".c1-pitch", ".c1-context", ".c1-team-label", ".member"], 0);
        tl.set([".ch-head", ".ch-num", ".c1-scene--market", ".c4-funnel"], { autoAlpha: 1 }, 0.45);
        enterHeader(tl, 0.45);
        tl.from(".ch-title", { ...OUT, y: 30, duration: 0.8, ease: "power3.out" }, 0.5);
        rise(tl, ".c1-scene--market", 0.8);
        tl.from(".c4-guides line", { scaleY: 0, transformOrigin: "50% 50%", duration: 0.8, stagger: 0.06, ease: "power3.out" }, 0.7);
        // Las compuertas se encienden de izquierda a derecha mientras el hilo se vuelve embudo.
        GX.forEach((_, i) => {
          const at = 0.9 + i * 0.32;
          tl.from(`.c4-gate-${i} line`, { scaleY: 0, transformOrigin: "50% 50%", duration: 0.6, ease: "power3.out" }, at)
            .from(`.c4-gate-${i} circle`, { scale: 0, transformOrigin: "50% 50%", duration: 0.4, ease: "back.out(2)" }, at + 0.15);
          if (i) stroke(tl, `.c4-env .seg-${i}`, at - 0.3, { duration: 0.4 });
          tl.set(`.c4-label-${i}`, { autoAlpha: 1 }, at);
          rise(tl, `.c4-label-${i} > *`, at + 0.1, { stagger: 0.06 });
        });
        tl.set([".c4-q", ".c1-share"], { autoAlpha: 1 }, 2.5);
        tl.from(".c4-q .mono", { ...OUT, y: 14, duration: 0.5 }, 2.5)
          .from(".c4-q b", { ...OUT, scale: 1.25, transformOrigin: "0 100%", duration: 1, ease: "expo.out" }, 2.6);
        rise(tl, [".c4-q .small", ".c1-share > div"], 2.9, { stagger: 0.12 });
      },
    },
  ],
};
