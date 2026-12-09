import { FUNNEL as F } from "../content.js";
import { chain, cubic, through, fracAtX } from "../thread.js";
import { OUT, header, enterHeader, rise } from "./shared.js";

// El hilo es el camino del comprador: cinco estaciones y, entre ellas, la tasa que las une.
const S = [[260, 600], [600, 560], [940, 600], [1280, 560], [1620, 600]];
// Entra por debajo de las etiquetas: baja pegado al margen y sube a la primera estación.
const base = chain(cubic([0, 420], [60, 420], [30, 660], [110, 660]), through([[110, 660], ...S, [1800, 560], [1920, 580]], 34));
const MID = S.slice(1).map(([x, y], i) => [(x + S[i][0]) / 2, (y + S[i][1]) / 2]);

export default {
  shapes: { base },
  html: `
    ${header({ n: "05", title: F.title, hook: F.hook })}
    <svg class="blk art c6-nodes" viewBox="0 0 1920 1080" aria-hidden="true">
      ${S.map(([x, y], i) => `<g class="c6-node is-on c5f-node-${i}"><g class="c5f-orb"><circle class="c6-orbit" cx="${x}" cy="${y}" r="34"/></g><circle class="c6-dot" cx="${x}" cy="${y}" r="11"/></g>`).join("")}
    </svg>
    ${F.stages.map((s, i) => `
      <div class="blk abs c6-stage is-on c5f-stage c5f-s${i}" style="left:${S[i][0]}px; top:400px">
        <p class="mono">${s.f}</p><h3>${s.a}</h3>
      </div>
      <div class="blk abs c5f-metric c5f-metric-${i}" style="left:${S[i][0]}px; top:648px"><b>${s.big}</b><span class="mono">${s.unit}</span></div>`).join("")}
    ${F.rates.map((r, i) => `<p class="blk abs c5f-rate c5f-rate-${i}" style="left:${MID[i][0]}px; top:${MID[i][1]}px">${r}</p>`).join("")}
    <div class="blk abs c5f-acq">
      <p class="mono mono--rec">${F.acquisition.label}</p>
      <div class="c5f-scale">${F.acquisition.zones.map((z, i) => `<div class="c5f-zone c5f-zone--${i}"><b>${z.label}</b><span>${z.text}</span></div>`).join("")}</div>
      <p class="c5f-axis mono"><span>0</span><span>1 USD</span><span>2 USD · límite</span><span>3 USD</span></p>
    </div>
    <ol class="blk abs c5f-steps">${F.acquisition.steps.map((s) => `<li><span class="mono">${s.when}</span><b>${s.what} · ${s.v}</b><small>${s.how}</small></li>`).join("")}</ol>`,
  steps: [
    {
      name: "EMBUDO",
      thread: { p: fracAtX(base, S.at(-1)[0]), duration: 3, ease: "power1.inOut" },
      build(tl) {
        enterHeader(tl);
        // Cada estación se enciende cuando el hilo pasa por ella.
        S.forEach(([x], i) => {
          const at = 0.3 + (x / S.at(-1)[0]) * 2.6;
          tl.from(`.c5f-node-${i} .c6-dot`, { scale: 0, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(2)" }, at - 0.2)
            .from(`.c5f-node-${i} .c5f-orb`, { scale: 0, opacity: 0, transformOrigin: "50% 50%", duration: 0.7, ease: "back.out(1.6)" }, at)
            .from(`.c5f-metric-${i} b`, { ...OUT, scale: 1.3, transformOrigin: "50% 100%", duration: 0.8, ease: "expo.out" }, at + 0.1);
          rise(tl, [`.c5f-s${i}`, `.c5f-metric-${i} span`], at, { y: 14 });
          if (i && F.rates[i - 1]) tl.from(`.c5f-rate-${i - 1}`, { ...OUT, scale: 0.6, duration: 0.5, ease: "back.out(2)" }, at - 0.3);
        });
      },
    },
    {
      name: "ADQUISICION",
      thread: { p: fracAtX(base, 1800) },
      build(tl) {
        tl.set([".c5f-acq", ".c5f-steps"], { autoAlpha: 1 }, 0.3);
        rise(tl, ".c5f-acq > p.mono", 0.3);
        tl.from(".c5f-zone", { scaleX: 0, transformOrigin: "0 50%", duration: 0.6, ease: "power3.out", stagger: 0.25 }, 0.4);
        rise(tl, [".c5f-axis", ".c5f-steps li"], 0.9, { stagger: 0.15 });
      },
    },
  ],
};
