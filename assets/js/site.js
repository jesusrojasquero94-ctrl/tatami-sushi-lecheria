/* TATAMI · shared layout, cinematic intro, cursor, smooth scroll, reveals */
(() => {
const {DISHES, plateSVG} = window.T;
const page = document.body.dataset.page;
/* QIU Agency disclaimer: pon aquí el RIF de QIU Capital Group */
const QIU_RIF = "";
const links = [["index.html","Inicio","home"],["menu.html","Menú","menu"],["nosotros.html","Nosotros","about"],["reservas.html","Reservas","reserve"]];
const brand = `<a href="index.html" class="brand"><img class="mark" src="assets/logo-mark.svg" alt="" width="36" height="36"><span><b>TATAMI</b><small>SUSHI BAR · LECHERÍA</small></span></a>`;

document.body.insertAdjacentHTML("afterbegin", `
<div class="curtain" id="curtain"><div class="panel"></div><div class="panel"></div><div class="panel"></div><div class="panel"></div><div class="panel"></div>
  <div class="logo"><img src="assets/logo-mark.svg" alt=""><span>TATAMI</span><i></i></div></div>
<div class="grain" aria-hidden="true"></div>
<div class="cursor" id="cursor" aria-hidden="true"><div class="ring"></div><div class="dot"></div><div class="lbl" id="clbl"></div></div>
<header class="nav" id="nav">
  ${brand}
  <ul>${links.map(([h,t,k])=>`<li><a href="${h}"${k===page?' aria-current="page"':''}>${t}</a></li>`).join("")}</ul>
  <a href="reservas.html" class="btn btn-line" data-cursor="Reservar">Reservar mesa</a>
  <button class="burger" id="burger" aria-label="Abrir menú"><span></span></button>
</header>
<nav class="mobile-menu" id="mmenu" aria-label="Menú móvil">
  <button class="close" id="mclose">Cerrar ✕</button>
  ${links.map(([h,t],i)=>`<a href="${h}"><span>0${i+1}</span>${t}</a>`).join("")}
</nav>`);
document.body.insertAdjacentHTML("beforeend", `
<footer>
  <div>${brand}<p style="margin-top:22px;max-width:320px">Sushi nikkei y cocina japonesa en Lechería, Anzoátegui. Técnica japonesa, alma caribeña.</p></div>
  <div><h5>Visítanos</h5><p>Av. Principal de Lechería<br>Lechería, Anzoátegui</p><a href="reservas.html#mapa">Cómo llegar →</a></div>
  <div><h5>Horario</h5><p>Martes a domingo<br>12:00 – 23:00</p></div>
  <div><h5>Explora</h5>${links.map(([h,t])=>`<a href="${h}">${t}</a><br>`).join("")}</div>
</footer>
<div class="mega">TATAMI</div>
<div class="qiu"><a href="https://qiuagency.com" target="_blank" rel="noopener"><img src="assets/logo-mark.svg" alt="" width="18" height="18"> Diseño y desarrollo: <b>QIU Agency</b>&nbsp;by QIU Capital Group${QIU_RIF ? ` · RIF ${QIU_RIF}` : ""}</a><span>© ${new Date().getFullYear()} · Todos los derechos reservados</span></div>
<div class="demo"><b>Propuesta conceptual de diseño</b> — no es el sitio oficial de Tatami Sushi Bar. Platos e imágenes de muestra.</div>`);

const $ = s => document.querySelector(s);
$("#burger").onclick = () => $("#mmenu").classList.add("open");
$("#mclose").onclick = () => $("#mmenu").classList.remove("open");

/* glow color per page */
if (document.body.dataset.dish){ const d = DISHES[+document.body.dataset.dish]; document.documentElement.style.setProperty("--glow", d.glow); }

/* plates */
window.fillPlates = (root=document) => root.querySelectorAll("[data-plate]").forEach(el => {
  if (el.dataset.done) return;
  const d = DISHES[+el.dataset.plate];
  el.innerHTML = plateSVG(d, "p" + Math.random().toString(36).slice(2,7)) + `<img src="${d.img}" alt="${d.name}" loading="lazy" onerror="this.remove()">`;
  el.dataset.done = 1;
});
fillPlates();

/* split headings into masked words */
document.querySelectorAll(".split").forEach(el => {
  el.innerHTML = el.innerHTML.split(/(<br\s*\/?>)/).map(part => part.match(/^<br/) ? part :
    part.replace(/(<em>)|(<\/em>)|([^\s<>]+)/g, (m,a,b,w) => a ? "<em>" : b ? "</em>" : `<span class="w"><i>${w}</i></span>`)).join("");
  el.querySelectorAll(".w>i").forEach((i,k) => i.style.transitionDelay = (k*70) + "ms");
});

/* reveal */
const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting){ en.target.classList.add("on"); io.unobserve(en.target); } }), {threshold:.15});
window.observeReveals = (root=document) => root.querySelectorAll(".reveal,.split,.img-reveal").forEach(el => io.observe(el));
observeReveals();

