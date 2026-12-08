import { COMMUNITY as K, META } from "../content.js";
import { chain, cubic, fracAtX } from "../thread.js";
import { OUT, header, enterHeader, rise, sink } from "./shared.js";

// La línea es la cinta magnética: pasa por la ventana de cada cassette. Al cierre sube a subrayar FOOTAGE.
const Y = 800;
const TX = K.tapes.map((_, i) => 120 + i * 340);
const center = (i) => TX[i] + 150;
const base = chain(cubic([0, 960], [70, 960], [40, Y], [110, Y]), [1920, Y]);
const close = chain(cubic([0, 960], [200, 960], [180, 700], [380, 700]), [1540, 700]);

const tapeSvg = `
  <svg viewBox="0 0 300 140" aria-hidden="true">
    <path class="tape__body" fill-rule="evenodd" d="M10 0H290Q300 0 300 10V130Q300 140 290 140H10Q0 140 0 130V10Q0 0 10 0Z M48 44H252Q262 44 262 54V86Q262 96 252 96H48Q38 96 38 86V54Q38 44 48 44Z"/>
    <g class="tape__reel-g"><circle class="tape__reel" cx="80" cy="70" r="20"/><path class="tape__reel" d="M80 52V58M80 82V88M62 70H68M92 70H98"/></g>
    <g class="tape__reel-g"><circle class="tape__reel" cx="220" cy="70" r="20"/><path class="tape__reel" d="M220 52V58M220 82V88M202 70H208M232 70H238"/></g>
  </svg>`;

const tapeStep = (i) => ({
  name: `CINTA_${i + 1}`,
  thread: { p: fracAtX(base, center(i)) },
  build(tl) {
    if (i) tl.to(`.c5-d${i - 1}`, { ...OUT, y: -18, duration: 0.4, ease: "power2.in" }, 0);
    tl.from(`.c5-tape-${i}`, { y: 40, ...OUT, duration: 0.7, ease: "power3.out" }, 0.1)
      .from(`.c5-d${i} > div:first-child > *`, { ...OUT, y: 26, duration: 0.6, stagger: 0.07, ease: "power3.out" }, 0.35)
      .from(`.c5-d${i} > :last-child`, { ...OUT, y: 26, duration: 0.7, ease: "power3.out" }, 0.55);
  },
});

export default {
  shapes: { base, close },
  html: `
    ${header({ n: "08", title: K.title, hook: K.hook })}
    <div class="blk abs c5-panel">${K.tapes.map((t, i) => `
      <div class="c5-detail c5-d${i}">
        <div><p class="mono">${t.code}</p><h3>${t.name}</h3><p class="c5-kind">${t.kind}</p></div>
        <ul class="c5-points">${t.points.map((p) => `<li>${p}</li>`).join("")}</ul>
      </div>`).join("")}</div>
    <div class="blk abs c5-tapes" data-c5-tapes>
      ${K.tapes.map((t, i) => `
        <div class="c5-tape-${i}" data-ls-magnet style="left:${TX[i]}px">
          <button type="button" class="tape" data-ls-target data-step="${i + 1}" aria-pressed="false" aria-label="${t.code}: ${t.name}">
            ${tapeSvg}
            <span class="tape__label"><b>${t.code}</b><span>${t.kind.split(" · ")[0]}</span></span>
            <span class="tape__name">${t.name}</span>
          </button>
        </div>`).join("")}
      <span class="c5-halo" data-ls-halo aria-hidden="true"></span>
    </div>

    <h2 class="blk abs c8-end-title">${META.game}</h2>
    <p class="blk abs c8-end-tag">“${META.tagline}”</p>
    <ul class="blk abs c8-goals">${K.goals.map((g) => `<li>${g}</li>`).join("")}</ul>
    <p class="blk abs c8-end-pitch">${K.closing}</p>`,
  steps: [
    { name: "ENTER", thread: { p: fracAtX(base, 110) }, build: (tl) => enterHeader(tl) },
    ...K.tapes.map((_, i) => tapeStep(i)),
    {
      name: "CIERRE",
      // Todo se retira; el hilo sube, subraya FOOTAGE y se detiene dentro del cuadro: fin del recorrido.
      thread: { shape: "close", p: 1, duration: 1.8, ease: "power3.inOut" },
      build(tl) {
        sink(tl, [".ch-head", ".ch-num", ".c5-panel", ".c5-tapes"], 0);
        tl.set([".c8-end-title", ".c8-end-tag", ".c8-goals", ".c8-end-pitch"], { autoAlpha: 1 }, 0.9);
        tl.from(".c8-end-title", { ...OUT, yPercent: 35, duration: 1.3, ease: "expo.out" }, 1.0)
          .from(".c8-end-tag", { ...OUT, y: 20, duration: 0.9, ease: "power3.out" }, 1.6)
          .from(".c8-goals li", { ...OUT, y: 16, duration: 0.6, stagger: 0.12 }, 1.9)
          .from(".c8-end-pitch", { ...OUT, duration: 0.9 }, 2.4);
      },
    },
  ],
  // Cada cinta se puede inspeccionar (salta a su paso). Imán de lusion/effects/cursor.
  mount(el, api) {
    const root = el.querySelector("[data-c5-tapes]");
    const magnet = window.LoopSmithMotion.cursor(root, { distance: 120, strength: 0.18, rotation: 4 });
    const buttons = [...root.querySelectorAll(".tape")];
    const onClick = (e) => { const b = e.target.closest(".tape"); if (b) { api.goStep(Number(b.dataset.step)); b.blur(); } };
    root.addEventListener("click", onClick);
    const off = api.onStep((step) => buttons.forEach((b, i) => {
      b.classList.toggle("is-on", step >= i + 1);
      b.classList.toggle("is-now", step === i + 1);
      b.setAttribute("aria-pressed", String(step === i + 1));
    }));
    return () => { root.removeEventListener("click", onClick); off(); magnet.destroy(); };
  },
};
