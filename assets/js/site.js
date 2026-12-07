/* Shared layout + scroll effects for every page */
(() => {
const {DISHES, plateSVG} = window.T;
const page = document.body.dataset.page;
/* QIU Agency disclaimer: pon aquí el RIF de QIU Capital Group */
const QIU_RIF = "";
const links = [["index.html","Inicio","home"],["menu.html","Menú","menu"],["nosotros.html","Nosotros","about"],["reservas.html","Reservas","reserve"]];

const header = `
<div class="progress" id="progress"></div>
<header class="nav" id="nav">
  <a href="index.html" class="brand"><img class="mark" src="assets/logo-mark.svg" alt="" width="38" height="38"><span>TATAMI<small>SUSHI BAR · LECHERÍA</small></span></a>
  <ul>${links.map(([h,t,k])=>`<li><a href="${h}"${k===page?' aria-current="page"':''}>${t}</a></li>`).join("")}</ul>
  <a href="reservas.html" class="btn btn-light">Reservar mesa</a>
  <button class="burger" id="burger" aria-label="Abrir menú"><span></span></button>
</header>
<nav class="mobile-menu" id="mmenu" aria-label="Menú móvil">
  <button class="close" id="mclose" aria-label="Cerrar">✕</button>
  ${links.map(([h,t])=>`<a href="${h}">${t}</a>`).join("")}
</nav>`;
const footer = `
<footer>
  <div><a href="index.html" class="brand"><img class="mark" src="assets/logo-mark.svg" alt="" width="38" height="38"><span>TATAMI<small>SUSHI BAR · LECHERÍA</small></span></a><p style="color:var(--muted);margin-top:18px;max-width:300px">Sushi nikkei y cocina japonesa en Lechería, Anzoátegui.</p></div>
  <div><h5>Visítanos</h5><p>Av. Principal de Lechería<br>Lechería, Anzoátegui</p><a href="reservas.html#mapa">Cómo llegar →</a></div>
  <div><h5>Horario</h5><p>Mar – Dom<br>12:00 – 23:00</p></div>
  <div><h5>Explora</h5>${links.map(([h,t])=>`<a href="${h}">${t}</a><br>`).join("")}</div>
</footer>
<div class="mega">TATAMI</div>
<div class="qiu"><a href="https://qiuagency.com" target="_blank" rel="noopener"><img src="assets/logo-mark.svg" alt="" width="18" height="18"> Diseño y desarrollo: <b>QIU Agency</b> by QIU Capital Group${QIU_RIF ? ` · RIF ${QIU_RIF}` : ""}</a><span>© ${new Date().getFullYear()} · Todos los derechos reservados</span></div>
<div class="demo"><b>Propuesta conceptual de diseño</b> — no es el sitio oficial de Tatami Sushi Bar. Platos e imágenes de muestra.</div>`;
document.body.insertAdjacentHTML("afterbegin", header);
document.body.insertAdjacentHTML("beforeend", footer);

const $ = s => document.querySelector(s);
$("#burger").onclick = () => $("#mmenu").classList.add("open");
$("#mclose").onclick = () => $("#mmenu").classList.remove("open");

/* plate placeholders: <div data-plate="0"></div> */
window.fillPlates = (root=document) => root.querySelectorAll("[data-plate]").forEach((el,k) => {
  if (el.dataset.done) return;
  const d = DISHES[+el.dataset.plate];
  el.innerHTML = plateSVG(d, "p" + Math.random().toString(36).slice(2,7)) + `<img src="${d.img}" alt="${d.name}" loading="lazy" onerror="this.remove()">`;
  el.dataset.done = 1;
});
fillPlates();

/* split headings into words for reveal */
document.querySelectorAll(".split").forEach(el => {
  el.innerHTML = el.innerHTML.split(/(<br\s*\/?>)/).map(part => part.match(/^<br/) ? part :
    part.split(" ").filter(Boolean).map((w,i) => `<span class="w"><i style="transition-delay:${i*60}ms">${w}</i></span>`).join(" ")).join("");
});

/* reveal on view */
const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting){ en.target.classList.add("on"); io.unobserve(en.target); } }), {threshold:.15});
document.querySelectorAll(".reveal,.split").forEach(el => io.observe(el));

/* count-up numbers: <b data-count="60" data-prefix="+"> */
const io2 = new IntersectionObserver(es => es.forEach(en => {
  if (!en.isIntersecting) return; io2.unobserve(en.target);
  const el = en.target, to = +el.dataset.count, pre = el.dataset.prefix||"", suf = el.dataset.suffix||""; let t0;
  const step = t => { t0 ??= t; const p = Math.min((t-t0)/1400,1), e = 1-Math.pow(1-p,3); el.textContent = pre + Math.round(to*e) + suf; if (p<1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}), {threshold:.6});
document.querySelectorAll("[data-count]").forEach(el => io2.observe(el));

/* scroll-linked: progress bar, nav state, parallax [data-parallax="0.2"], marquees, rotate [data-spin] */
const par = [...document.querySelectorAll("[data-parallax]")];
const marq = [...document.querySelectorAll(".marquee-track")];
const spins = [...document.querySelectorAll("[data-spin]")];
let ticking = false;
function onScroll(){
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
  $("#progress").style.transform = `scaleX(${h>0 ? y/h : 0})`;
  $("#nav").classList.toggle("scrolled", y > 40);
  par.forEach(el => { const r = el.getBoundingClientRect(), c = r.top + r.height/2 - innerHeight/2; el.style.translate = `0 ${(-c * +el.dataset.parallax).toFixed(1)}px`; });
  marq.forEach((el,i) => { el.style.transform = `translateX(${(i%2 ? -1 : 1) * ((y*0.35) % (el.scrollWidth/2)) - (i%2 ? 0 : el.scrollWidth/2)}px)`; });
  spins.forEach(el => el.style.rotate = `${y * +el.dataset.spin}deg`);
  ticking = false;
}
addEventListener("scroll", () => { if (!ticking){ ticking = true; requestAnimationFrame(onScroll); } }, {passive:true});
addEventListener("resize", onScroll);
onScroll();

/* set accent per page */
if (document.body.dataset.dish){ const d = DISHES[+document.body.dataset.dish]; document.documentElement.style.setProperty("--bg", d.bg); document.documentElement.style.setProperty("--accent", d.bg); document.documentElement.style.setProperty("--bg2", d.bg2); }
})();