/* counters */
const io2 = new IntersectionObserver(es => es.forEach(en => {
  if (!en.isIntersecting) return; io2.unobserve(en.target);
  const el = en.target, to = +el.dataset.count, pre = el.dataset.prefix||"", suf = el.dataset.suffix||""; let t0;
  const step = t => { t0 ??= t; const p = Math.min((t-t0)/1600,1), e = 1-Math.pow(1-p,4); el.textContent = pre + Math.round(to*e) + suf; if (p<1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}), {threshold:.6});
document.querySelectorAll("[data-count]").forEach(el => io2.observe(el));

/* curtain: full intro once per session, quick between pages */
const curtain = $("#curtain"), seen = sessionStorage.getItem("tatami_intro");
if (seen) curtain.classList.add("quick");
setTimeout(() => { curtain.classList.add("open"); document.dispatchEvent(new Event("tatami:ready")); }, seen ? 80 : 1500);
sessionStorage.setItem("tatami_intro", 1);
document.addEventListener("click", e => {
  const a = e.target.closest("a"); if (!a) return;
  const href = a.getAttribute("href");
  if (!href || href.startsWith("#") || a.target === "_blank" || /^(https?:|mailto:|tel:)/.test(href) || e.metaKey || e.ctrlKey) return;
  e.preventDefault(); curtain.classList.add("quick"); curtain.classList.remove("open"); curtain.classList.add("close");
  setTimeout(() => location.href = href, 750);
});
addEventListener("pageshow", e => { if (e.persisted){ curtain.classList.remove("close"); curtain.classList.add("open"); } });

/* custom cursor */
const cur = $("#cursor"), lbl = $("#clbl"), dot = cur.querySelector(".dot"), ring = cur.querySelector(".ring");
let cx = innerWidth/2, cy = innerHeight/2, rx = cx, ry = cy;
addEventListener("pointermove", e => { cx = e.clientX; cy = e.clientY; }, {passive:true});
document.addEventListener("pointerover", e => {
  const t = e.target.closest("a,button,[data-cursor]");
  cur.classList.toggle("hover", !!t);
  lbl.textContent = t ? (t.dataset.cursor || (t.tagName === "A" ? "Ver" : "")) : "";
});
(function loop(){ rx += (cx-rx)*.18; ry += (cy-ry)*.18;
  dot.style.transform = `translate(${cx}px,${cy}px)`; ring.style.transform = `translate(${rx}px,${ry}px)`;
  lbl.style.left = rx + "px"; lbl.style.top = ry + "px";
  requestAnimationFrame(loop); })();

/* smooth scroll (Lenis) */
const sc = document.createElement("script"); sc.src = "https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js";
sc.onload = () => { if (matchMedia("(prefers-reduced-motion: reduce)").matches || matchMedia("(pointer:coarse)").matches) return;
  const lenis = new Lenis({lerp:.085, smoothWheel:true}); window.lenis = lenis;
  (function raf(t){ lenis.raf(t); requestAnimationFrame(raf); })(performance.now()); };
document.head.appendChild(sc);

/* scroll-linked effects */
const par = [...document.querySelectorAll("[data-parallax]")], marq = [...document.querySelectorAll(".marquee-track")], spins = [...document.querySelectorAll("[data-spin]")];
let lastY = 0;
function onScroll(){
  const y = scrollY, nav = $("#nav");
  nav.classList.toggle("scrolled", y > 40);
  if (y > lastY + 4 && y > 500) nav.classList.add("hide");
  if (y < lastY - 4) nav.classList.remove("hide");
  lastY = y;
  par.forEach(el => { const r = el.getBoundingClientRect(), c = r.top + r.height/2 - innerHeight/2; el.style.translate = `0 ${(-c * +el.dataset.parallax).toFixed(1)}px`; });
  marq.forEach((el,i) => { const w = el.scrollWidth/2; el.style.transform = `translateX(${-(((y*0.4) % w) + (i%2 ? 0 : w*0.5))}px)`; });
  spins.forEach(el => el.style.rotate = `${y * +el.dataset.spin}deg`);
}
addEventListener("scroll", () => requestAnimationFrame(onScroll), {passive:true});
onScroll();
})();
