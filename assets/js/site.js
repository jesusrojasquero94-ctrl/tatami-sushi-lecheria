/* Shared layout + scroll effects for every page */
(() => {
const {DISHES, plateSVG} = window.T;
const page = document.body.dataset.page;
/* QIU Agency disclaimer: pon aquí el RIF de QIU Capital Group */
const QIU_RIF = "J-50880192-0";
const links = [["index.html","Inicio","home"],["menu.html","Menú","menu"],["nosotros.html","Nosotros","about"],["reservas.html","Reservas","reserve"]];

const ICON = {
  wa:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.5-.3Z"/></svg>',
  ig:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  tt:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 2h-3.3v13.2a2.9 2.9 0 1 1-2-2.8V9a6.3 6.3 0 1 0 5.3 6.2V8.4a7.9 7.9 0 0 0 4.4 1.4V6.5a4.4 4.4 0 0 1-4.4-4.5Z"/></svg>',
  map:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 21s-7-6.3-7-11.5a7 7 0 0 1 14 0C19 14.7 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  up:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>'
};
const WA_URL = `https://wa.me/${window.T.WHATSAPP || ""}`;
const header = `
<div class="progress" id="progress"></div>
<header class="nav" id="nav">
  <a href="index.html" class="brand" aria-label="Tatami, inicio"><img class="mark" src="assets/logo-mark.svg" alt="" width="34" height="34"><span>TATAMI<small>SUSHI BAR · LECHERÍA</small></span></a>
  <nav class="links" id="navlinks" aria-label="Principal"><span class="pill" id="pill"></span>${links.map(([h,t,k])=>`<a href="${h}"${k===page?' aria-current="page"':''}>${t}</a>`).join("")}</nav>
  <div class="actions">
    <a href="${WA_URL}" target="_blank" rel="noopener" class="icon-btn" aria-label="WhatsApp">${ICON.wa}</a>
    <a href="reservas.html" class="btn btn-light nav-cta">Reservar <span class="arr">→</span></a>
    <button class="burger" id="burger" aria-label="Abrir menú" aria-expanded="false"><span></span><span></span></button>
  </div>
</header>
<div class="mobile-menu" id="mmenu" role="dialog" aria-label="Menú">
  <nav>${links.map(([h,t,k],i)=>`<a href="${h}"${k===page?' aria-current="page"':''}><em>0${i+1}</em>${t}</a>`).join("")}</nav>
  <div class="mm-foot">
    <a href="reservas.html" class="btn btn-light">Reservar mesa →</a>
    <div class="socials"><a href="${WA_URL}" target="_blank" rel="noopener" aria-label="WhatsApp">${ICON.wa}</a><a href="https://www.instagram.com/" target="_blank" rel="noopener" aria-label="Instagram">${ICON.ig}</a><a href="reservas.html#mapa" aria-label="Ubicación">${ICON.map}</a></div>
    <p>Av. Principal de Lechería · Mar – Dom 12:00 – 23:00</p>
  </div>
</div>`;
const footer = `
<section class="pre-foot">
  <div class="pf-card">
    <div class="pf-text"><span class="pf-kicker">¿Antojo de sushi?</span><h2>Reserva hoy,<br>come mejor.</h2><p>Mesa, barra del chef o terraza. Te confirmamos por WhatsApp en minutos.</p>
      <div class="pf-btns"><a href="reservas.html" class="btn btn-light">Reservar mesa →</a><a href="${WA_URL}" target="_blank" rel="noopener" class="btn btn-ghost">${ICON.wa} Escríbenos</a></div></div>
    <div class="pf-plate" data-plate="0" data-spin="0.05"></div>
  </div>
</section>
<footer class="foot">
  <div class="f-brand">
    <a href="index.html" class="brand"><img class="mark" src="assets/logo-mark.svg" alt="" width="40" height="40"><span>TATAMI<small>SUSHI BAR · LECHERÍA</small></span></a>
    <p>Sushi nikkei y cocina japonesa con sabor del Caribe, a pocas cuadras del mar de Lechería.</p>
    <div class="socials"><a href="https://www.instagram.com/" target="_blank" rel="noopener" aria-label="Instagram">${ICON.ig}</a><a href="${WA_URL}" target="_blank" rel="noopener" aria-label="WhatsApp">${ICON.wa}</a><a href="https://www.tiktok.com/" target="_blank" rel="noopener" aria-label="TikTok">${ICON.tt}</a><a href="https://www.google.com/maps/search/?api=1&query=Tatami+Sushi+Bar+Lecheria" target="_blank" rel="noopener" aria-label="Google Maps">${ICON.map}</a></div>
  </div>
  <div><h5>Visítanos</h5><p>Av. Principal de Lechería<br>Lechería, Anzoátegui<br>Venezuela</p><a class="f-link" href="https://www.google.com/maps/search/?api=1&query=Tatami+Sushi+Bar+Lecheria" target="_blank" rel="noopener">Abrir en Google Maps <span>↗</span></a></div>
  <div><h5>Horario <span class="open-now" id="openNow"></span></h5>
    <ul class="hours"><li><span>Martes – Jueves</span><span>12:00 – 23:00</span></li><li><span>Viernes – Sábado</span><span>12:00 – 23:00</span></li><li><span>Domingo</span><span>12:00 – 23:00</span></li><li><span>Lunes</span><span>Cerrado</span></li></ul></div>
  <div><h5>Explora</h5><nav class="f-nav">${links.map(([h,t])=>`<a href="${h}">${t}<span>→</span></a>`).join("")}</nav></div>
</footer>
<div class="mega" aria-hidden="true"><span id="megaTxt">TATAMI</span></div>
<div class="bottom-bar">
  <span>© ${new Date().getFullYear()} Tatami Sushi Bar · Lechería</span>
  <a class="qiu-link" href="https://qiuagency.com" target="_blank" rel="noopener"><img src="assets/logo-mark.svg" alt="" width="18" height="18"> Diseño y desarrollo: <b>QIU Agency</b> by QIU Capital Group${QIU_RIF ? ` · RIF ${QIU_RIF}` : ""}</a>
  <button class="to-top" id="toTop" aria-label="Volver arriba">${ICON.up}</button>
</div>
<div class="demo"><b>Propuesta conceptual de diseño</b> — no es el sitio oficial de Tatami Sushi Bar. Platos e imágenes de muestra.</div>`;
document.body.insertAdjacentHTML("afterbegin", header + `<div class="curtain" id="curtain"><div class="c-logo"><img src="assets/logo-mark.svg" alt=""><b>TATAMI</b><small>SUSHI BAR · LECHERÍA</small></div></div>`);
document.body.insertAdjacentHTML("beforeend", footer);

const $ = s => document.querySelector(s);
/* mobile menu */
const burger = $("#burger"), mm = $("#mmenu");
burger.onclick = () => { const o = !mm.classList.contains("open"); mm.classList.toggle("open", o); burger.classList.toggle("x", o); burger.setAttribute("aria-expanded", o); document.body.style.overflow = o ? "hidden" : ""; };
/* sliding pill indicator in the header */
const pill = $("#pill"), navlinks = $("#navlinks");
const movePill = el => { if (!el){ pill.style.opacity = 0; return; } pill.style.opacity = 1; pill.style.width = el.offsetWidth + "px"; pill.style.transform = `translateX(${el.offsetLeft}px)`; };
const curLink = () => navlinks.querySelector('[aria-current]');
navlinks.querySelectorAll("a").forEach(a => a.addEventListener("pointerenter", () => movePill(a)));
navlinks.addEventListener("pointerleave", () => movePill(curLink()));
addEventListener("load", () => movePill(curLink())); setTimeout(() => movePill(curLink()), 300);
/* open-now badge (Caracas time) */
(() => { const n = new Date(new Date().toLocaleString("en-US", {timeZone:"America/Caracas"})), d = n.getDay(), h = n.getHours();
  const open = d !== 1 && h >= 12 && h < 23; const el = $("#openNow"); el.textContent = open ? "Abierto ahora" : "Cerrado ahora"; el.classList.toggle("closed", !open); })();
$("#toTop").onclick = () => scrollTo({top:0, behavior:"smooth"});
/* cinematic curtain: logo intro once per session, soft wipe between pages */
const curtain = $("#curtain"), seen = sessionStorage.getItem("tatami_seen");
if (seen) curtain.classList.add("quick");
requestAnimationFrame(() => setTimeout(() => curtain.classList.add("up"), seen ? 60 : 1300));
sessionStorage.setItem("tatami_seen", 1);
document.addEventListener("click", e => {
  const a = e.target.closest("a"); if (!a) return;
  const href = a.getAttribute("href") || "";
  if (!href || href.startsWith("#") || a.target === "_blank" || /^(https?:|mailto:|tel:)/.test(href) || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault(); curtain.classList.add("quick"); curtain.classList.remove("up"); curtain.classList.add("down");
  setTimeout(() => location.href = href, 620);
});
addEventListener("pageshow", e => { if (e.persisted){ curtain.classList.remove("down"); curtain.classList.add("up"); } });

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
  const nav = $("#nav"); nav.classList.toggle("scrolled", y > 40);
  if (y > (window.__lastY||0) + 6 && y > 300 && !mm.classList.contains("open")) nav.classList.add("hide");
  if (y < (window.__lastY||0) - 6) nav.classList.remove("hide");
  window.__lastY = y;
  const mg = $("#megaTxt"); if (mg){ const r = mg.getBoundingClientRect(); mg.style.backgroundPosition = `${50 + (r.top/innerHeight)*30}% 50%`; }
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
