const lines = [...document.querySelectorAll("#name .line")];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(pointer: fine)").matches;

// Pointer position (0..1) drives font width and weight; each line lags slightly.
let tx = 1, ty = 1;
const cur = lines.map(() => ({ x: 1, y: 1 }));

function apply() {
  lines.forEach((el, i) => {
    const c = cur[i];
    const k = 0.12 - i * 0.035;
    c.x += (tx - c.x) * k;
    c.y += (ty - c.y) * k;
    const wdth = 75 + c.x * 25;
    const wght = 300 + c.y * 500;
    el.style.fontVariationSettings = `"wdth" ${wdth.toFixed(1)}, "wght" ${wght.toFixed(0)}, "opsz" 96`;
  });
}

if (!reduce) {
  if (fine) {
    addEventListener("pointermove", e => {
      tx = e.clientX / innerWidth;
      ty = 1 - e.clientY / innerHeight;
    });
  }
  (function loop(t) {
    if (!fine) { // touch devices: slow idle drift instead
      tx = 0.5 + 0.5 * Math.sin(t / 2200);
      ty = 0.5 + 0.5 * Math.sin(t / 3100 + 1);
    }
    apply();
    requestAnimationFrame(loop);
  })(0);
}

document.getElementById("year").textContent = new Date().getFullYear();
