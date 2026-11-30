const line = document.querySelector("#name .line");
const hero = document.getElementById("top");
const motion = matchMedia("(prefers-reduced-motion: no-preference)");
const fine = matchMedia("(pointer: fine)");

// Pointer position (0..1) drives font width and weight, eased toward the target.
let tx = 1, ty = 0.5, cx = 1, cy = 0.5, raf = 0;

function frame(t) {
  if (!fine.matches) { // touch devices: slow idle drift
    tx = 0.5 + 0.5 * Math.sin(t / 2200);
    ty = 0.5 + 0.5 * Math.sin(t / 3100 + 1);
  }
  cx += (tx - cx) * 0.12;
  cy += (ty - cy) * 0.12;
  line.style.fontVariationSettings =
    `"opsz" 144, "SOFT" ${(cx * 100).toFixed(0)}, "WONK" 1, "wght" ${(400 + cy * 400).toFixed(0)}`;
  const settled = fine.matches && Math.abs(tx - cx) < 0.002 && Math.abs(ty - cy) < 0.002;
  raf = settled ? 0 : requestAnimationFrame(frame);
}
const start = () => { if (!raf && motion.matches) raf = requestAnimationFrame(frame); };
const stop = () => { cancelAnimationFrame(raf); raf = 0; };

addEventListener("pointermove", e => {
  if (!fine.matches) return;
  tx = e.clientX / innerWidth;
  ty = 1 - e.clientY / innerHeight;
  start();
});

// Only animate while the hero is on screen.
new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop())).observe(hero);

document.getElementById("year").textContent = new Date().getFullYear();
