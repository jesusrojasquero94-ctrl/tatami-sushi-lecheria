/* ====== CONFIG: cambia aquí platos, colores, WhatsApp ====== */
const WHATSAPP = ""; // ej: "58414XXXXXXX" (vacío = el cliente elige contacto)

const DISHES = [
  {name:"Acevichado Roll", glow:"#E0663F", kanji:"鮭", sauce:"#F08A4B", word:"SALMÓN", bg:"#EE6A43", bg2:"#A9361A", tag:"Firma de la casa",
   desc:"Langostino empanizado y aguacate, cubierto con láminas de salmón y bañado en salsa acevichada.",
   type:"roll", c:{top:"#F27B50",fill:"#F5B48F",fill2:"#7FB23A",sauce:"#F6C66B"}, img:"img/01-acevichado.webp",
   fl:["salmon","sesame","scallion","chili","salmon","sesame"]},
  {name:"Tiradito Nikkei", glow:"#E3B23C", kanji:"鯛", sauce:"#F2C230", word:"TIRADITO", bg:"#2E7A57", bg2:"#0E3526", tag:"Fresco",
   desc:"Finas láminas de pesca del día en leche de tigre de ají amarillo, cebolla morada y cilantro.",
   type:"tiradito", c:{fish:"#F4E3D7",sauce:"#F2C230",onion:"#B03A7A"}, img:"img/02-tiradito.webp",
   fl:["lime","cilantro","chili","chili","cilantro","sesame"]},
  {name:"Tuna Tataki", glow:"#C42A44", kanji:"鮪", sauce:"#4A1C12", word:"TATAKI", bg:"#B3243C", bg2:"#560A1A", tag:"Sellado",
   desc:"Atún sellado a la pimienta con ajonjolí tostado, cebollín y ponzu cítrico.",
   type:"tataki", c:{fish:"#B5213A",sear:"#3b1a14"}, img:"img/03-tataki.webp",
   fl:["sesame","scallion","sesame","ginger","scallion","sesame"]},
  {name:"Dragon Roll", glow:"#5E9A5E", kanji:"龍", sauce:"#2E1608", word:"DRAGÓN", bg:"#2D5A8A", bg2:"#0D1F36", tag:"Favorito",
   desc:"Tempura de langostino y queso crema, coronado con anguila glaseada, aguacate y salsa unagi.",
   type:"roll", c:{top:"#6E3A1F",fill:"#F2D9B8",fill2:"#8DBE4A",sauce:"#3A1C0E"}, img:"img/04-dragon.webp",
   fl:["avocado","sesame","eel","scallion","avocado","sesame"]},
  {name:"Morro Roll", glow:"#E6993A", kanji:"甘", sauce:"#5A2A0E", word:"PLÁTANO", bg:"#E6A23A", bg2:"#9A560C", tag:"Sabor local",
   desc:"Roll tempura con plátano maduro, queso crema y kani, terminado con salsa teriyaki de papelón.",
   type:"roll", c:{top:"#E9B44C",fill:"#F7E3B0",fill2:"#F08A3C",sauce:"#5A2A10"}, img:"img/05-morro.webp",
   fl:["plantain","sesame","plantain","chili","sesame","scallion"]},
  {name:"Nigiri Moriawase", glow:"#D9765B", kanji:"握", sauce:"#2A120A", word:"NIGIRI", bg:"#35303D", bg2:"#120F16", tag:"Del itamae",
   desc:"Selección del chef: salmón, atún, pesca blanca y langostino sobre arroz de la casa.",
   type:"nigiri", c:{}, img:"img/06-nigiri.webp",
   fl:["ginger","wasabi","salmon","sesame","ginger","sesame"]},
];

const MENU = {
  "Rolls":[
    ["Acevichado Roll","Langostino, aguacate, salmón y salsa acevichada.","Firma",0],
    ["Dragon Roll","Tempura de langostino, anguila, aguacate y unagi.","",3],
    ["Morro Roll","Plátano maduro, queso crema, kani y teriyaki de papelón.","Local",4],
    ["Philadelphia Roll","Salmón, queso crema y pepino, cubierto de ajonjolí.","",0],
    ["Furai Roll","Roll empanizado de kani, queso crema y aguacate.","",4],
    ["Spicy Tuna","Atún picante, cebollín y togarashi.","Picante",2],
  ],
  "Tiraditos & Crudos":[
    ["Tiradito Nikkei","Pesca del día en leche de tigre de ají amarillo.","Fresco",1],
    ["Tuna Tataki","Atún sellado, ponzu y ajonjolí.","",2],
    ["Ceviche Nikkei","Pescado, pulpo y langostino en leche de tigre acevichada.","",1],
    ["Sashimi Mixto","12 cortes del día.","",5],
  ],
  "Nigiri & Sashimi":[
    ["Nigiri Moriawase","8 piezas a elección del chef.","Chef",5],
    ["Nigiri de Salmón","2 piezas, opcional flameado.","",5],
    ["Nigiri Acevichado","Salmón flameado y salsa acevichada.","",0],
    ["Gunkan Spicy","Alga rellena de mix picante de la casa.","",2],
  ],
  "Calientes":[
    ["Gyozas","Masa fina rellena de cerdo y vegetales, salsa ponzu.","",3],
    ["Yakimeshi","Arroz salteado al wok con pollo, camarón y vegetales.","",4],
    ["Ebi Tempura","Langostinos en tempura crocante.","",4],
    ["Ramen Tatami","Caldo de la casa, chashu, huevo marinado y nori.","Nuevo",3],
  ],
};

/* ====== SVG builders ====== */
const R = (a,b)=>a+Math.random()*(b-a);
function rice(r,n=26){let s="";for(let i=0;i<n;i++){const a=R(0,6.28),d=R(r*.58,r*.95);s+=`<ellipse cx="${(Math.cos(a)*d).toFixed(1)}" cy="${(Math.sin(a)*d).toFixed(1)}" rx="${R(2.2,3.4).toFixed(1)}" ry="${R(1.2,1.8).toFixed(1)}" fill="#fff" opacity=".85" transform="rotate(${R(0,180)|0} ${(Math.cos(a)*d).toFixed(1)} ${(Math.sin(a)*d).toFixed(1)})"/>`}return s}
function rollPiece(x,y,r,c){
  return `<g transform="translate(${x} ${y})">
  <circle r="${r*1.04}" fill="rgba(0,0,0,.35)" transform="translate(4 6)"/>
  <circle r="${r}" fill="${c.top}"/>
  <path d="M${-r} 0a${r} ${r} 0 0 1 ${2*r} 0" fill="rgba(255,255,255,.18)"/>
  <circle r="${r*.84}" fill="#F3EEE4"/>${rice(r*.84)}
  <circle r="${r*.5}" fill="#17201B"/>
  <circle r="${r*.44}" fill="${c.fill}"/>
  <circle cx="${r*.14}" cy="${-r*.12}" r="${r*.18}" fill="${c.fill2}"/>
  <circle cx="${-r*.16}" cy="${r*.1}" r="${r*.15}" fill="#FBF6EC"/>
  </g>`}
function plateBase(id){
  return `<defs>
   <radialGradient id="pl${id}" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#2b2a2e"/><stop offset=".7" stop-color="#121114"/><stop offset="1" stop-color="#050506"/></radialGradient>
   <radialGradient id="rim${id}" cx=".5" cy=".5" r=".5"><stop offset=".88" stop-color="rgba(255,255,255,0)"/><stop offset=".97" stop-color="rgba(255,255,255,.14)"/><stop offset="1" stop-color="rgba(255,255,255,0)"/></radialGradient>
  </defs>
  <circle cx="300" cy="300" r="270" fill="url(#pl${id})"/>
  <circle cx="300" cy="300" r="270" fill="url(#rim${id})"/>
  <circle cx="300" cy="300" r="205" fill="none" stroke="rgba(255,255,255,.05)" stroke-width="2"/>`}
function drizzle(color,w=6){
  let d="M150 230";for(let i=0;i<9;i++){d+=` Q ${175+i*32} ${i%2?190:290} ${190+i*32} ${i%2?330:250}`}
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" opacity=".92"/>`}
function plateSVG(dish,id){
  const c=dish.c;let inner="";
  if(dish.type==="roll"){
    const pts=[[190,215],[255,250],[320,285],[385,320],[450,355],[215,330],[350,410]];
    pts.slice(0,7).forEach((p,i)=>{inner+=rollPiece(p[0]+(i>4?-10:0),p[1]+(i>4?40:0),46,c)});
    inner+=drizzle(c.sauce,5);
    inner+=`<g fill="#F3EEE4">${Array.from({length:40},()=>`<ellipse cx="${R(160,460)|0}" cy="${R(190,440)|0}" rx="2.2" ry="1.2"/>`).join("")}</g>`;
    inner+=`<g transform="translate(430 200)"><path d="M0 0c22-14 50-8 58 12-20 18-48 16-58-12Z" fill="#9BCB5A"/><path d="M8 18c18-8 36-4 46 6" stroke="#6F9E33" stroke-width="3" fill="none"/></g>`;
  } else if(dish.type==="tiradito"){
    inner+=`<ellipse cx="300" cy="300" rx="190" ry="185" fill="${c.sauce}" opacity=".9"/><ellipse cx="290" cy="290" rx="150" ry="140" fill="#F7D862" opacity=".6"/>`;
    for(let i=0;i<8;i++){const a=i/8*6.283;const x=300+Math.cos(a)*105,y=300+Math.sin(a)*105;
      inner+=`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(a*57.3+90)|0})"><ellipse rx="34" ry="62" fill="${c.fish}"/><path d="M-20 -40Q0 0 -18 44M0 -52Q16 0 2 54M18 -40Q30 0 16 44" stroke="#E9C6B4" stroke-width="2.5" fill="none"/></g>`}
    for(let i=0;i<10;i++){inner+=`<circle cx="${R(200,400)|0}" cy="${R(200,400)|0}" r="${R(9,15)|0}" fill="none" stroke="${c.onion}" stroke-width="4"/>`}
    inner+=`<g fill="#3E8A3A">${Array.from({length:22},()=>`<path transform="translate(${R(190,410)|0} ${R(190,410)|0}) rotate(${R(0,360)|0})" d="M0 0c6-8 14-8 16 0-6 6-12 6-16 0Z"/>`).join("")}</g>`;
    inner+=`<g fill="#E23B2E">${Array.from({length:12},()=>`<circle cx="${R(200,400)|0}" cy="${R(200,400)|0}" r="3"/>`).join("")}</g>`;
  } else if(dish.type==="tataki"){
    for(let i=0;i<7;i++){const x=170+i*42,y=190+i*30;
      inner+=`<g transform="translate(${x} ${y}) rotate(-35)"><rect x="-26" y="-58" width="52" height="116" rx="8" fill="rgba(0,0,0,.35)" transform="translate(5 7)"/><rect x="-26" y="-58" width="52" height="116" rx="8" fill="${c.sear}"/><rect x="-19" y="-51" width="38" height="102" rx="6" fill="${c.fish}"/><rect x="-10" y="-46" width="14" height="92" rx="6" fill="#D0344F" opacity=".7"/></g>`}
    inner+=`<path d="M150 420 Q300 380 470 430" stroke="#2A140A" stroke-width="16" stroke-linecap="round" fill="none" opacity=".85"/>`;
    inner+=`<g fill="#F3EEE4">${Array.from({length:70},()=>`<ellipse cx="${R(150,450)|0}" cy="${R(160,450)|0}" rx="2.4" ry="1.3" transform="rotate(${R(0,180)|0})" transform-origin="center"/>`).join("")}</g>`;
    inner+=`<g fill="none" stroke="#7DBB4B" stroke-width="5">${Array.from({length:14},()=>`<circle cx="${R(170,440)|0}" cy="${R(170,440)|0}" r="7"/>`).join("")}</g>`;
  } else if(dish.type==="nigiri"){
    const fish=[["#F27B50","#FFD1B8"],["#B5213A","#E05A70"],["#F4ECE2","#D9CFC4"],["#F7A27A","#E2553B"]];
    const pos=[[220,215],[380,245],[200,355],[360,385]];
    pos.forEach((p,i)=>{const f=fish[i];
      inner+=`<g transform="translate(${p[0]} ${p[1]}) rotate(-24)">
      <rect x="-70" y="-30" width="140" height="64" rx="30" fill="rgba(0,0,0,.4)" transform="translate(6 9)"/>
      <rect x="-64" y="-26" width="128" height="56" rx="26" fill="#F3EEE4"/>
      <path d="M-78 -18Q0 -46 78 -18Q86 6 74 22Q0 46 -74 22Q-86 4 -78 -18Z" fill="${f[0]}"/>
      ${i===3?`<path d="M-60 -10 Q0 -30 60 -10" stroke="#fff" stroke-width="5" fill="none" opacity=".7"/>`:[-40,-15,10,35].map(x=>`<path d="M${x} -30Q${x+12} 0 ${x} 32" stroke="${f[1]}" stroke-width="5" fill="none" opacity=".75"/>`).join("")}
      <path d="M-60 -16 Q0 -38 60 -16" stroke="rgba(255,255,255,.35)" stroke-width="4" fill="none"/></g>`});
    inner+=`<g transform="translate(470 300)"><path d="M-30 0c0-30 60-30 60 0s-60 30-60 0Z" fill="#F4B6B0"/><path d="M-24 -6c10-14 40-14 48 0" stroke="#E7958E" stroke-width="3" fill="none"/></g><circle cx="130" cy="290" r="22" fill="#9CC54A"/><circle cx="124" cy="284" r="8" fill="#B9DB72"/>`;
  }
  return `<svg viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">${plateBase(id)}${inner}</svg>`;
}
const ING = {
  salmon:`<svg viewBox="0 0 60 40"><path d="M4 22C10 6 44 2 56 14 52 30 18 38 4 22Z" fill="#F27B50"/><path d="M16 10q6 12 0 24M28 7q6 14 0 28M40 8q5 12 0 24" stroke="#FFD1B8" stroke-width="3" fill="none"/></svg>`,
  sesame:`<svg viewBox="0 0 20 20"><ellipse cx="10" cy="10" rx="8" ry="4.5" fill="#F7EEDC" transform="rotate(30 10 10)"/></svg>`,
  scallion:`<svg viewBox="0 0 30 30"><circle cx="15" cy="15" r="11" fill="none" stroke="#7DBB4B" stroke-width="5"/><circle cx="15" cy="15" r="5" fill="none" stroke="#C8E59A" stroke-width="2"/></svg>`,
  chili:`<svg viewBox="0 0 30 30"><circle cx="15" cy="15" r="12" fill="#D7261E"/><circle cx="15" cy="15" r="7" fill="#F2C9A8"/><circle cx="13" cy="13" r="1.6" fill="#fff"/><circle cx="17" cy="16" r="1.6" fill="#fff"/></svg>`,
  lime:`<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="#6DA634"/><circle cx="20" cy="20" r="14" fill="#C9E58A"/>${[0,1,2,3,4,5,6,7].map(i=>`<path d="M20 20L${20+13*Math.cos(i*.785)} ${20+13*Math.sin(i*.785)}" stroke="#EAF6C8" stroke-width="1.6"/>`).join("")}</svg>`,
  cilantro:`<svg viewBox="0 0 40 40"><path d="M20 38V18" stroke="#3E7D2E" stroke-width="2"/><path d="M20 20c-12-2-14-14-4-16 2 6 6 8 4 16Zm0 0c12-2 14-14 4-16-2 6-6 8-4 16Z" fill="#4C9A3A"/></svg>`,
  onion:`<svg viewBox="0 0 30 30"><circle cx="15" cy="15" r="12" fill="none" stroke="#B03A7A" stroke-width="4"/><circle cx="15" cy="15" r="6" fill="none" stroke="#E7A6C8" stroke-width="3"/></svg>`,
  ginger:`<svg viewBox="0 0 40 30"><path d="M4 18C6 4 34 2 36 14 34 26 8 30 4 18Z" fill="#F4B6B0"/><path d="M10 14q10-8 20 0" stroke="#E7958E" stroke-width="2" fill="none"/></svg>`,
  avocado:`<svg viewBox="0 0 50 30"><path d="M4 16C8 4 40 2 46 12 44 26 10 30 4 16Z" fill="#3E6B1F"/><path d="M8 16C12 7 38 6 42 13 40 22 12 25 8 16Z" fill="#B9D86A"/></svg>`,
  eel:`<svg viewBox="0 0 60 30"><rect x="4" y="6" width="52" height="18" rx="9" fill="#6E3A1F"/><path d="M10 10h40" stroke="#3A1C0E" stroke-width="3"/></svg>`,
  plantain:`<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" fill="#C9781C"/><circle cx="20" cy="20" r="12" fill="#F2B84B"/><circle cx="20" cy="20" r="4" fill="#E39B2D"/></svg>`,
  wasabi:`<svg viewBox="0 0 40 30"><path d="M6 24c0-14 10-20 14-20s14 6 14 20Z" fill="#9CC54A"/><path d="M14 14c2-4 6-6 8-6" stroke="#C3E07F" stroke-width="2" fill="none"/></svg>`,
};
const FL_POS=[[16,22,70],[30,70,46],[70,18,40],[80,64,74],[62,82,30],[12,52,26],[88,38,28],[44,12,24]];


/* expose for pages */
window.T = {WHATSAPP, DISHES, MENU, plateSVG, ING, FL_POS, R};
