"use strict";
/* ============================================================
   ACUAREANDO — versión web autónoma para Capacitor/Android
   Sin servidor: la partida se guarda en localStorage.
   Publicidad y avisos simulados con hooks claros para AdMob
   y notificaciones locales reales (ver showRewardedAd, etc.).
   ============================================================ */

/* ---------------- Datos: mares ---------------- */
const SEAS = [
  { id:"cantabrico", name:"Cantábrico", sub:"Roca, kelp y agua verde", unlockLevel:1,
    water:["#2e8fa3","#0d5a6e","#073f52"], sand:"#8a7a55", habitat:"kelp",
    note:"Amaneció con mar de fondo y olor a salitre." },
  { id:"mediterraneo", name:"Mediterráneo", sub:"Posidonia y luz clara", unlockLevel:1,
    water:["#4fc3d8","#1b8aa8","#0d5f7e"], sand:"#d9c491", habitat:"posidonia",
    note:"Agua clara como un cristal recién frotado." },
  { id:"atlantico", name:"Atlántico y Galicia", sub:"Granito de las rías", unlockLevel:2,
    water:["#3a9db8","#14657f","#0a465e"], sand:"#a08b62", habitat:"granito",
    note:"La ría baja mansa y los mejillones brillan." },
  { id:"rios", name:"Ríos y lagos", sub:"Troncos, raíces y grava", unlockLevel:2,
    water:["#6db894","#2e7d63","#174f42"], sand:"#7d7355", habitat:"rio",
    note:"Corriente suave entre raíces y piedras." },
  { id:"canarias", name:"Canarias", sub:"Basalto negro volcánico", unlockLevel:3,
    water:["#35b3c9","#12809a","#0a5a74"], sand:"#4a4238", habitat:"basalto",
    note:"Arena negra y agua que no conoce el invierno." },
  { id:"arrecife", name:"Arrecife tropical", sub:"Coral denso y color", unlockLevel:3,
    water:["#4fd8e0","#17a7bd","#0b6e8c"], sand:"#e8d9a8", habitat:"coral",
    note:"El coral amanece lleno de vecinos." },
  { id:"caribe", name:"Caribe", sub:"Arena blanca y turquesa", unlockLevel:4,
    water:["#6fe3dd","#22b8bd","#0d7d96"], sand:"#f2e6c4", habitat:"caribe",
    note:"Turquesa de postal y brisa floja." },
  { id:"pacifico", name:"Pacífico", sub:"Agua abierta y profunda", unlockLevel:5,
    water:["#2a7fb8","#125a8c","#083d66"], sand:"#6d7a72", habitat:"pacifico",
    note:"Horizonte grande, peces de paso." },
];

/* ---------------- Datos: especies ----------------
   shape: cuerpo (largo/alto), colors: [lomo, vientre, aleta],
   pattern: none|bandas|manchas|rayas|linea|mitad, special: forma propia,
   swim: patrol|hover|bottom|slow|school, size: escala relativa real */
const SPECIES = [
  // Cantábrico
  {id:"lubina",name:"Lubina",sea:"cantabrico",rarity:"raro",cost:180,size:1.25,swim:"patrol",oviparous:true,
   shape:[2.5,.62],colors:["#5d7484","#e8eef0","#42586a"],pattern:"linea",
   desc:"Plateada y alargada, lomo azul grisáceo y cola bifurcada. La reina de la espuma.",
   when:"Al amanecer y al anochecer, con mar movida y marea subiendo."},
  {id:"sargo",name:"Sargo",sea:"cantabrico",rarity:"comun",cost:70,size:.95,swim:"hover",oviparous:true,
   shape:[1.55,1.05],colors:["#8d9aa3","#eef2f2","#5d6d78"],pattern:"bandas",
   desc:"Cuerpo alto y ovalado, bandas verticales y mancha negra junto a la cola.",
   when:"Entre rocas con mejillón, a media marea."},
  {id:"maragota",name:"Maragota",sea:"cantabrico",rarity:"raro",cost:150,size:1.05,swim:"bottom",oviparous:true,
   shape:[1.9,.8],colors:["#5f6e3a","#b9b47e","#47542a"],pattern:"manchas",
   desc:"Robusta y moteada de verde y marrón, labios gruesos de andar entre algas.",
   when:"En fondos de kelp, casi sin moverse, esperando al cangrejo."},
  {id:"cabracho",name:"Cabracho",sea:"cantabrico",rarity:"epico",cost:320,size:.9,swim:"bottom",oviparous:true,
   shape:[1.6,1.0],colors:["#a84a3a","#d98a6a","#7e3226"],pattern:"manchas",spiny:true,
   desc:"Cabezón, rojizo y lleno de espinas. Se posa en la piedra y desaparece.",
   when:"Quieto en la roca; solo se delata al abrir la boca."},
  // Mediterráneo
  {id:"dorada",name:"Dorada",sea:"mediterraneo",rarity:"raro",cost:170,size:1.1,swim:"patrol",oviparous:true,
   shape:[1.9,.85],colors:["#93a3a8","#f0ead8","#6d7d84"],pattern:"linea",goldBrow:true,
   desc:"Mancha dorada entre los ojos y franja oscura en la mejilla. Elegante y desconfiada.",
   when:"Sobre posidonia y arena, buscando almejas."},
  {id:"salmonete",name:"Salmonete",sea:"mediterraneo",rarity:"comun",cost:80,size:.85,swim:"bottom",oviparous:true,
   shape:[2.1,.62],colors:["#c96a5a","#f2c9a8","#a84a3a"],pattern:"rayas",barbels:true,
   desc:"Rosado, con dos barbillones bajo la barbilla para oler el fondo.",
   when:"Removiendo arena en busca de gusanos."},
  {id:"mero",name:"Mero",sea:"mediterraneo",rarity:"epico",cost:380,size:1.35,swim:"slow",oviparous:true,
   shape:[1.8,.95],colors:["#6e5a44","#c9b18a","#4f3f2e"],pattern:"manchas",
   desc:"Grande, tranquilo y dueño de su cueva. Mira como un patrón de puerto.",
   when:"En su agujero de roca, saliendo solo a cazar."},
  {id:"caballito",name:"Caballito de mar",sea:"mediterraneo",rarity:"epico",cost:340,size:.62,swim:"hover",oviparous:false,
   special:"seahorse",colors:["#d9a84e","#f2d492","#b97e1e"],
   desc:"Erguido, con coroneta y cola que se enrosca en la posidonia. El macho guarda los huevos.",
   when:"Agarrado a una hoja, meciéndose con la corriente."},
  // Atlántico y Galicia
  {id:"besugo",name:"Besugo",sea:"atlantico",rarity:"raro",cost:160,size:1.0,swim:"hover",oviparous:true,
   shape:[1.6,1.05],colors:["#c98a7a","#f6e3d3","#a86a5a"],pattern:"mancha-ojo",
   desc:"Rosado, ojo grande y mancha oscura tras la branquia. De fondo y de respeto.",
   when:"En piedra profunda, en bancos pequeños."},
  {id:"pulpo",name:"Pulpo",sea:"atlantico",rarity:"epico",cost:360,size:1.0,swim:"bottom",oviparous:true,
   special:"octopus",colors:["#9a5a4a","#c98a6a","#7e4434"],
   desc:"Ocho brazos con ventosas y una inteligencia que asusta. Cambia de color a voluntad.",
   when:"Reptando entre granito al caer la tarde."},
  {id:"rodaballo",name:"Rodaballo",sea:"atlantico",rarity:"raro",cost:210,size:1.05,swim:"bottom",oviparous:true,
   shape:[1.5,1.15],colors:["#8a7a5c","#d9cba8","#6d5f44"],pattern:"manchas",flat:true,
   desc:"Plano como una suela y moteado como la arena. Los dos ojos en el mismo lado.",
   when:"Enterrado en arena junto a la roca."},
  {id:"sardina",name:"Sardina",sea:"atlantico",rarity:"comun",cost:45,size:.72,swim:"school",oviparous:true,
   shape:[2.4,.55],colors:["#4a7d94","#eef4f2","#33586a"],pattern:"linea",
   desc:"Pequeña, plateada y siempre en banco. Brilla como una moneda al girar.",
   when:"En superficie, siguiendo el plancton."},
  // Ríos y lagos
  {id:"trucha",name:"Trucha",sea:"rios",rarity:"raro",cost:150,size:1.0,swim:"patrol",oviparous:true,
   shape:[2.3,.68],colors:["#7a8a5a","#e8dfc4","#5a6a42"],pattern:"puntos",
   desc:"Moteada de negro y rojo, rápida como el agua que habita.",
   when:"Tras la piedra, esperando que la corriente traiga la comida."},
  {id:"koi",name:"Carpa koi",sea:"rios",rarity:"epico",cost:300,size:1.15,swim:"slow",oviparous:true,
   shape:[2.1,.78],colors:["#f2ede2","#ffffff","#e8a04c"],pattern:"koi",barbels:true,
   desc:"Blanca con manchas naranjas, tranquila y longeva. Trae suerte, dicen.",
   when:"En aguas quietas, subiendo a la superficie a saludar."},
  {id:"lucio",name:"Lucio",sea:"rios",rarity:"epico",cost:330,size:1.3,swim:"slow",oviparous:true,
   shape:[2.9,.55],colors:["#5a6e44","#c9cfa8","#42522e"],pattern:"manchas",longSnout:true,
   desc:"Hocico de pato lleno de dientes y paciencia de emboscada.",
   when:"Inmóvil entre cañas hasta que pasa el despistado."},
  {id:"barbo",name:"Barbo",sea:"rios",rarity:"comun",cost:65,size:1.0,swim:"bottom",oviparous:true,
   shape:[2.2,.68],colors:["#9a8a5c","#e8dfc4","#7a6a42"],pattern:"none",barbels:true,
   desc:"Dorado verdoso, con barbillones y morro para hozar en la grava.",
   when:"En el fondo del río, contra corriente."},
  // Canarias
  {id:"vieja",name:"Vieja",sea:"canarias",rarity:"raro",cost:180,size:1.05,swim:"hover",oviparous:true,
   shape:[1.8,.9],colors:["#b85a4a","#e8b48a","#8a3f30"],pattern:"manchas",beak:true,
   desc:"Pico de loro para raspar algas de la roca volcánica. Color de atardecer.",
   when:"Pastoreando algas sobre el basalto."},
  {id:"pejeverde",name:"Pejeverde",sea:"canarias",rarity:"comun",cost:75,size:.8,swim:"school",oviparous:true,
   shape:[2.2,.6],colors:["#2e8a6e","#bfe8c9","#1f6a52"],pattern:"rayas",
   desc:"Verde con franjas y una mancha oscura en el costado. Nervioso y curioso.",
   when:"En grupos junto a la roca, siempre en movimiento."},
  {id:"bocinegro",name:"Bocinegro",sea:"canarias",rarity:"raro",cost:190,size:1.1,swim:"patrol",oviparous:true,
   shape:[1.9,.85],colors:["#c97a6a","#f2ddc9","#9a584a"],pattern:"linea",
   desc:"Rosado, de hocico oscuro y porte de pargo serio.",
   when:"En fondos de roca y arena, a media agua."},
  {id:"morena",name:"Morena",sea:"canarias",rarity:"epico",cost:350,size:1.25,swim:"bottom",oviparous:true,
   shape:[3.4,.42],colors:["#6e5a3a","#b49a62","#4f3f26"],pattern:"manchas",eel:true,
   desc:"Serpiente de roca, moteada y de boca siempre entreabierta. No tocar.",
   when:"Asomando la cabeza de su grieta volcánica."},
  // Arrecife tropical
  {id:"payaso",name:"Pez payaso",sea:"arrecife",rarity:"comun",cost:90,size:.72,swim:"hover",oviparous:true,
   shape:[1.7,.85],colors:["#f2782e","#ffb35c","#d95d1a"],pattern:"bandas-blancas",
   desc:"Naranja con bandas blancas bordeadas de negro. No se aleja de su anémona.",
   when:"Entre los tentáculos, como en casa."},
  {id:"angel",name:"Pez ángel",sea:"arrecife",rarity:"raro",cost:220,size:.95,swim:"hover",oviparous:true,
   shape:[1.15,1.3],colors:["#f2c94c","#fbe8a8","#2a4a8c"],pattern:"bandas",
   desc:"Plano y triangular, amarillo con franjas azules. Vela entre corales.",
   when:"Picoteando esponjas en la pared del arrecife."},
  {id:"cirujano",name:"Pez cirujano",sea:"arrecife",rarity:"raro",cost:230,size:.95,swim:"patrol",oviparous:true,
   shape:[1.8,.85],colors:["#2a5fc9","#7ab8f2","#f2c94c"],pattern:"linea",
   desc:"Azul eléctrico con cola amarilla y una cuchilla escondida junto a la cola.",
   when:"Pastando algas en la cresta del arrecife."},
  {id:"loro",name:"Pez loro",sea:"arrecife",rarity:"epico",cost:340,size:1.1,swim:"hover",oviparous:true,
   shape:[1.9,.85],colors:["#2eb8a8","#a8ecd9","#1f8a7e"],pattern:"manchas",beak:true,
   desc:"Pico duro para morder coral y colores de guacamayo. Fabrica arena blanca.",
   when:"Mordisqueando coral todo el día."},
  // Caribe
  {id:"barracuda",name:"Barracuda",sea:"caribe",rarity:"epico",cost:370,size:1.35,swim:"slow",oviparous:true,
   shape:[3.1,.5],colors:["#7d94a3","#e8eef0","#546a78"],pattern:"bandas",longSnout:true,
   desc:"Flecha plateada de mandíbula larga y dientes de respeto.",
   when:"Suspendida en el azul, mirando sin pestañear."},
  {id:"globo",name:"Pez globo",sea:"caribe",rarity:"raro",cost:200,size:.85,swim:"hover",oviparous:true,
   shape:[1.5,1.0],colors:["#c9b45c","#f2e8c4","#9a8a3a"],pattern:"puntos",round:true,
   desc:"Redondo, moteado y capaz de hincharse como un balón con pinchos.",
   when:"Sobre la arena blanca, aleteando despacio."},
  {id:"raya",name:"Raya",sea:"caribe",rarity:"epico",cost:360,size:1.3,swim:"bottom",oviparous:false,
   special:"ray",colors:["#7a8a94","#d9e2e6","#54646e"],
   desc:"Alas que vuelan bajo el agua y cola larga de látigo. Elegancia pura.",
   when:"Planeando sobre la arena al amanecer."},
  {id:"mariposa",name:"Pez mariposa",sea:"caribe",rarity:"comun",cost:85,size:.8,swim:"hover",oviparous:true,
   shape:[1.25,1.2],colors:["#f2e3a8","#fff6d8","#3a3a3a"],pattern:"bandas",
   desc:"Amarillo pálido con banda negra en el ojo, como un antifaz.",
   when:"En pareja, recorriendo el coral blando."},
  // Pacífico
  {id:"bonito",name:"Bonito",sea:"pacifico",rarity:"raro",cost:240,size:1.2,swim:"patrol",oviparous:true,
   shape:[2.6,.62],colors:["#2a5a8c","#dfe9ee","#1a3f66"],pattern:"rayas",
   desc:"Fusiforme, azul metálico y rayas en el lomo. No sabe nadar despacio.",
   when:"En bancos rápidos tras la carnada."},
  {id:"luna",name:"Pez luna",sea:"pacifico",rarity:"legendario",cost:600,size:1.4,swim:"slow",oviparous:true,
   shape:[1.05,1.25],colors:["#9ab0ba","#e2eaee","#71868f"],pattern:"manchas",round:true,
   desc:"Una cabeza gigante con aletas, tomando el sol de lado. El pez óseo más pesado.",
   when:"En superficie, dejándose limpiar por pececillos."},
  {id:"salmon",name:"Salmón",sea:"pacifico",rarity:"raro",cost:220,size:1.15,swim:"patrol",oviparous:true,
   shape:[2.5,.65],colors:["#6d8291","#f2d9c9","#4a5f6e"],pattern:"puntos",
   desc:"Plateado con pintas y una memoria prodigiosa para volver a su río.",
   when:"De paso en agua abierta, rumbo a casa."},
  {id:"vela",name:"Pez vela",sea:"pacifico",rarity:"legendario",cost:650,size:1.45,swim:"patrol",oviparous:true,
   shape:[2.7,.6],colors:["#2a4a9c","#c9d9ee","#5a7dd9"],pattern:"bandas",sail:true,longSnout:true,
   desc:"Vela dorsal azul y pico de espada. El pez más rápido del océano.",
   when:"Cazando en superficie con la vela desplegada."},
];
const speciesById = id => SPECIES.find(s => s.id === id);
const seaById = id => SEAS.find(s => s.id === id);

/* ---------------- Decoraciones por mar (5 por acuario) ---------------- */
const DECOR_TEMPLATES = [
  {kind:"cueva", label:"Cueva de refugio"},
  {kind:"planta", label:"Bosque de algas"},
  {kind:"coral", label:"Coral y anémonas"},
  {kind:"tesoro", label:"Tesoro del fondo"},
  {kind:"arco", label:"Arco grande"},
];
const DECOR_NAMES = {
  cantabrico:["Cueva de la lubina","Bosque de kelp","Mejillonera viva","Ancla perdida","Arco de pizarra"],
  mediterraneo:["Gruta clara","Pradera de posidonia","Anémonas doradas","Ánfora romana","Arco de caliza"],
  atlantico:["Cueva de granito","Algas de la ría","Percebes y mejillones","Cofre de la ría","Arco de las Cíes"],
  rios:["Tronco hueco","Raíces del sauce","Plantas de ribera","Piedras del molino","Arco de troncos"],
  canarias:["Tubo volcánico","Algas del charco","Erizos y lapas","Ancla del pecio","Arco de basalto"],
  arrecife:["Cueva del arrecife","Anémona gigante","Jardín de coral","Cofre del pirata","Arco de coral"],
  caribe:["Gruta turquesa","Hierba marina","Corales blandos","Timón hundido","Arco de arena blanca"],
  pacifico:["Cueva del monte submarino","Kelp gigante","Estrellas del fondo","Boya de profundidad","Arco volcánico"],
};
function decorFor(seaId){
  return DECOR_TEMPLATES.map((t,i)=>({
    id: seaId+"-decor-"+i, kind:t.kind, name:DECOR_NAMES[seaId][i],
    cost:[0,120,220,0,0][i],
    req:["De serie","120 monedas","220 monedas","Al subir de nivel","Gana el reto de burbujas"][i],
    slot:i,
  }));
}

/* ---------------- Estado y guardado ---------------- */
const SAVE_KEY = "acuareando-save-v1";
const defaultState = () => ({
  coins:300, gems:12, xp:0, level:1,
  sea:"cantabrico",
  unlocked:["sargo","lubina","dorada","payaso"],
  golden:[], homeNames:{}, plates:{},
  tanks:Object.fromEntries(SEAS.map(s=>[s.id,{happy:72,clean:78,decor:[s.id+"-decor-0"]}])),
  eggs:[], fry:[],
  stats:{fed:0,cleaned:0,games:0,bubblesBest:0,memoryBest:0,feedBest:0,hatched:0,adsWatched:0,interstitials:0},
  lastInterstitial:0, gamesSinceInterstitial:0, adsRemoved:false, bannerClosedUntil:0,
  daily:{date:"",challengeDone:false},
  notices:{eggs:true,hungry:true,dirty:true,challenge:true,rare:true,streak:true,mareando:true,quietFrom:"23:00",quietTo:"08:00",cap:4,permission:false},
});
let S = loadState();
function loadState(){
  try{
    const raw = localStorage.getItem(SAVE_KEY);
    if(!raw) return defaultState();
    const base = defaultState(), saved = JSON.parse(raw);
    const merged = {...base, ...saved,
      tanks:{...base.tanks, ...(saved.tanks||{})},
      stats:{...base.stats, ...(saved.stats||{})},
      notices:{...base.notices, ...(saved.notices||{})},
      daily:{...base.daily, ...(saved.daily||{})}};
    return merged;
  }catch(e){ return defaultState(); }
}
function save(){ try{ localStorage.setItem(SAVE_KEY, JSON.stringify(S)); }catch(e){} }
const $ = sel => document.querySelector(sel);
const $$ = sel => [...document.querySelectorAll(sel)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const rand=(a,b)=>a+Math.random()*(b-a);
const todayStr=()=>new Date().toISOString().slice(0,10);
function xpForLevel(l){ return 100 + (l-1)*80; }
function addXp(n){
  S.xp += n;
  while(S.xp >= xpForLevel(S.level)){
    S.xp -= xpForLevel(S.level); S.level++;
    S.coins += 80; S.gems += 2;
    toast("¡Nivel "+S.level+"! +80 monedas y +2 gemas");
    // Decoración de nivel en el acuario actual
    const t = S.tanks[S.sea], d = decorFor(S.sea)[3];
    if(!t.decor.includes(d.id)){ t.decor.push(d.id); toast("Nueva decoración: "+d.name); }
  }
  save(); renderHud();
}
let toastTimer=null;
function toast(msg){
  const el=$("#toast"); el.textContent=msg; el.classList.add("show");
  clearTimeout(toastTimer); toastTimer=setTimeout(()=>el.classList.remove("show"),3200);
}

/* ============================================================
   Dibujo de especies: SVG parametrizado (colección, memoria)
   y canvas (acuario). Cada especie tiene silueta, bandas,
   manchas y colores propios para reconocerla sin leer el nombre.
   ============================================================ */
const FISH_SPRITES = {};
SPECIES.forEach(sp=>{ const img=new Image(); img.src="assets/fish/"+sp.id+".webp"; FISH_SPRITES[sp.id]=img; });
function fishSVG(sp, silhouette){
  return `<img class="fish-sprite" src="assets/fish/${sp.id}.webp" alt="${sp.name}" draggable="false">`;
  const [back, belly, fin] = sp.colors;
  if(sp.special==="octopus") return `<svg viewBox="0 0 120 90"><path d="M35 48c0-24 12-38 25-38s25 14 25 38c0 6-4 8-8 6-3 8-10 8-12 0-2 8-10 8-12 0-2 8-9 8-12 0-4 2-6 0-6-6Z" fill="${back}"/><path d="M38 56c-6 12-14 14-20 10M50 62c-2 12-9 17-16 15M72 62c2 12 9 17 16 15M84 56c6 12 14 14 20 10" stroke="${back}" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="52" cy="38" r="4" fill="#1c1c1c"/><circle cx="70" cy="38" r="4" fill="#1c1c1c"/><circle cx="45" cy="24" r="4" fill="${belly}" opacity=".6"/><circle cx="74" cy="20" r="3" fill="${belly}" opacity=".6"/></svg>`;
  if(sp.special==="seahorse") return `<svg viewBox="0 0 90 110"><path d="M52 8l4 8 8-4-3 9c10 4 14 14 11 24-2 8-8 12-8 20 0 7 6 9 6 16 0 9-9 14-17 11-7-3-8-11-3-15 4-3 10-1 10 4" fill="none" stroke="${back}" stroke-width="11" stroke-linecap="round"/><path d="M60 22l18 4-16 7Z" fill="${back}"/><path d="M38 48c-12-2-18-12-16-22 10 2 16 10 16 22Z" fill="${fin}" opacity=".85"/><circle cx="62" cy="24" r="3.4" fill="#1c1c1c"/><path d="M46 40h16M44 54h15M46 68h13" stroke="${fin}" stroke-width="3" stroke-linecap="round"/></svg>`;
  if(sp.special==="ray") return `<svg viewBox="0 0 130 90"><path d="M65 18C88 8 116 20 124 42 104 34 88 40 76 52l-4 12h-14l-4-12C42 40 26 34 6 42 14 20 42 8 65 18Z" fill="${back}"/><path d="M65 62c2 10 8 16 18 20" stroke="${back}" stroke-width="3.4" fill="none" stroke-linecap="round"/><circle cx="56" cy="34" r="3" fill="#1c1c1c"/><circle cx="74" cy="34" r="3" fill="#1c1c1c"/><circle cx="44" cy="30" r="3.4" fill="${belly}" opacity=".55"/><circle cx="88" cy="28" r="2.8" fill="${belly}" opacity=".55"/></svg>`;

  const [len, hgt] = sp.shape || [2,.8];
  const L = 34*len, H = 30*hgt, cx=62, cy=45;
  const noseX = cx+L/2, tailX = cx-L/2;
  const snout = sp.longSnout ? 14 : 0;
  const body = `M${tailX} ${cy} C ${tailX+L*.28} ${cy-H*.62}, ${cx+L*.18} ${cy-H*.58}, ${noseX+snout} ${cy-H*.06}
    C ${cx+L*.2} ${cy+H*.52}, ${tailX+L*.3} ${cy+H*.6}, ${tailX} ${cy} Z`;
  const tail = sp.eel
    ? `<path d="M${tailX+4} ${cy} q-16 3 -26 0 q10-4 26-2Z" fill="${fin}"/>`
    : `<path d="M${tailX+3} ${cy} L${tailX-17} ${cy-H*.52} Q${tailX-9} ${cy} ${tailX-17} ${cy+H*.52} Z" fill="${fin}"/>`;
  const dorsal = sp.sail
    ? `<path d="M${cx-L*.3} ${cy-H*.42} Q${cx} ${cy-H*1.55} ${cx+L*.34} ${cy-H*.4} Q${cx} ${cy-H*.62} ${cx-L*.3} ${cy-H*.42}Z" fill="${fin}" opacity=".9"/>`
    : sp.spiny
    ? `<path d="M${cx-L*.28} ${cy-H*.45} l5-13 5 10 5-14 5 11 5-12 6 12 Q${cx} ${cy-H*.66} ${cx-L*.28} ${cy-H*.45}Z" fill="${fin}"/>`
    : `<path d="M${cx-L*.3} ${cy-H*.44} Q${cx-L*.02} ${cy-H*.98} ${cx+L*.3} ${cy-H*.42} Q${cx} ${cy-H*.6} ${cx-L*.3} ${cy-H*.44}Z" fill="${fin}" opacity=".92"/>`;
  let pattern = "";
  const clipId = "c"+sp.id+Math.random().toString(36).slice(2,7);
  if(sp.pattern==="bandas"||sp.pattern==="bandas-blancas"){
    const col = sp.pattern==="bandas-blancas" ? "#ffffff" : "rgba(20,34,44,.55)";
    const edge = sp.pattern==="bandas-blancas" ? `stroke="#222" stroke-width="2"` : "";
    pattern = [-0.26,0.02,0.3].map(t=>{
      const x=cx+L*t, w=L*.13;
      return `<path d="M${x-w/2} ${cy-H*.62} Q${x+w*.4} ${cy} ${x-w/2} ${cy+H*.62} L${x+w/2} ${cy+H*.62} Q${x+w*.9} ${cy} ${x+w/2} ${cy-H*.62}Z" fill="${col}" ${edge}/>`;
    }).join("");
    if(sp.id==="sargo") pattern += `<circle cx="${tailX+6}" cy="${cy}" r="6.5" fill="#16222b"/>`;
  } else if(sp.pattern==="manchas"||sp.pattern==="puntos"){
    const n = sp.pattern==="puntos"?16:10, r = sp.pattern==="puntos"?2.1:4.6;
    let seed = sp.id.length*7+3;
    const rnd=()=>{seed=(seed*37+11)%97;return seed/97;};
    for(let i=0;i<n;i++){
      const x=tailX+L*(0.12+rnd()*0.76), y=cy+(rnd()-0.5)*H*0.95;
      pattern += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r*(0.6+rnd()*0.8)).toFixed(1)}" fill="${sp.id==="trucha"&&i%3===0?"#c94a3a":"rgba(24,36,32,.5)"}"/>`;
    }
  } else if(sp.pattern==="rayas"){
    pattern = [-0.3,-0.1,0.1,0.3].map(t=>{
      const y=cy+H*t;
      return `<path d="M${tailX+4} ${y} Q${cx} ${y-H*.16} ${noseX-4} ${y-H*.05}" stroke="rgba(20,34,44,.4)" stroke-width="3.4" fill="none"/>`;
    }).join("");
  } else if(sp.pattern==="linea"){
    pattern = `<path d="M${tailX+3} ${cy-H*.08} Q${cx} ${cy-H*.2} ${noseX-3} ${cy-H*.1}" stroke="rgba(20,34,44,.45)" stroke-width="2.6" fill="none"/>`;
  } else if(sp.pattern==="koi"){
    pattern = `<ellipse cx="${cx-L*.16}" cy="${cy-H*.18}" rx="${L*.17}" ry="${H*.3}" fill="#e86a2e"/>
               <ellipse cx="${cx+L*.2}" cy="${cy+H*.14}" rx="${L*.13}" ry="${H*.26}" fill="#e86a2e"/>
               <circle cx="${tailX+L*.16}" cy="${cy+H*.2}" r="${H*.16}" fill="#333"/>`;
  } else if(sp.pattern==="mancha-ojo"){
    pattern = `<circle cx="${cx+L*.3}" cy="${cy-H*.22}" r="5.5" fill="rgba(24,36,32,.65)"/>`;
  }
  const extras = [
    sp.goldBrow?`<path d="M${cx+L*.2} ${cy-H*.4} Q${cx+L*.36} ${cy-H*.52} ${noseX-2} ${cy-H*.3}" stroke="#e8b81c" stroke-width="5" fill="none" stroke-linecap="round"/>`:"",
    sp.barbels?`<path d="M${noseX-3} ${cy+H*.24} q7 7 3 13M${noseX-9} ${cy+H*.3} q4 8-1 12" stroke="${fin}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`:"",
    sp.beak?`<path d="M${noseX-2} ${cy-H*.14} l11 6-11 7Z" fill="#e8dcc4" stroke="${fin}" stroke-width="1.6"/>`:"",
  ].join("");
  return `<svg viewBox="0 0 130 90">
    <defs><clipPath id="${clipId}"><path d="${body}"/></clipPath>
    <linearGradient id="${clipId}g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${back}"/><stop offset=".55" stop-color="${back}"/>
      <stop offset="1" stop-color="${belly}"/></linearGradient></defs>
    ${tail}${dorsal}
    <path d="${body}" fill="url(#${clipId}g)"/>
    <g clip-path="url(#${clipId})">${pattern}
      <path d="M${cx-L*.05} ${cy+H*.1} q10 4 12 14 q-12 2-18-6Z" fill="${fin}" opacity=".85"/>
    </g>${extras}
    <circle cx="${noseX-9}" cy="${cy-H*.16}" r="3.6" fill="#141c22"/>
    <circle cx="${noseX-10.2}" cy="${cy-H*.2}" r="1.2" fill="#fff"/>
    <path d="M${noseX+snout-2} ${cy+H*.08} q-5 3-10 1" stroke="rgba(20,34,44,.6)" stroke-width="2" fill="none" stroke-linecap="round"/>
  </svg>`;
}

/* ---------------- Acuario en canvas ---------------- */
const tankCanvas = $("#tank"), tctx = tankCanvas.getContext("2d");
let tankW=0, tankH=0, fishActors=[], foodFlakes=[], bubblesFx=[], fryActors=[];
let lastFrame=performance.now(), tankVisible=true;

function resizeTank(){
  const r = tankCanvas.parentElement.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio||1, 2);
  tankW = r.width; tankH = r.height;
  tankCanvas.width = tankW*dpr; tankCanvas.height = tankH*dpr;
  tctx.setTransform(dpr,0,0,dpr,0,0);
}
window.addEventListener("resize", resizeTank);

function currentSeaSpecies(){ return SPECIES.filter(s=>s.sea===S.sea && S.unlocked.includes(s.id)); }
function seaUnlocked(sea){ return S.level >= sea.unlockLevel; }

function buildActors(){
  fishActors = currentSeaSpecies().map((sp,i)=>{
    const depth = [0.55,0.8,1,0.68,0.9][i%5]; // capas de profundidad
    return {
      sp, depth,
      x: rand(0.18,0.82), y: sp.swim==="bottom"?rand(0.68,0.84):rand(0.24,0.62),
      vx: rand(-1,1)||0.6, vy:0, phase: rand(0,Math.PI*2),
      target:null, pauseUntil:0, scared:0,
      homeX: rand(0.2,0.8),
    };
  });
  fryActors = S.fry.filter(f=>f.sea===S.sea).map(f=>({
    sp:speciesById(f.species), depth:.9, x:rand(.3,.7), y:rand(.4,.6),
    vx:rand(-1,1)||.5, vy:0, phase:rand(0,6), fry:true, born:f.born,
  }));
}

function drawHabitat(ctx, sea, t){
  const g = ctx.createLinearGradient(0,0,0,tankH);
  g.addColorStop(0,sea.water[0]); g.addColorStop(.55,sea.water[1]); g.addColorStop(1,sea.water[2]);
  ctx.fillStyle=g; ctx.fillRect(0,0,tankW,tankH);
  // luz desde la superficie
  ctx.save(); ctx.globalAlpha=.16; ctx.fillStyle="#fffbe8";
  for(let i=0;i<4;i++){
    const x = tankW*(0.14+i*0.24)+Math.sin(t/2600+i)*14;
    ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x+34,0); ctx.lineTo(x+86,tankH*.92); ctx.lineTo(x+6,tankH*.92); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  // superficie
  ctx.strokeStyle="rgba(255,255,255,.55)"; ctx.lineWidth=2; ctx.beginPath();
  for(let x=0;x<=tankW;x+=8){ const y=7+Math.sin(x/34+t/700)*2.4; x===0?ctx.moveTo(x,y):ctx.lineTo(x,y); }
  ctx.stroke();
  // fondo lejano según hábitat
  ctx.fillStyle="rgba(6,44,58,.35)";
  ctx.beginPath(); ctx.moveTo(0,tankH*.78);
  for(let x=0;x<=tankW;x+=26) ctx.lineTo(x, tankH*.78 - Math.abs(Math.sin(x/71+sea.id.length))*tankH*.13);
  ctx.lineTo(tankW,tankH); ctx.lineTo(0,tankH); ctx.closePath(); ctx.fill();
  // arena / suelo
  ctx.fillStyle=sea.sand; ctx.beginPath(); ctx.moveTo(0,tankH*.9);
  for(let x=0;x<=tankW;x+=22) ctx.lineTo(x, tankH*.9+Math.sin(x/47)*4);
  ctx.lineTo(tankW,tankH); ctx.lineTo(0,tankH); ctx.closePath(); ctx.fill();
  // cáusticas suaves
  ctx.save(); ctx.globalAlpha=.13; ctx.strokeStyle="#fffbe8"; ctx.lineWidth=2;
  for(let i=0;i<7;i++){
    const y=tankH*.92+i*5, off=Math.sin(t/900+i*1.7)*16;
    ctx.beginPath(); ctx.ellipse(tankW/2+off,y,tankW*.34,4.5,0,0,Math.PI*2); ctx.stroke();
  }
  ctx.restore();

  const sway = Math.sin(t/1100)*4;
  const rock=(x,y,w,h,col)=>{ctx.fillStyle=col;ctx.beginPath();
    ctx.moveTo(x-w/2,y);ctx.quadraticCurveTo(x-w/2,y-h,x,y-h);
    ctx.quadraticCurveTo(x+w/2,y-h*.8,x+w/2,y);ctx.closePath();ctx.fill();};
  const plant=(x,h,col,w)=>{ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap="round";ctx.beginPath();
    ctx.moveTo(x,tankH*.94);
    ctx.quadraticCurveTo(x+sway,tankH*.94-h*.55,x+sway*1.7,tankH*.94-h);ctx.stroke();};
  const coral=(x,s,col)=>{ctx.strokeStyle=col;ctx.lineWidth=5*s;ctx.lineCap="round";
    [[0,0,0,-34],[-4,-16,-18,-36],[4,-20,18,-40],[0,-26,-8,-48]].forEach(b=>{
      ctx.beginPath();ctx.moveTo(x+b[0]*s,tankH*.94+b[1]*s);
      ctx.quadraticCurveTo(x+b[2]*s*.6,tankH*.94+(b[1]+b[3])/2*s,x+b[2]*s,tankH*.94+b[3]*s);ctx.stroke();});};

  if(sea.habitat==="kelp"){
    rock(tankW*.14,tankH*.95,tankW*.34,tankH*.2,"#3d4a4a"); rock(tankW*.88,tankH*.95,tankW*.3,tankH*.26,"#33403f");
    [.06,.12,.8,.92].forEach((p,i)=>plant(tankW*p,tankH*(.42+i*.05),"#2e7d52",7));
  }else if(sea.habitat==="posidonia"){
    rock(tankW*.85,tankH*.95,tankW*.36,tankH*.16,"#b8a888");
    for(let i=0;i<9;i++) plant(tankW*(0.05+i*0.11),tankH*rand(.2,.3),"#2e9e6e",4);
  }else if(sea.habitat==="granito"){
    rock(tankW*.16,tankH*.96,tankW*.42,tankH*.3,"#6d7278"); rock(tankW*.86,tankH*.96,tankW*.34,tankH*.22,"#5d6268");
    ctx.fillStyle="#2b2f36";
    for(let i=0;i<16;i++){const x=tankW*.06+((i*53)%(tankW*.3));ctx.beginPath();ctx.ellipse(x,tankH*.86+((i*29)%26),5,8,.5,0,7);ctx.fill();}
    [.68,.74].forEach(p=>plant(tankW*p,tankH*.3,"#2e7d52",6));
  }else if(sea.habitat==="rio"){
    ctx.strokeStyle="#5a4632";ctx.lineCap="round";
    ctx.lineWidth=13;ctx.beginPath();ctx.moveTo(-6,tankH*.96);ctx.quadraticCurveTo(tankW*.3,tankH*.78,tankW*.52,tankH*.9);ctx.stroke();
    ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(tankW*.2,tankH*.86);ctx.quadraticCurveTo(tankW*.3,tankH*.66,tankW*.24,tankH*.52);ctx.stroke();
    for(let i=0;i<7;i++) plant(tankW*(0.55+i*0.07),tankH*rand(.22,.38),"#3f9e63",4.5);
    rock(tankW*.88,tankH*.95,tankW*.26,tankH*.13,"#7d7a6d");
  }else if(sea.habitat==="basalto"){
    rock(tankW*.15,tankH*.96,tankW*.36,tankH*.34,"#2e2a26"); rock(tankW*.87,tankH*.96,tankW*.32,tankH*.24,"#3a352e");
    ctx.strokeStyle="#1f1c18";ctx.lineWidth=3;
    [.08,.15,.22,.82,.9].forEach(p=>{ctx.beginPath();ctx.moveTo(tankW*p,tankH*.95);ctx.lineTo(tankW*p+8,tankH*.72);ctx.stroke();});
    [.45,.55].forEach(p=>plant(tankW*p,tankH*.24,"#2e8a6e",5));
  }else if(sea.habitat==="coral"){
    coral(tankW*.12,1.15,"#ff8a7a"); coral(tankW*.88,1.3,"#f2789e"); coral(tankW*.68,.8,"#ffb35c");
    rock(tankW*.3,tankH*.95,tankW*.3,tankH*.14,"#8a7a6d");
    for(let i=0;i<6;i++) plant(tankW*(0.36+i*0.06),tankH*.18,"#37c98a",4);
  }else if(sea.habitat==="caribe"){
    coral(tankW*.14,.95,"#ff9e8a"); coral(tankW*.86,1.05,"#c98ae8");
    rock(tankW*.55,tankH*.95,tankW*.34,tankH*.12,"#c9b48a");
    for(let i=0;i<7;i++) plant(tankW*(0.3+i*0.07),tankH*rand(.16,.26),"#37c98a",4);
  }else{ // pacifico
    rock(tankW*.18,tankH*.96,tankW*.4,tankH*.24,"#3d4a52"); rock(tankW*.88,tankH*.96,tankW*.3,tankH*.32,"#33424a");
    [.06,.1,.94].forEach((p,i)=>plant(tankW*p,tankH*(.4+i*.06),"#2e6e52",8));
  }
  drawDecor(ctx, sea, t);
  // partículas
  ctx.fillStyle="rgba(255,255,255,.35)";
  for(let i=0;i<22;i++){
    const x=((i*97+t/60*(1+i%3))%tankW), y=((i*61+t/130*(1+i%4))%tankH);
    ctx.beginPath();ctx.arc(x,y,1.1+(i%3)*.5,0,7);ctx.fill();
  }
}

function drawDecor(ctx, sea, t){
  const owned = S.tanks[sea.id].decor;
  const slots=[[.24,.94],[.42,.95],[.62,.94],[.78,.95],[.5,.93]];
  decorFor(sea.id).forEach((d,i)=>{
    if(!owned.includes(d.id)) return;
    const [px,py]=slots[i], x=tankW*px, y=tankH*py, s=0.8+i*0.14;
    ctx.save(); ctx.translate(x,y); ctx.scale(s,s);
    ctx.fillStyle="rgba(0,0,0,.18)"; ctx.beginPath(); ctx.ellipse(0,2,34,6,0,0,7); ctx.fill();
    if(d.kind==="cueva"){
      ctx.fillStyle="#5d6a66"; ctx.beginPath();
      ctx.moveTo(-38,0);ctx.quadraticCurveTo(-36,-44,0,-48);ctx.quadraticCurveTo(36,-44,38,0);ctx.closePath();ctx.fill();
      ctx.fillStyle="#12262e"; ctx.beginPath(); ctx.ellipse(0,-8,17,15,0,Math.PI,0); ctx.lineTo(17,0);ctx.lineTo(-17,0);ctx.closePath();ctx.fill();
    }else if(d.kind==="planta"){
      ctx.strokeStyle="#2e9e63";ctx.lineCap="round";
      for(let k=-2;k<=2;k++){ctx.lineWidth=6-Math.abs(k);ctx.beginPath();ctx.moveTo(k*9,0);
        ctx.quadraticCurveTo(k*11+Math.sin(t/900+k)*5,-34,k*13+Math.sin(t/800+k)*8,-58+Math.abs(k)*7);ctx.stroke();}
    }else if(d.kind==="coral"){
      ctx.strokeStyle="#ff8a7a";ctx.lineWidth=6;ctx.lineCap="round";
      [[0,0,0,-38],[-5,-18,-22,-40],[5,-22,22,-44],[0,-28,-10,-54]].forEach(b=>{
        ctx.beginPath();ctx.moveTo(b[0],b[1]);ctx.quadraticCurveTo(b[2]*.6,(b[1]+b[3])/2,b[2],b[3]);ctx.stroke();});
      ctx.fillStyle="#f6a8c9";
      for(let k=0;k<7;k++){const a=k/7*Math.PI*2;ctx.beginPath();
        ctx.ellipse(26+Math.cos(a)*9,-8+Math.sin(a)*6,6,4,a,0,7);ctx.fill();}
    }else if(d.kind==="tesoro"){
      ctx.fillStyle="#7a4a26";ctx.fillRect(-26,-26,52,26);
      ctx.fillStyle="#96602f";ctx.beginPath();ctx.moveTo(-26,-26);ctx.quadraticCurveTo(0,-44,26,-26);ctx.closePath();ctx.fill();
      ctx.fillStyle="#f6c453";ctx.fillRect(-4,-34,8,20);
      ctx.beginPath();ctx.arc(0,-18,6,0,7);ctx.fill();
      ctx.fillStyle="#ffe9a8";[-18,-8,10,19].forEach(dx=>{ctx.beginPath();ctx.arc(dx,-30+Math.abs(dx)/3,4.4,0,7);ctx.fill();});
    }else{ // arco
      ctx.strokeStyle="#6d7a72";ctx.lineWidth=15;ctx.lineCap="round";
      ctx.beginPath();ctx.moveTo(-42,0);ctx.quadraticCurveTo(0,-78,42,0);ctx.stroke();
      ctx.strokeStyle="#37c98a";ctx.lineWidth=5;
      ctx.beginPath();ctx.moveTo(-30,-38);ctx.quadraticCurveTo(0,-66,32,-36);ctx.stroke();
    }
    ctx.restore();
  });
}

/* Dibujo de un pez en canvas con ondulación corporal */
function drawFish(ctx, a, t){
  const sp=a.sp, dir=a.vx>=0?1:-1;
  const base = Math.min(tankW,tankH)*0.16*(sp.size||1)*a.depth*(a.fry?0.42:1);
  const wag = Math.sin(t/130+a.phase*7)*(sp.swim==="patrol"?0.32:0.45);
  ctx.save();
  ctx.translate(a.x*tankW, a.y*tankH + Math.sin(t/900+a.phase)*3);
  ctx.rotate(clamp(a.vy*0.5,-0.35,0.35)*dir + Math.sin(t/700+a.phase)*0.03);
  ctx.scale(dir,1);
  if(a.depth<0.75){ ctx.globalAlpha=.82; }
  const sprite=FISH_SPRITES[sp.id];
  if(sprite && sprite.complete && sprite.naturalWidth){
    const unit=Math.min(tankW,tankH);
    let W=unit*0.30*(sp.size||1)*a.depth*(a.fry?0.45:1);
    let H=W*sprite.naturalHeight/sprite.naturalWidth;
    const maxH=unit*0.38*a.depth*(a.fry?0.6:1);
    if(H>maxH){ W*=maxH/H; H=maxH; }
    // sombra suave bajo el pez
    ctx.save(); ctx.globalAlpha*=.22; ctx.fillStyle="#04222e";
    ctx.beginPath(); ctx.ellipse(0,H*.62,W*.36,H*.09,0,0,7); ctx.fill(); ctx.restore();
    // ondulación: franjas verticales, la cola se mueve más que la cabeza
    const strips=26, sw=sprite.naturalWidth/strips, dw=W/strips;
    const amp=H*(sp.swim==="patrol"?0.035:0.05);
    for(let i=0;i<strips;i++){
      const u=i/(strips-1); // 0 cola, 1 cabeza
      const off=Math.sin(t/150+a.phase*7-(1-u)*2.4)*amp*(1-u)*(1-u);
      ctx.drawImage(sprite, i*sw,0,sw+1,sprite.naturalHeight,
        -W/2+i*dw, -H/2+off, dw+1, H);
    }
    ctx.restore(); return;
  }
  const [back,belly,fin]=sp.colors;

  if(sp.special==="octopus"){
    ctx.fillStyle=back;
    ctx.beginPath();ctx.ellipse(0,-base*.28,base*.42,base*.5,0,0,7);ctx.fill();
    ctx.strokeStyle=back;ctx.lineWidth=base*.16;ctx.lineCap="round";
    for(let i=0;i<5;i++){
      const ox=-base*.34+i*base*.17, wob=Math.sin(t/420+i*1.4+a.phase)*base*.12;
      ctx.beginPath();ctx.moveTo(ox,base*.08);
      ctx.quadraticCurveTo(ox+wob,base*.42,ox+wob*1.6+ (i-2)*base*.08,base*.6);ctx.stroke();
    }
    ctx.fillStyle="#141c22";
    ctx.beginPath();ctx.arc(base*.14,-base*.34,base*.055,0,7);ctx.fill();
    ctx.fillStyle=belly;ctx.globalAlpha*=.55;
    ctx.beginPath();ctx.arc(-base*.16,-base*.55,base*.09,0,7);ctx.fill();
    ctx.restore(); return;
  }
  if(sp.special==="seahorse"){
    ctx.strokeStyle=back;ctx.lineWidth=base*.3;ctx.lineCap="round";
    ctx.beginPath();
    ctx.moveTo(0,-base*.75);
    ctx.quadraticCurveTo(base*.34,-base*.5,base*.18,-base*.1);
    ctx.quadraticCurveTo(base*.02,base*.28,base*.3,base*.5);
    ctx.quadraticCurveTo(base*.52,base*.68,base*.34,base*.82);
    ctx.stroke();
    ctx.fillStyle=back;
    ctx.beginPath();ctx.moveTo(base*.05,-base*.82);ctx.lineTo(base*.52,-base*.68);ctx.lineTo(base*.1,-base*.55);ctx.closePath();ctx.fill();
    ctx.fillStyle=fin;ctx.globalAlpha*=.85;
    const flap=Math.sin(t/90+a.phase)*.3;
    ctx.beginPath();ctx.ellipse(-base*.24,-base*.18,base*.2,base*.3,flap,0,7);ctx.fill();
    ctx.globalAlpha=1;ctx.fillStyle="#141c22";
    ctx.beginPath();ctx.arc(base*.16,-base*.7,base*.05,0,7);ctx.fill();
    ctx.restore(); return;
  }
  if(sp.special==="ray"){
    const flap=Math.sin(t/520+a.phase)*base*.22;
    ctx.fillStyle=back;
    ctx.beginPath();
    ctx.moveTo(base*.55,0);
    ctx.quadraticCurveTo(base*.1,-base*.5-flap,-base*.75,-base*.18-flap);
    ctx.quadraticCurveTo(-base*.3,base*.12,-base*.1,base*.3);
    ctx.quadraticCurveTo(base*.25,base*.3,base*.55,0);
    ctx.fill();
    ctx.strokeStyle=back;ctx.lineWidth=base*.05;ctx.lineCap="round";
    ctx.beginPath();ctx.moveTo(-base*.35,base*.22);
    ctx.quadraticCurveTo(-base*.9,base*.4,-base*1.25,base*.55+flap*.4);ctx.stroke();
    ctx.fillStyle="#141c22";
    ctx.beginPath();ctx.arc(base*.34,-base*.08,base*.045,0,7);ctx.fill();
    ctx.restore(); return;
  }

  const [len,hgt]=sp.shape||[2,.8];
  const L=base*len*0.62, H=base*hgt*0.92;
  const bend = wag*H*0.34;
  // cola
  ctx.fillStyle=fin;
  ctx.beginPath();
  ctx.moveTo(-L*.42,bend*.4);
  ctx.lineTo(-L*.72,-H*.55+bend);
  ctx.quadraticCurveTo(-L*.58,bend,-L*.72,H*.55+bend);
  ctx.closePath();ctx.fill();
  // aleta dorsal / vela
  ctx.beginPath();
  if(sp.sail){
    ctx.moveTo(-L*.3,-H*.36);
    ctx.quadraticCurveTo(0,-H*1.6,L*.34,-H*.34);
    ctx.quadraticCurveTo(0,-H*.55,-L*.3,-H*.36);
  }else if(sp.spiny){
    ctx.moveTo(-L*.3,-H*.4);
    for(let i=0;i<5;i++) ctx.lineTo(-L*.3+L*.13*i+L*.06,-H*.78), ctx.lineTo(-L*.3+L*.13*(i+1),-H*.48);
    ctx.closePath();
  }else{
    ctx.moveTo(-L*.3,-H*.4);
    ctx.quadraticCurveTo(0,-H*.95,L*.3,-H*.38);
    ctx.quadraticCurveTo(0,-H*.55,-L*.3,-H*.4);
  }
  ctx.fill();
  // cuerpo con gradiente lomo→vientre
  const grad=ctx.createLinearGradient(0,-H/2,0,H/2);
  grad.addColorStop(0,back);grad.addColorStop(.55,back);grad.addColorStop(1,belly);
  const bodyPath=()=>{
    ctx.beginPath();
    ctx.moveTo(-L/2,bend*.35);
    ctx.bezierCurveTo(-L*.18,-H*.62,L*.2,-H*.56,L/2+(sp.longSnout?L*.16:0),-H*.05);
    ctx.bezierCurveTo(L*.2,H*.52,-L*.18,H*.6,-L/2,bend*.35);
    ctx.closePath();
  };
  bodyPath(); ctx.fillStyle=grad; ctx.fill();
  // patrón recortado al cuerpo
  ctx.save(); bodyPath(); ctx.clip();
  if(sp.pattern==="bandas"||sp.pattern==="bandas-blancas"){
    ctx.fillStyle=sp.pattern==="bandas-blancas"?"#ffffff":"rgba(20,34,44,.55)";
    [-0.26,0.02,0.3].forEach(tt=>{
      const x=L*tt,w=L*.13;
      ctx.beginPath();
      ctx.moveTo(x-w/2,-H*.65);ctx.quadraticCurveTo(x+w*.5,0,x-w/2,H*.65);
      ctx.lineTo(x+w/2,H*.65);ctx.quadraticCurveTo(x+w*1.1,0,x+w/2,-H*.65);
      ctx.closePath();ctx.fill();
      if(sp.pattern==="bandas-blancas"){ctx.strokeStyle="#222";ctx.lineWidth=1.6;ctx.stroke();}
    });
    if(sp.id==="sargo"){ctx.fillStyle="#16222b";ctx.beginPath();ctx.arc(-L*.42,0,H*.17,0,7);ctx.fill();}
  }else if(sp.pattern==="manchas"||sp.pattern==="puntos"){
    let seed=sp.id.length*7+3; const rnd=()=>{seed=(seed*37+11)%97;return seed/97;};
    const n=sp.pattern==="puntos"?16:10;
    for(let i=0;i<n;i++){
      ctx.fillStyle=(sp.id==="trucha"&&i%3===0)?"#c94a3a":"rgba(24,36,32,.5)";
      ctx.beginPath();
      ctx.arc(-L*.38+L*rnd()*.76,(rnd()-.5)*H*.9,(sp.pattern==="puntos"?1.7:3.8)*a.depth*(0.6+rnd()*.8),0,7);
      ctx.fill();
    }
  }else if(sp.pattern==="rayas"){
    ctx.strokeStyle="rgba(20,34,44,.4)";ctx.lineWidth=2.6;
    [-0.3,-0.1,0.1,0.3].forEach(tt=>{
      ctx.beginPath();ctx.moveTo(-L*.45,H*tt);
      ctx.quadraticCurveTo(0,H*tt-H*.14,L*.45,H*tt-H*.04);ctx.stroke();
    });
  }else if(sp.pattern==="linea"){
    ctx.strokeStyle="rgba(20,34,44,.45)";ctx.lineWidth=2;
    ctx.beginPath();ctx.moveTo(-L*.45,-H*.06);
    ctx.quadraticCurveTo(0,-H*.18,L*.45,-H*.08);ctx.stroke();
  }else if(sp.pattern==="koi"){
    ctx.fillStyle="#e86a2e";
    ctx.beginPath();ctx.ellipse(-L*.16,-H*.18,L*.17,H*.3,.4,0,7);ctx.fill();
    ctx.beginPath();ctx.ellipse(L*.2,H*.14,L*.13,H*.26,-.3,0,7);ctx.fill();
    ctx.fillStyle="#333";ctx.beginPath();ctx.arc(-L*.34,H*.2,H*.15,0,7);ctx.fill();
  }else if(sp.pattern==="mancha-ojo"){
    ctx.fillStyle="rgba(24,36,32,.65)";
    ctx.beginPath();ctx.arc(L*.3,-H*.22,H*.15,0,7);ctx.fill();
  }
  // aleta pectoral
  ctx.fillStyle=fin;ctx.globalAlpha*=.88;
  const pflap=Math.sin(t/150+a.phase*5)*.35;
  ctx.beginPath();ctx.ellipse(L*.02,H*.16,L*.13,H*.2,.7+pflap,0,7);ctx.fill();
  ctx.restore();
  if(sp.goldBrow){
    ctx.strokeStyle="#e8b81c";ctx.lineWidth=3.4;ctx.lineCap="round";
    ctx.beginPath();ctx.moveTo(L*.2,-H*.4);ctx.quadraticCurveTo(L*.38,-H*.5,L*.48,-H*.28);ctx.stroke();
  }
  if(sp.barbels){
    ctx.strokeStyle=fin;ctx.lineWidth=2;ctx.lineCap="round";
    ctx.beginPath();ctx.moveTo(L*.46,H*.2);ctx.quadraticCurveTo(L*.56,H*.36,L*.5,H*.5);ctx.stroke();
  }
  if(sp.beak){
    ctx.fillStyle="#e8dcc4";
    ctx.beginPath();ctx.moveTo(L*.48,-H*.14);ctx.lineTo(L*.62,0);ctx.lineTo(L*.48,H*.16);ctx.closePath();ctx.fill();
  }
  // ojo y boca
  ctx.fillStyle="#141c22";
  ctx.beginPath();ctx.arc(L*.36,-H*.16,Math.max(2,H*.09),0,7);ctx.fill();
  ctx.fillStyle="#fff";
  ctx.beginPath();ctx.arc(L*.35,-H*.19,Math.max(.8,H*.032),0,7);ctx.fill();
  ctx.strokeStyle="rgba(20,34,44,.6)";ctx.lineWidth=1.6;ctx.lineCap="round";
  ctx.beginPath();ctx.moveTo(L*.5+(sp.longSnout?L*.14:0),H*.06);
  ctx.quadraticCurveTo(L*.44,H*.12,L*.38,H*.1);ctx.stroke();
  ctx.restore();
}

function stepFish(a, dt, t){
  const sp=a.sp;
  const speedBase={patrol:.055,hover:.02,bottom:.016,slow:.02,school:.045}[sp.swim]||.03;
  let tx=null, ty=null;
  if(foodFlakes.length && sp.swim!=="bottom"){
    const f=foodFlakes[0]; tx=f.x; ty=f.y;
  }else if(a.scared>t){
    tx=a.x<.5?.85:.15; ty=.75;
  }else if(sp.swim==="hover"){
    tx=a.homeX+Math.sin(t/3400+a.phase)*.09;
    ty=(a.homeY||(a.homeY=a.y))+Math.cos(t/2800+a.phase)*.045;
  }else if(sp.swim==="bottom"){
    if(!a.target || Math.abs(a.x-a.target.x)<.03)
      a.target={x:rand(.14,.86),y:rand(.7,.86)};
    tx=a.target.x; ty=a.target.y;
  }else{
    if(!a.target || (Math.abs(a.x-a.target.x)<.04&&Math.abs(a.y-a.target.y)<.04))
      a.target={x:rand(.14,.86),y:sp.swim==="school"?rand(.24,.44):rand(.2,.64)};
    tx=a.target.x; ty=a.target.y;
  }
  const dx=tx-a.x, dy=ty-a.y, dist=Math.hypot(dx,dy)||.001;
  const spMax=speedBase*(a.scared>t?3.2:1)*(foodFlakes.length?1.7:1);
  const desired=Math.min(spMax, dist*.55);
  a.vx += ((dx/dist)*desired - a.vx)*Math.min(1,dt*2.2);
  a.vy += ((dy/dist)*desired*.75 - a.vy)*Math.min(1,dt*2.2);
  a.x=clamp(a.x+a.vx*dt,.07,.93);
  a.y=clamp(a.y+a.vy*dt,.13,.88);
}

function tankLoop(now){
  requestAnimationFrame(tankLoop);
  const dt=Math.min(.05,(now-lastFrame)/1000); lastFrame=now;
  if(!tankVisible || !tankW) return;
  const sea=seaById(S.sea), tank=S.tanks[S.sea];
  drawHabitat(tctx, sea, now);
  // agua turbia si el cristal está sucio
  if(tank.clean<55){
    tctx.fillStyle=`rgba(110,140,90,${(55-tank.clean)/130})`;
    tctx.fillRect(0,0,tankW,tankH);
  }
  // burbujas del aireador
  if(Math.random()<.25) bubblesFx.push({x:tankW*.06+rand(-4,4),y:tankH*.93,r:rand(1.6,4),v:rand(22,44)});
  bubblesFx=bubblesFx.filter(b=>b.y>-8);
  tctx.strokeStyle="rgba(255,255,255,.65)";tctx.lineWidth=1.2;
  bubblesFx.forEach(b=>{b.y-=b.v*dt;b.x+=Math.sin(now/300+b.r)*.3;
    tctx.beginPath();tctx.arc(b.x,b.y,b.r,0,7);tctx.stroke();});
  // comida que se hunde
  foodFlakes=foodFlakes.filter(f=>f.y<.9);
  foodFlakes.forEach(f=>{
    f.y+=dt*.07; f.x+=Math.sin(now/500+f.seed)*dt*.012;
    tctx.fillStyle=f.col;
    tctx.beginPath();tctx.ellipse(f.x*tankW,f.y*tankH,3.4,2.2,f.seed,0,7);tctx.fill();
  });
  const all=[...fishActors,...fryActors].sort((a,b)=>a.depth-b.depth);
  all.forEach(a=>{ stepFish(a,dt,now); drawFish(tctx,a,now); });
  // reflejo del cristal
  const rg=tctx.createLinearGradient(0,0,tankW,tankH);
  rg.addColorStop(0,"rgba(255,255,255,.10)");rg.addColorStop(.35,"rgba(255,255,255,0)");
  rg.addColorStop(1,"rgba(255,255,255,.05)");
  tctx.fillStyle=rg;tctx.fillRect(0,0,tankW,tankH);
}
tankCanvas.addEventListener("pointerdown",()=>{
  const now=performance.now();
  fishActors.forEach(a=>{a.scared=now+rand(700,1400);});
  toast("¡Eh! Has asustado a los peces tocando el cristal");
});

/* ---------------- Interfaz principal ---------------- */
const DAILY_NOTES=[
  "Apunte del día: la lubina patrulla sin parar.",
  "Apunte del día: el sargo esconde su mancha junto a la cola.",
  "Apunte del día: un huevo bien cuidado nace contento.",
  "Apunte del día: cristal limpio, peces tranquilos.",
  "Apunte del día: el cabracho se posa y desaparece.",
  "Apunte del día: hoy huele a mar de fondo.",
  "Apunte del día: el payaso no abandona su anémona.",
];
function renderHud(){
  $("#coins").textContent=S.coins;
  $("#gems").textContent=S.gems;
  $("#level").textContent="Nvl "+S.level;
  $("#xpfill").style.width=clamp(S.xp/xpForLevel(S.level)*100,0,100)+"%";
  const dayIdx=Math.floor(Date.now()/86400000)%DAILY_NOTES.length;
  $("#daily-note").textContent=DAILY_NOTES[dayIdx];
  const ready=S.eggs.filter(e=>e.hatchAt<=Date.now()).length;
  const eb=$("#eggs-badge"); eb.hidden=!ready; eb.textContent=ready;
  const notices=buildNotices();
  const bb=$("#bell-badge"); bb.hidden=!notices.length; bb.textContent=notices.length;
}
function renderSeas(){
  $("#sea-strip").innerHTML=SEAS.map(sea=>{
    const got=SPECIES.filter(s=>s.sea===sea.id&&S.unlocked.includes(s.id)).length;
    const locked=!seaUnlocked(sea);
    return `<button class="sea-chip ${S.sea===sea.id?"active":""} ${locked?"locked":""}" data-sea="${sea.id}" role="tab">
      ${locked?"":""}${sea.name}<small>${locked?"Nivel "+sea.unlockLevel:got+" de 4 especies"}</small></button>`;
  }).join("");
  $$("#sea-strip .sea-chip").forEach(ch=>ch.addEventListener("click",()=>{
    const sea=seaById(ch.dataset.sea);
    if(!seaUnlocked(sea)){ toast(sea.name+" se abre al nivel "+sea.unlockLevel+". Sigue cuidando y jugando."); return; }
    S.sea=sea.id; save(); renderTank(); renderSeas();
  }));
}
function renderTank(){
  const sea=seaById(S.sea), tank=S.tanks[S.sea];
  $("#plate-name").textContent=S.plates[S.sea]||sea.name;
  $("#plate-sub").textContent=sea.sub;
  $("#meter-happy").style.width=tank.happy+"%";
  $("#meter-clean").style.width=tank.clean+"%";
  const locked=!seaUnlocked(sea);
  $("#tank-locked").hidden=!locked;
  if(locked) $("#tank-locked-text").textContent=sea.name+" se abre al nivel "+sea.unlockLevel;
  $("#tank-empty").hidden=locked||currentSeaSpecies().length>0;
  $("#btn-feed").disabled=locked;
  $("#btn-clean").disabled=locked;
  buildActors();
  renderRewardRow();
}
function renderRewardRow(){
  const rewards=[
    {id:"food",title:"Escamas de la casa",sub:"Ánimo al 100 con un vídeo"},
    {id:"cleanfast",title:"Cristal sin frotar",sub:"Limpieza rápida con un vídeo"},
    {id:"egg",title:"Huevo a la deriva",sub:"Un pez nuevo, raro o mejor"},
    {id:"double",title:"La marea devuelve",sub:"Dobla tu última recompensa"},
  ];
  $("#reward-row").innerHTML=rewards.map(r=>
    `<button class="reward-chip" data-reward="${r.id}">
       <span class="vid">▶ VÍDEO</span><span><b>${r.title}</b><small>${r.sub}</small></span>
     </button>`).join("");
  $$("#reward-row .reward-chip").forEach(c=>c.addEventListener("click",()=>claimReward(c.dataset.reward)));
}
let lastRewardCoins=0;
function grantCoins(n,why){
  S.coins+=n; if(n>0) lastRewardCoins=n;
  save(); renderHud();
  if(why) toast(why+" +"+n+" monedas");
}

/* ---------------- Alimentar y limpiar ---------------- */
let feeding=false;
$("#btn-feed").addEventListener("click",()=>{
  if(feeding) return; feeding=true;
  const jar=$("#feed-jar"); jar.hidden=false;
  jar.style.animation="none"; void jar.offsetWidth; jar.style.animation="";
  const cols=["#e8a04c","#c46a12","#f2c94c","#a8550d"];
  for(let i=0;i<26;i++)
    setTimeout(()=>foodFlakes.push({x:rand(.32,.68),y:rand(.1,.2),seed:rand(0,6),col:cols[i%4]}),350+i*55);
  setTimeout(()=>{
    jar.hidden=true; feeding=false;
    const tank=S.tanks[S.sea];
    tank.happy=clamp(tank.happy+16,0,100);
    S.stats.fed++; addXp(6); save(); renderTank();
    toast("Peces comidos y contentos en "+seaById(S.sea).name);
    maybeLayEgg();
  },2500);
});

const cleanLayer=$("#clean-layer"), cleanCanvas=$("#clean-canvas"), cctx=cleanCanvas.getContext("2d");
let cleaning=false, cleanTotal=0;
$("#btn-clean").addEventListener("click",startClean);
$("#clean-exit").addEventListener("click",()=>{cleanLayer.hidden=true;cleaning=false;});
function startClean(){
  const r=tankCanvas.parentElement.getBoundingClientRect();
  cleanCanvas.width=r.width; cleanCanvas.height=r.height;
  cctx.clearRect(0,0,r.width,r.height);
  // manchas de algas
  for(let i=0;i<46;i++){
    const x=rand(10,r.width-10), y=rand(10,r.height-10), rad=rand(16,52);
    const g=cctx.createRadialGradient(x,y,2,x,y,rad);
    g.addColorStop(0,"rgba(74,122,62,.62)"); g.addColorStop(1,"rgba(74,122,62,0)");
    cctx.fillStyle=g; cctx.beginPath(); cctx.arc(x,y,rad,0,7); cctx.fill();
  }
  cctx.fillStyle="rgba(140,170,110,.16)"; cctx.fillRect(0,0,r.width,r.height);
  cleanTotal=countDirty();
  $("#clean-progress").style.width="0%";
  cleanLayer.hidden=false; cleaning=true;
  fishActors.forEach(a=>a.scared=performance.now()+1600);
}
function countDirty(){
  const w=cleanCanvas.width,h=cleanCanvas.height;
  if(!w) return 1;
  const data=cctx.getImageData(0,0,w,h).data;
  let dirty=0,total=0;
  for(let i=3;i<data.length;i+=64){ total++; if(data[i]>24) dirty++; }
  return Math.max(1,dirty);
}
let spongeDown=false, cleanCheckAt=0;
function spongeMove(e){
  const r=cleanCanvas.getBoundingClientRect();
  const x=e.clientX-r.left, y=e.clientY-r.top;
  const sponge=$("#sponge");
  sponge.style.left=x+"px"; sponge.style.top=y+"px";
  if(!spongeDown) return;
  cctx.save();
  cctx.globalCompositeOperation="destination-out";
  const g=cctx.createRadialGradient(x,y,4,x,y,44);
  g.addColorStop(0,"rgba(0,0,0,1)"); g.addColorStop(1,"rgba(0,0,0,0)");
  cctx.fillStyle=g; cctx.beginPath(); cctx.arc(x,y,44,0,7); cctx.fill();
  cctx.restore();
  const now=performance.now();
  if(now-cleanCheckAt>260){
    cleanCheckAt=now;
    const pct=clamp(100-countDirty()/cleanTotal*100,0,100);
    $("#clean-progress").style.width=pct+"%";
    if(pct>=82) finishClean();
  }
}
cleanLayer.addEventListener("pointerdown",e=>{spongeDown=true;spongeMove(e);});
cleanLayer.addEventListener("pointermove",spongeMove);
window.addEventListener("pointerup",()=>spongeDown=false);
function finishClean(){
  if(!cleaning) return; cleaning=false;
  cleanLayer.hidden=true;
  const tank=S.tanks[S.sea];
  tank.clean=100; tank.happy=clamp(tank.happy+6,0,100);
  S.stats.cleaned++; addXp(8); save(); renderTank();
  grantCoins(14,"Cristal como nuevo.");
  maybeLayEgg();
}

/* ---------------- Placa del acuario ---------------- */
$("#plate-edit").addEventListener("click",()=>{
  const sea=seaById(S.sea);
  openModal(`<h2>Placa de ${sea.name}</h2>
    <p>Ponle nombre de casa a esta pecera, como en un puerto de verdad.</p>
    <input type="text" id="plate-input" maxlength="28" value="${(S.plates[S.sea]||sea.name).replace(/"/g,"&quot;")}" style="width:100%">
    <div class="modal-actions">
      <button class="btn brass" id="plate-save">Guardar placa</button>
      <button class="btn" id="plate-reset">Nombre del mar</button>
    </div>`);
  $("#plate-save").addEventListener("click",()=>{
    const v=$("#plate-input").value.trim();
    if(v) S.plates[S.sea]=v; save(); closeModal(); renderTank();
    toast("Placa actualizada: "+(S.plates[S.sea]||sea.name));
  });
  $("#plate-reset").addEventListener("click",()=>{
    delete S.plates[S.sea]; save(); closeModal(); renderTank();
  });
});

/* ---------------- Decoración ---------------- */
$("#btn-decor").addEventListener("click",openDecor);
function decorSVG(kind){
  const art={
    cueva:`<svg viewBox="0 0 80 60"><path d="M8 54Q10 14 40 12Q70 14 72 54Z" fill="#5d6a66"/><ellipse cx="40" cy="46" rx="15" ry="13" fill="#12262e"/></svg>`,
    planta:`<svg viewBox="0 0 80 60"><path d="M24 56Q18 30 26 8M40 56Q40 26 34 6M56 56Q62 32 54 10" stroke="#2e9e63" stroke-width="6" fill="none" stroke-linecap="round"/></svg>`,
    coral:`<svg viewBox="0 0 80 60"><path d="M40 56V22M38 38 20 20M42 34l18-18M40 26l-8-18" stroke="#ff8a7a" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="62" cy="46" r="9" fill="#f6a8c9"/></svg>`,
    tesoro:`<svg viewBox="0 0 80 60"><rect x="14" y="28" width="52" height="26" rx="3" fill="#7a4a26"/><path d="M14 28Q40 8 66 28Z" fill="#96602f"/><rect x="36" y="20" width="8" height="20" fill="#f6c453"/></svg>`,
    arco:`<svg viewBox="0 0 80 60"><path d="M10 56Q40 2 70 56" stroke="#6d7a72" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M20 36Q40 14 60 36" stroke="#37c98a" stroke-width="5" fill="none"/></svg>`,
  };
  return art[kind]||art.coral;
}
function openDecor(){
  const sea=seaById(S.sea), tank=S.tanks[S.sea];
  const cards=decorFor(S.sea).map(d=>{
    const owned=tank.decor.includes(d.id);
    let action;
    if(owned) action=`<span class="owned-tag">En la pecera</span>`;
    else if(d.cost>0) action=`<button class="btn brass small" data-buy="${d.id}" ${S.coins<d.cost?"disabled":""}>${d.cost} monedas</button>
      <button class="btn small" data-buyvideo="${d.id}">▶ Vídeo −30%</button>`;
    else action=`<span class="owned-tag" style="color:#8a6a24">${d.req}</span>`;
    return `<div class="decor-card"><div class="art">${decorSVG(d.kind)}</div>
      <h4>${d.name}</h4><p>${d.req}</p>${action}</div>`;
  }).join("");
  openModal(`<h2>Llenar ${sea.name}</h2>
    <p>Cada acuario se va llenando con piezas propias de su mar. Tienes <b>${S.coins} monedas</b>.</p>
    <div class="decor-grid">${cards}</div>`);
  $$("#modal-body [data-buy]").forEach(b=>b.addEventListener("click",()=>{
    const d=decorFor(S.sea).find(x=>x.id===b.dataset.buy);
    if(S.coins<d.cost) return;
    S.coins-=d.cost; tank.decor.push(d.id); addXp(10); save(); renderHud();
    closeModal(); renderTank(); toast(d.name+" ya está en la pecera");
  }));
  $$("#modal-body [data-buyvideo]").forEach(b=>b.addEventListener("click",()=>{
    const d=decorFor(S.sea).find(x=>x.id===b.dataset.buyvideo);
    const price=Math.round(d.cost*0.7);
    showRewardedAd({title:"Decoración con descuento",reward:d.name+" por "+price+" monedas en vez de "+d.cost},
      ()=>{
        if(S.coins<price){ toast("Te faltan monedas: necesitas "+price); return; }
        S.coins-=price; tank.decor.push(d.id); addXp(10); save(); renderHud();
        renderTank(); toast(d.name+" colocada con descuento");
      });
  }));
}

/* ---------------- Colección y fichas ---------------- */
let collectionFilter="todos";
function renderCollection(){
  const got=S.unlocked.length;
  $("#collection-count").textContent=got+" de 32 especies en tu libreta · "+S.golden.length+" con marca dorada";
  const filters=[{id:"todos",name:"Todos"},...SEAS.map(s=>({id:s.id,name:s.name}))];
  $("#collection-filters").innerHTML=filters.map(f=>
    `<button class="filter-chip ${collectionFilter===f.id?"active":""}" data-f="${f.id}">${f.name}</button>`).join("");
  $$("#collection-filters .filter-chip").forEach(c=>c.addEventListener("click",()=>{
    collectionFilter=c.dataset.f; renderCollection();
  }));
  const list=SPECIES.filter(s=>collectionFilter==="todos"||s.sea===collectionFilter);
  $("#species-grid").innerHTML=list.map(sp=>{
    const owned=S.unlocked.includes(sp.id), golden=S.golden.includes(sp.id);
    const home=S.homeNames[sp.id];
    return `<button class="species-card ${owned?"":"locked"}" data-sp="${sp.id}">
      ${golden?`<span class="golden-mark" title="Pescado de verdad">★</span>`:""}
      <span class="rarity r-${sp.rarity}">${sp.rarity}</span>
      <span class="art">${fishSVG(sp)}</span>
      <h3>${owned?sp.name:"¿ ? ?"}</h3>
      <span class="sea-name">${seaById(sp.sea).name}${home?" · «"+home+"»":""}</span>
      <div class="card-foot">${owned?(golden?"Pescado de verdad":"En tu acuario")
        :`<span class="price">${sp.cost} monedas</span> o con Mareando`}</div>
    </button>`;
  }).join("");
  $$("#species-grid .species-card").forEach(c=>c.addEventListener("click",()=>openSpecies(c.dataset.sp)));
}
function unlockSpecies(sp, golden){
  const isNew=!S.unlocked.includes(sp.id);
  if(isNew) S.unlocked.push(sp.id);
  if(golden && !S.golden.includes(sp.id)) S.golden.push(sp.id);
  save(); renderHud(); renderSeas();
  if(S.sea===sp.sea) renderTank();
  return isNew;
}
function openSpecies(id){
  const sp=speciesById(id), owned=S.unlocked.includes(id), golden=S.golden.includes(id);
  const sea=seaById(sp.sea);
  openModal(`
    <h2>${owned?sp.name:"Especie por descubrir"}</h2>
    <div class="modal-art">${fishSVG(sp)}</div>
    <p>${owned?sp.desc:"Silueta conocida de "+sea.name+". Consíguela jugando o pescándola de verdad con Mareando."}</p>
    <div class="kv"><span>Mar</span><b>${sea.name}</b></div>
    <div class="kv"><span>Rareza</span><b>${sp.rarity}</b></div>
    <div class="kv"><span>Reproducción</span><b>${sp.oviparous?"Ovípara: pone huevos":"Crías vivas / bolsa"}</b></div>
    <div class="kv"><span>Cuándo buscarla</span><b>${sp.when}</b></div>
    ${golden?`<div class="kv"><span>Marca dorada</span><b>★ Pescado de verdad</b></div>`:""}
    ${owned?`<p><label>Nombre de casa<br>
      <input type="text" id="home-name" maxlength="20" placeholder="Ej.: La Capitana"
        value="${(S.homeNames[id]||"").replace(/"/g,"&quot;")}" style="width:100%;margin-top:5px"></label></p>`:""}
    <div class="modal-actions">
      ${owned?`<button class="btn brass" id="sp-save-name">Guardar nombre</button>
               <button class="btn" id="sp-go">Ver en su acuario</button>`
      :`<button class="btn brass" id="sp-buy" ${S.coins<sp.cost?"disabled":""}>Desbloquear · ${sp.cost} monedas</button>
        <button class="btn" id="sp-buy-video">▶ Vídeo −30% (${Math.round(sp.cost*.7)})</button>
        <button class="btn" id="sp-mareando">Identificar con Mareando</button>`}
    </div>`);
  if(owned){
    $("#sp-save-name").addEventListener("click",()=>{
      const v=$("#home-name").value.trim();
      if(v) S.homeNames[id]=v; else delete S.homeNames[id];
      save(); closeModal(); renderCollection();
      toast(v?sp.name+" se llamará «"+v+"»":"Nombre de casa borrado");
    });
    $("#sp-go").addEventListener("click",()=>{
      if(!seaUnlocked(sea)){ toast(sea.name+" se abre al nivel "+sea.unlockLevel); return; }
      S.sea=sp.sea; save(); closeModal(); switchView("tank"); renderTank(); renderSeas();
    });
  }else{
    $("#sp-buy").addEventListener("click",()=>{
      if(S.coins<sp.cost) return;
      S.coins-=sp.cost; unlockSpecies(sp,false); addXp(14); save(); renderHud();
      closeModal(); renderCollection(); toast("¡"+sp.name+" entra en "+sea.name+"!");
    });
    $("#sp-buy-video").addEventListener("click",()=>{
      const price=Math.round(sp.cost*.7);
      showRewardedAd({title:"Pez con descuento",reward:sp.name+" por "+price+" monedas en vez de "+sp.cost},()=>{
        if(S.coins<price){ toast("Te faltan monedas: necesitas "+price); return; }
        S.coins-=price; unlockSpecies(sp,false); addXp(14); save(); renderHud();
        renderCollection(); toast("¡"+sp.name+" entra en "+sea.name+"!");
      });
    });
    $("#sp-mareando").addEventListener("click",()=>openMareando(sp));
  }
}

/* ---------------- Mareando + IA (simulado) ---------------- */
$("#btn-mareando").addEventListener("click",()=>openMareando(null));
$("#empty-go-collection").addEventListener("click",()=>{collectionFilter=S.sea;switchView("collection");renderCollection();});
function openMareando(preselected){
  const options=SPECIES.map(s=>`<option value="${s.id}" ${preselected&&preselected.id===s.id?"selected":""}>${s.name} · ${seaById(s.sea).name}</option>`).join("");
  openModal(`<h2>Identificar con Mareando</h2>
    <p>Haz foto a tu captura real y la IA de Mareando te dice qué pez es. Si acierta, entra en tu acuario con <b>marca dorada</b>. Sin pesquero exacto, solo la especie.</p>
    <div class="scan-frame" id="scan-frame">
      <div><strong>Foto de tu captura</strong><br><small>En el prototipo es una simulación; en la app real vendrá de Mareando.</small></div>
    </div>
    <p><label>Captura de ejemplo<br><select id="mareando-species" style="width:100%;margin-top:5px">${options}</select></label></p>
    <p><label>O sube una foto para probar el escaneo<br>
      <input type="file" id="mareando-file" accept="image/*" style="margin-top:5px"></label></p>
    <div class="modal-actions">
      <button class="btn brass" id="mareando-scan">Escanear con IA</button>
    </div>
    <div id="mareando-result"></div>`);
  $("#mareando-file").addEventListener("change",e=>{
    const file=e.target.files[0]; if(!file) return;
    const url=URL.createObjectURL(file);
    $("#scan-frame").innerHTML=`<img src="${url}" alt="Tu captura">`;
  });
  $("#mareando-scan").addEventListener("click",()=>{
    const sp=speciesById($("#mareando-species").value);
    const frame=$("#scan-frame");
    if(!frame.querySelector("img"))
      frame.innerHTML=`<div style="width:78%">${fishSVG(sp)}</div>`;
    frame.insertAdjacentHTML("beforeend",`<div class="scan-line"></div>`);
    $("#mareando-result").innerHTML=`<p>La IA está mirando escamas, aletas y manchas…</p>`;
    setTimeout(()=>{
      const conf=Math.round(rand(88,97));
      const already=S.unlocked.includes(sp.id), wasGolden=S.golden.includes(sp.id);
      $("#mareando-result").innerHTML=`
        <div class="paper" style="margin-top:10px">
          <h3>Es ${sp.name==="Pez payaso"||sp.name.startsWith("Pez")?"un":"una"} ${sp.name.toLowerCase()} · ${conf}%</h3>
          <p>${sp.desc}</p>
          <div class="modal-actions">
            <button class="btn brass" id="mareando-unlock">${wasGolden?"Sumar récord dorado":already?"Poner marca dorada":"Desbloquear con marca dorada"}</button>
          </div>
        </div>`;
      $("#mareando-unlock").addEventListener("click",()=>{
        const isNew=unlockSpecies(sp,true);
        addXp(20); grantCoins(wasGolden?40:0, wasGolden?"Récord dorado.":null);
        closeModal(); renderCollection();
        toast(isNew?"★ "+sp.name+" entra dorado en "+seaById(sp.sea).name
                   :"★ "+sp.name+" ya luce su marca dorada");
      });
    },1600);
  });
}

/* ---------------- Minijuegos ---------------- */
const GAMES=[
  {id:"bubbles",name:"Reto de burbujas",desc:"Explota 12 burbujas en 20 segundos.",
   reward:"Hasta 90 monedas",best:()=>S.stats.bubblesBest+" burbujas",
   art:`<svg viewBox="0 0 60 60"><circle cx="22" cy="38" r="13" fill="none" stroke="#bff3ea" stroke-width="3"/><circle cx="42" cy="20" r="9" fill="none" stroke="#f2d492" stroke-width="3"/><circle cx="46" cy="44" r="6" fill="#bff3ea"/></svg>`},
  {id:"memory",name:"Memoria de especies",desc:"Encuentra las 6 parejas de peces.",
   reward:"Hasta 110 monedas",best:()=>S.stats.memoryBest?S.stats.memoryBest+" movimientos":"Sin jugar",
   art:`<svg viewBox="0 0 60 60"><rect x="8" y="12" width="19" height="26" rx="4" fill="#f2d492"/><rect x="33" y="22" width="19" height="26" rx="4" fill="#bff3ea"/><path d="M14 25c3-3 7-3 10 0-3 3-7 3-10 0Z" fill="#0e6b7a"/></svg>`},
  {id:"feedgame",name:"¡A comer!",desc:"Toca los peces que asoman para darles de comer.",
   reward:"Hasta 100 monedas",best:()=>S.stats.feedBest+" peces",
   art:`<svg viewBox="0 0 60 60"><path d="M8 32c7-8 16-11 25-9l9-7-2 12 2 12-9-7c-9 2-18-1-25-9Z" fill="#f28c38"/><circle cx="40" cy="28" r="2.6" fill="#073b4c"/></svg>`},
];
let gameTimers=[];
function clearGameTimers(){ gameTimers.forEach(t=>{clearTimeout(t);clearInterval(t);}); gameTimers=[]; }
function renderGames(){
  $("#game-stage").hidden=true; $("#games-list").hidden=false;
  const dailyDone=S.daily.date===todayStr()&&S.daily.challengeDone;
  $("#games-list").innerHTML=
    `<div class="paper" style="margin-bottom:10px">
       <h3>Reto de hoy ${dailyDone?"· conseguido ★":""}</h3>
       <p>${dailyDone?"Ya cobraste el reto de hoy. Mañana, otro mar y otra suerte."
                     :"Completa el reto de burbujas y llévate 60 monedas extra."}</p>
     </div>`+
    GAMES.map(g=>`<button class="paper game-card" data-game="${g.id}">
      <span class="g-art">${g.art}</span>
      <span><h3>${g.name}</h3><p>${g.desc}</p>
      <span class="best">${g.reward} · Récord: ${g.best()}</span></span>
    </button>`).join("");
  $$("#games-list [data-game]").forEach(b=>b.addEventListener("click",()=>startGame(b.dataset.game)));
}
function gameStage(html){
  $("#games-list").hidden=true;
  const st=$("#game-stage"); st.hidden=false; st.innerHTML=html; return st;
}
function finishGame(title,detail,coins,xp,extraButtons){
  clearGameTimers();
  S.stats.games++; S.gamesSinceInterstitial++;
  grantCoins(coins,null); addXp(xp); save(); renderHud();
  const st=$("#game-stage");
  st.insertAdjacentHTML("beforeend",`<div class="game-result">
    <h3>${title}</h3><p>${detail}</p>
    <p><b>+${coins} monedas</b> · +${xp} experiencia</p>
    <div class="row">
      <button class="btn brass" id="gr-double">▶ Vídeo: doblar monedas</button>
      ${extraButtons||""}
      <button class="btn" id="gr-back">Volver a jugar</button>
    </div></div>`);
  $("#gr-double").addEventListener("click",e=>{
    showRewardedAd({title:"Doblar recompensa",reward:"+"+coins+" monedas extra"},()=>{
      grantCoins(coins,"Recompensa doblada."); e.target.disabled=true;
    });
  });
  $("#gr-back").addEventListener("click",()=>{
    renderGames();
    maybeShowInterstitial(); // solo en pausa natural, con límite
  });
}
function startGame(id){
  clearGameTimers();
  if(id==="bubbles") gameBubbles();
  else if(id==="memory") gameMemory();
  else gameFeed();
}
function gameBubbles(){
  let score=0, timeLeft=20, done=false;
  const st=gameStage(`<div class="game-hud"><span>Burbujas: <b id="g-score">0</b>/12</span>
    <span class="spacer"></span><span id="g-time">20 s</span>
    <button class="btn small ghost" id="g-quit">Salir</button></div>`);
  $("#g-quit").addEventListener("click",()=>{clearGameTimers();renderGames();});
  const spawn=()=>{
    if(done) return;
    const b=document.createElement("button");
    const size=rand(44,74);
    b.className="bubble"; b.style.width=size+"px"; b.style.height=size+"px";
    b.style.left=rand(4,86)+"%"; b.style.bottom="-80px";
    b.setAttribute("aria-label","Burbuja");
    st.appendChild(b);
    const dur=rand(2600,4200), t0=performance.now();
    const rise=now=>{
      if(done||!b.isConnected) return;
      const p=(now-t0)/dur;
      if(p>=1){ b.remove(); return; }
      b.style.bottom=(-80+p*(st.clientHeight+120))+"px";
      b.style.transform=`translateX(${Math.sin(now/300)*10}px)`;
      requestAnimationFrame(rise);
    };
    requestAnimationFrame(rise);
    b.addEventListener("pointerdown",()=>{
      if(done) return;
      score++; $("#g-score").textContent=score; b.remove();
      if(score>=12) end(true);
    });
  };
  const spawner=setInterval(spawn,620); gameTimers.push(spawner); spawn(); spawn();
  const clock=setInterval(()=>{
    timeLeft--; const el=$("#g-time"); if(el) el.textContent=timeLeft+" s";
    if(timeLeft<=0) end(score>=12);
  },1000);
  gameTimers.push(clock);
  function end(won){
    if(done) return; done=true; clearGameTimers();
    S.stats.bubblesBest=Math.max(S.stats.bubblesBest,score);
    let coins=won?90:score*5, extra="";
    if(won && !(S.daily.date===todayStr()&&S.daily.challengeDone)){
      S.daily={date:todayStr(),challengeDone:true}; coins+=60;
      extra=`<span style="align-self:center">★ Reto de hoy: +60</span>`;
      const decor=decorFor(S.sea)[4], tank=S.tanks[S.sea];
      if(!tank.decor.includes(decor.id)){ tank.decor.push(decor.id);
        extra+=`<span style="align-self:center">Decoración ganada: ${decor.name}</span>`; }
    }
    save();
    finishGame(won?"¡Reto conseguido!":"Se acabó el aire",
      "Explotaste "+score+" burbujas.",coins,won?16:7,extra);
  }
}
function gameMemory(){
  const pool=[...SPECIES].sort(()=>Math.random()-.5).slice(0,6);
  const cards=[...pool,...pool].sort(()=>Math.random()-.5);
  let open=[], matched=0, moves=0, lock=false, seconds=0;
  const st=gameStage(`<div class="game-hud"><span>Parejas: <b id="g-pairs">0</b>/6</span>
    <span class="spacer"></span><span id="g-moves">0 movimientos</span>
    <button class="btn small ghost" id="g-quit">Salir</button></div>
    <div class="memory-grid">${cards.map((sp,i)=>
      `<button class="mem-card" data-i="${i}" data-sp="${sp.id}" aria-label="Carta">
         <span class="back">?</span></button>`).join("")}</div>`);
  $("#g-quit").addEventListener("click",()=>{clearGameTimers();renderGames();});
  const clock=setInterval(()=>seconds++,1000); gameTimers.push(clock);
  $$("#game-stage .mem-card").forEach(card=>card.addEventListener("click",()=>{
    if(lock||card.classList.contains("open")) return;
    const sp=speciesById(card.dataset.sp);
    card.classList.add("open");
    card.innerHTML=fishSVG(sp)+`<small>${sp.name}</small>`;
    open.push(card);
    if(open.length===2){
      moves++; $("#g-moves").textContent=moves+" movimientos";
      if(open[0].dataset.sp===open[1].dataset.sp){
        open.forEach(c=>c.classList.add("done")); open=[]; matched++;
        $("#g-pairs").textContent=matched;
        if(matched===6){
          clearGameTimers();
          if(!S.stats.memoryBest||moves<S.stats.memoryBest) S.stats.memoryBest=moves;
          const coins=clamp(140-moves*4,50,110);
          // Hito: la primera vez regala una especie común que falte
          let extra="";
          const gift=SPECIES.find(s=>s.rarity==="comun"&&!S.unlocked.includes(s.id));
          if(gift && !S.stats.memoryGift){ S.stats.memoryGift=true; unlockSpecies(gift,false);
            extra=`<span style="align-self:center">Hito: ${gift.name} entra en tu libreta</span>`; }
          save();
          finishGame("¡Memoria de pescador!","6 parejas en "+moves+" movimientos y "+seconds+" segundos.",coins,16,extra);
        }
      }else{
        lock=true;
        setTimeout(()=>{ open.forEach(c=>{c.classList.remove("open");c.innerHTML=`<span class="back">?</span>`;});
          open=[]; lock=false; },820);
      }
    }
  }));
}
function gameFeed(){
  let score=0, timeLeft=30, done=false;
  const spots=[[8,16],[38,10],[68,16],[14,42],[44,38],[72,44],[24,68],[58,66]];
  const st=gameStage(`<div class="game-hud"><span>Comidos: <b id="g-score">0</b></span>
    <span class="spacer"></span><span id="g-time">30 s</span>
    <button class="btn small ghost" id="g-quit">Salir</button></div>`+
    spots.map((p,i)=>`<button class="feed-hole" data-hole="${i}" style="left:${p[0]}%;top:${p[1]+8}%" aria-label="Escondite">
      <span class="head"></span></button>`).join(""));
  $("#g-quit").addEventListener("click",()=>{clearGameTimers();renderGames();});
  const holes=$$("#game-stage .feed-hole");
  holes.forEach(h=>h.addEventListener("pointerdown",()=>{
    if(done||!h.classList.contains("up")) return;
    score++; $("#g-score").textContent=score;
    h.classList.remove("up"); h.querySelector(".head").innerHTML="";
  }));
  const pop=setInterval(()=>{
    if(done) return;
    const free=holes.filter(h=>!h.classList.contains("up"));
    if(!free.length) return;
    const h=free[Math.floor(Math.random()*free.length)];
    const sp=SPECIES[Math.floor(Math.random()*SPECIES.length)];
    h.querySelector(".head").innerHTML=fishSVG(sp);
    h.classList.add("up");
    setTimeout(()=>{h.classList.remove("up");h.querySelector(".head").innerHTML="";},rand(750,1250));
  },560);
  gameTimers.push(pop);
  const clock=setInterval(()=>{
    timeLeft--; const el=$("#g-time"); if(el) el.textContent=timeLeft+" s";
    if(timeLeft<=0&&!done){
      done=true; clearGameTimers();
      S.stats.feedBest=Math.max(S.stats.feedBest,score); save();
      finishGame("¡A comer, dicho y hecho!","Diste de comer a "+score+" peces.",
        clamp(score*6,20,100),14);
    }
  },1000);
  gameTimers.push(clock);
}

/* ---------------- Huevos e incubadora ---------------- */
function eggDurationMs(sp){
  return {comun:2,raro:5,epico:9,legendario:14}[sp.rarity]*60*1000;
}
function layEgg(sp, silent){
  const egg={id:"egg"+Date.now()+Math.floor(rand(0,999)),species:sp.id,sea:sp.sea,
    laidAt:Date.now(),hatchAt:Date.now()+eggDurationMs(sp)};
  S.eggs.push(egg); save(); renderHud();
  if(!silent) toast("Puesta de "+sp.name+": a incubar en la pestaña Huevos");
  scheduleLocalNotification("eggs","Tu huevo se mueve…","Falta poco para que nazca tu "+sp.name.toLowerCase()+".");
  return egg;
}
function maybeLayEgg(){
  const tank=S.tanks[S.sea];
  if(tank.happy<78||tank.clean<65||S.eggs.length>=3) return;
  const candidates=currentSeaSpecies().filter(s=>s.oviparous);
  if(!candidates.length||Math.random()>0.3) return;
  layEgg(candidates[Math.floor(Math.random()*candidates.length)]);
}
$("#btn-lay").addEventListener("click",()=>{
  const tank=S.tanks[S.sea];
  const candidates=currentSeaSpecies().filter(s=>s.oviparous);
  if(!candidates.length){ toast("En este acuario no hay especies ovíparas desbloqueadas"); return; }
  if(S.eggs.length>=3){ toast("La incubadora está llena: tres huevos a la vez"); switchView("eggs"); renderEggs(); return; }
  if(tank.happy<60||tank.clean<50){
    toast("Para que pongan huevos: peces contentos y cristal limpio"); return;
  }
  layEgg(candidates[Math.floor(Math.random()*candidates.length)]);
  switchView("eggs"); renderEggs();
});
function eggSVG(progress){
  const r=4+progress*13;
  return `<svg viewBox="0 0 80 100">
    <ellipse cx="40" cy="54" rx="30" ry="40" fill="#fff4d6" stroke="#c9a24d" stroke-width="2.5"/>
    <ellipse cx="40" cy="60" rx="${r+7}" ry="${r+10}" fill="#f6c453" opacity=".45"/>
    <circle cx="40" cy="62" r="${r}" fill="#e8862e"/>
    <circle cx="${40-r*.35}" cy="${62-r*.3}" r="${Math.max(1.6,r*.22)}" fill="#5a3d08"/>
    <path d="M${40-r} ${62+r*.5} q${r} ${r*.7} ${r*2} 0" stroke="#b97e1e" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <ellipse cx="28" cy="30" rx="8" ry="13" fill="#ffffff" opacity=".55" transform="rotate(-18 28 30)"/>
  </svg>`;
}
function fmtCountdown(ms){
  if(ms<=0) return "¡Listo para nacer!";
  const s=Math.ceil(ms/1000), m=Math.floor(s/60);
  return m>0?m+" min "+(s%60)+" s":s+" s";
}
function renderEggs(){
  const box=$("#eggs-list");
  if(!S.eggs.length){
    box.innerHTML=`<div class="paper"><h3>Incubadora vacía</h3>
      <p>Alimenta y limpia tu acuario: si los peces ovíparos están contentos, pondrán huevos.
      También puedes pulsar <b>Puesta</b> en el acuario o ganar un huevo a la deriva con un vídeo.</p>
      <div class="modal-actions"><button class="btn brass" id="eggs-go-tank">Ir al acuario</button>
      <button class="btn" id="eggs-video">▶ Vídeo: huevo a la deriva</button></div></div>`;
    $("#eggs-go-tank").addEventListener("click",()=>switchView("tank"));
    $("#eggs-video").addEventListener("click",()=>claimReward("egg"));
    return;
  }
  box.innerHTML=S.eggs.map(egg=>{
    const sp=speciesById(egg.species);
    const total=eggDurationMs(sp), left=egg.hatchAt-Date.now();
    const progress=clamp(1-left/total,0,1), ready=left<=0;
    return `<div class="paper egg-card">
      <div class="egg-visual">${eggSVG(progress)}</div>
      <div class="egg-info">
        <h3>Huevo de ${sp.name.toLowerCase()}</h3>
        <p>${seaById(egg.sea).name} · rareza ${sp.rarity} · agua a 24 °C, oxígeno bueno</p>
        <div class="egg-bar"><span style="width:${progress*100}%"></span></div>
        <p class="countdown" data-count="${egg.id}">${fmtCountdown(left)}</p>
        <div class="egg-actions">
          ${ready?`<button class="btn brass small" data-hatch="${egg.id}">¡Que nazca!</button>`
          :`<button class="btn small" data-eggvideo="${egg.id}">▶ Vídeo: ${sp.rarity==="comun"?"listo al momento":"quitar la mitad"}</button>
            <button class="btn small" data-egggem="${egg.id}">2 gemas: listo ya</button>`}
        </div>
      </div></div>`;
  }).join("");
  $$("#eggs-list [data-hatch]").forEach(b=>b.addEventListener("click",()=>hatchEgg(b.dataset.hatch)));
  $$("#eggs-list [data-eggvideo]").forEach(b=>b.addEventListener("click",()=>{
    const egg=S.eggs.find(e=>e.id===b.dataset.eggvideo); if(!egg) return;
    const sp=speciesById(egg.species);
    showRewardedAd({title:"Calentar la incubadora",
      reward:sp.rarity==="comun"?"Huevo de "+sp.name.toLowerCase()+" listo al momento"
                                :"Quitar la mitad de la espera del huevo"},()=>{
      if(sp.rarity==="comun") egg.hatchAt=Date.now();
      else egg.hatchAt=Date.now()+(egg.hatchAt-Date.now())/2;
      save(); renderEggs(); renderHud();
      toast("Incubadora calentita: "+fmtCountdown(egg.hatchAt-Date.now()));
    });
  }));
  $$("#eggs-list [data-egggem]").forEach(b=>b.addEventListener("click",()=>{
    if(S.gems<2){ toast("Te faltan gemas"); return; }
    const egg=S.eggs.find(e=>e.id===b.dataset.egggem); if(!egg) return;
    S.gems-=2; egg.hatchAt=Date.now(); save(); renderHud(); renderEggs();
  }));
}
function hatchEgg(id){
  const idx=S.eggs.findIndex(e=>e.id===id); if(idx<0) return;
  const egg=S.eggs[idx], sp=speciesById(egg.species);
  S.eggs.splice(idx,1); S.stats.hatched++;
  const isNew=unlockSpecies(sp,false);
  S.fry.push({species:sp.id,sea:sp.sea,born:Date.now()});
  if(S.fry.length>6) S.fry=S.fry.slice(-6);
  addXp(18);
  if(!isNew) grantCoins(55,null);
  save(); renderHud(); renderEggs();
  if(S.sea===sp.sea) buildActors();
  openModal(`<h2>¡Ha nacido!</h2>
    <div class="modal-art">${fishSVG(sp)}</div>
    <p>Un alevín de <b>${sp.name.toLowerCase()}</b> ya nada en ${seaById(sp.sea).name} y crecerá en su pecera.
    ${isNew?"Especie nueva en tu libreta.":"Como ya la tenías, te llevas 55 monedas."}</p>
    <div class="modal-actions"><button class="btn brass" id="hatch-go">Verlo nadar</button></div>`);
  $("#hatch-go").addEventListener("click",()=>{
    if(seaUnlocked(seaById(sp.sea))){ S.sea=sp.sea; save(); renderTank(); renderSeas(); }
    closeModal(); switchView("tank");
  });
  scheduleLocalNotification("eggs","Ya nació tu pez","Tu "+sp.name.toLowerCase()+" ya nada en su acuario.");
}

/* ---------------- Publicidad simulada ----------------
   Sustituir por AdMob real en Android:
   - showRewardedAd(reward, onReward): cargar RewardedAd y
     llamar a onReward solo en onUserEarnedReward.
   - showInterstitial(): InterstitialAd con límite de frecuencia.
   - Banner: AdView anclado sin tapar el acuario.
   Antes de cargar anuncios: consentimiento UMP en Europa.   */
const AD_CREATIVES=[
  {title:"Cañas y carretes del Cantábrico",sub:"Todo para tu próxima salida · anuncio simulado"},
  {title:"Mareando Pro: no pierdas el día bueno",sub:"Avisos de marea y viento · anuncio simulado"},
  {title:"Pienso premium para acuarios",sub:"Peces contentos, cristal claro · anuncio simulado"},
];
let bannerIdx=0;
function renderBanner(){
  const el=$("#ad-banner");
  if(window.AcuareandoAds&&AcuareandoAds.isNative()){
    el.hidden=true;
    if(S.adsRemoved||Date.now()<S.bannerClosedUntil) AcuareandoAds.hideBanner().catch(()=>{});
    else AcuareandoAds.showBanner().catch(()=>{});
    return;
  }
  if(S.adsRemoved||Date.now()<S.bannerClosedUntil){ el.hidden=true; return; }
  const ad=AD_CREATIVES[bannerIdx%AD_CREATIVES.length];
  $("#ad-banner-body").innerHTML=`<b>${ad.title}</b><small>${ad.sub}</small>`;
  el.hidden=false;
}
$("#ad-banner-close").addEventListener("click",()=>{
  S.bannerClosedUntil=Date.now()+10*60*1000; save(); renderBanner();
  toast("Banner cerrado un rato. En la app real volvería con calma.");
});
setInterval(()=>{ bannerIdx++; renderBanner(); },45000);

function showRewardedAd(reward,onReward){
  if(window.AcuareandoAds&&AcuareandoAds.isNative()){
    toast("Cargando vídeo… ganas: "+reward.reward);
    AcuareandoAds.showRewarded().then(()=>{
      S.stats.adsWatched++; save(); if(onReward) onReward();
    }).catch(()=>toast("El vídeo no se pudo ver entero. Sin recompensa esta vez."));
    return;
  }
  let left=5;
  openModal(`<h2>${reward.title}</h2>
    <p>Ganas: <b>${reward.reward}</b></p>
    <div class="ad-screen">
      <span class="ad-tag" style="position:static">Publicidad simulada</span>
      <div class="big">${AD_CREATIVES[bannerIdx%AD_CREATIVES.length].title}</div>
      <div>${AD_CREATIVES[bannerIdx%AD_CREATIVES.length].sub}</div>
      <span class="ad-count" id="ad-count">Recompensa en ${left} s</span>
    </div>
    <p><small>En Android aquí irá el vídeo recompensado de AdMob. La recompensa solo se entrega al terminar de verlo.</small></p>`);
  const clock=setInterval(()=>{
    left--;
    const el=$("#ad-count");
    if(!el){ clearInterval(clock); return; }
    if(left>0){ el.textContent="Recompensa en "+left+" s"; return; }
    clearInterval(clock);
    el.textContent="Recompensa ganada";
    S.stats.adsWatched++; save();
    setTimeout(()=>{ closeModal(); if(onReward) onReward(); },650);
  },1000);
}
function maybeShowInterstitial(){
  if(S.adsRemoved) return;
  const now=Date.now();
  if(S.gamesSinceInterstitial<2||now-S.lastInterstitial<4*60*1000) return;
  S.gamesSinceInterstitial=0; S.lastInterstitial=now; S.stats.interstitials++; save();
  if(window.AcuareandoAds&&AcuareandoAds.isNative()){
    AcuareandoAds.showInterstitial().catch(()=>{});
    return;
  }
  let left=3;
  openModal(`<h2>Pausa publicitaria</h2>
    <div class="ad-screen">
      <span class="ad-tag" style="position:static">Publicidad simulada</span>
      <div class="big">${AD_CREATIVES[(bannerIdx+1)%AD_CREATIVES.length].title}</div>
      <div>Solo en pausas naturales, como mucho cada cuatro minutos.</div>
      <span class="ad-count" id="ad-count">Puedes cerrar en ${left} s</span>
    </div>
    <div class="modal-actions"><button class="btn brass" id="ad-close" disabled>Cerrar</button></div>`);
  const clock=setInterval(()=>{
    left--;
    const el=$("#ad-count"), btn=$("#ad-close");
    if(!el){ clearInterval(clock); return; }
    if(left>0) el.textContent="Puedes cerrar en "+left+" s";
    else{ clearInterval(clock); el.textContent="Gracias por la pausa"; if(btn) btn.disabled=false; }
  },1000);
  $("#ad-close").addEventListener("click",closeModal);
}
function claimReward(id){
  const tank=S.tanks[S.sea];
  if(id==="food"){
    if(tank.happy>=100){ toast("Ya están comidos y contentos"); return; }
    showRewardedAd({title:"Escamas de la casa",reward:"Ánimo de "+seaById(S.sea).name+" al 100"},()=>{
      tank.happy=100; save(); renderTank(); toast("Ánimo al 100 sin gastar escamas");
    });
  }else if(id==="cleanfast"){
    if(tank.clean>=100){ toast("El cristal ya está limpio"); return; }
    showRewardedAd({title:"Cristal sin frotar",reward:"Cristal de "+seaById(S.sea).name+" al 100"},()=>{
      tank.clean=100; save(); renderTank(); toast("Cristal limpio sin frotar");
    });
  }else if(id==="egg"){
    const missing=SPECIES.filter(s=>s.oviparous&&!S.unlocked.includes(s.id));
    const pool=missing.length?missing:SPECIES.filter(s=>s.oviparous);
    const sp=pool[Math.floor(Math.random()*pool.length)];
    showRewardedAd({title:"Huevo a la deriva",reward:"Un huevo de "+sp.name.toLowerCase()+" en tu incubadora"},()=>{
      layEgg(sp,true); switchView("eggs"); renderEggs();
      toast("Huevo de "+sp.name.toLowerCase()+" en la incubadora");
    });
  }else if(id==="double"){
    if(!lastRewardCoins){ toast("Primero gana monedas y luego las doblamos"); return; }
    const amount=lastRewardCoins;
    showRewardedAd({title:"La marea devuelve",reward:"+"+amount+" monedas otra vez"},()=>{
      grantCoins(amount,"La marea devuelve."); lastRewardCoins=0;
    });
  }
}

/* ---------------- Avisos ----------------
   Hook para Android: sustituir por notificaciones locales de
   Capacitor (@capacitor/local-notifications) tras pedir permiso,
   respetando categorías, silencio nocturno y tope diario.     */
function scheduleLocalNotification(category,title,body){
  const n=S.notices;
  if(!n.permission||!n[category]) return false;
  const hour=new Date().getHours();
  const from=parseInt(n.quietFrom,10), to=parseInt(n.quietTo,10);
  const quiet=from>to?(hour>=from||hour<to):(hour>=from&&hour<to);
  if(quiet) return false;
  console.info("[Aviso simulado]",category,title,body);
  return true;
}
function buildNotices(){
  const out=[], tank=S.tanks[S.sea];
  const ready=S.eggs.filter(e=>e.hatchAt<=Date.now());
  const soon=S.eggs.filter(e=>e.hatchAt>Date.now()&&e.hatchAt-Date.now()<5*60*1000);
  if(S.notices.eggs&&ready.length) out.push({cat:"eggs",text:"Ya nació tu pez: entra a verlo nadar.",when:"ahora"});
  if(S.notices.eggs&&soon.length) out.push({cat:"eggs",text:"Tu huevo se mueve… falta poco para que nazca.",when:"pronto"});
  if(S.notices.hungry&&tank.happy<45) out.push({cat:"hungry",text:"Tus peces de "+seaById(S.sea).name+" tienen hambre.",when:"hoy"});
  if(S.notices.dirty&&tank.clean<45) out.push({cat:"dirty",text:"El cristal está sucio: toca frotar la esponja.",when:"hoy"});
  if(S.notices.challenge&&!(S.daily.date===todayStr()&&S.daily.challengeDone))
    out.push({cat:"challenge",text:"Reto de hoy listo: 12 burbujas y 60 monedas extra.",when:"hoy"});
  if(S.notices.mareando) out.push({cat:"mareando",text:"Buena marea esta tarde: si pescas, tu captura entra dorada.",when:"tarde"});
  return out.slice(0,S.notices.cap);
}
const NOTICE_CATS=[
  ["eggs","Huevos por eclosionar","«Tu huevo se mueve…»"],
  ["hungry","Peces con hambre","Cuando el ánimo baje"],
  ["dirty","Cristal sucio","Para que el agua no se enturbie"],
  ["challenge","Reto de hoy","Una vez al día, sin insistir"],
  ["rare","Pez raro de visita","Solo cuando de verdad aparezca"],
  ["streak","Racha diaria","Para no perder tu racha"],
  ["mareando","Mareando y mareas","Buena marea, captura dorada"],
];
function renderMore(){
  const notices=buildNotices();
  $("#notices-box").innerHTML=`<div class="paper" style="margin-bottom:10px">
    <h3>Avisos para volver</h3>
    <p>Motivos para entrar, sin convertirse en spam. En Android pedirán permiso; sin permiso no se envía nada.</p>
    ${notices.length?notices.map(n=>`<div class="notice-item"><span>${n.text}</span><span class="when">${n.when}</span></div>`).join("")
      :`<p><b>Sin avisos pendientes.</b> Todo tranquilo en el acuario.</p>`}
    <div class="switch-row"><div class="txt"><b>Permitir avisos</b>
      <small>${S.notices.permission?"Permiso simulado concedido":"Permiso simulado sin conceder"}</small></div>
      <button class="switch ${S.notices.permission?"on":""}" data-notice="permission" aria-label="Permitir avisos"></button></div>
    ${NOTICE_CATS.map(([id,name,sub])=>`<div class="switch-row">
      <div class="txt"><b>${name}</b><small>${sub}</small></div>
      <button class="switch ${S.notices[id]?"on":""}" data-notice="${id}" aria-label="${name}"></button></div>`).join("")}
    <div class="switch-row"><div class="txt"><b>Silencio nocturno</b><small>Sin avisos mientras duermes</small></div>
      <input type="time" id="quiet-from" value="${S.notices.quietFrom}">
      <input type="time" id="quiet-to" value="${S.notices.quietTo}"></div>
    <div class="switch-row"><div class="txt"><b>Tope diario</b><small>Máximo de avisos al día</small></div>
      <select id="notice-cap">${[2,4,6,8].map(n=>`<option ${S.notices.cap===n?"selected":""}>${n}</option>`).join("")}</select></div>
  </div>`;
  $$("#notices-box [data-notice]").forEach(sw=>sw.addEventListener("click",()=>{
    const key=sw.dataset.notice;
    S.notices[key]=!S.notices[key]; save(); renderMore(); renderHud();
    if(key==="permission"&&S.notices.permission)
      toast("Avisos activados (simulado). En Android se pedirá permiso real.");
  }));
  $("#quiet-from").addEventListener("change",e=>{S.notices.quietFrom=e.target.value;save();});
  $("#quiet-to").addEventListener("change",e=>{S.notices.quietTo=e.target.value;save();});
  $("#notice-cap").addEventListener("change",e=>{S.notices.cap=+e.target.value;save();renderMore();renderHud();});

  $("#ads-box").innerHTML=`<div class="paper">
    <h3>Publicidad en su sitio</h3>
    <p>Un trato justo: vídeos solo cuando tú los pides, con la recompensa escrita antes.</p>
    <div class="ad-rule"><span class="n">1</span><span><b>Banner discreto</b> bajo el marcador, sin tapar la pecera ni aparecer en minijuegos. Se puede cerrar un rato.</span></div>
    <div class="ad-rule"><span class="n">2</span><span><b>Vídeos recompensados voluntarios</b>: comida, limpieza, huevos, doblar monedas, descuentos y acelerar incubaciones.</span></div>
    <div class="ad-rule"><span class="n">3</span><span><b>Intersticial con límite</b>: solo al salir de una partida terminada, tras dos partidas y como mucho cada cuatro minutos.</span></div>
    <div class="kv"><span>Vídeos vistos</span><b>${S.stats.adsWatched}</b></div>
    <div class="kv"><span>Pausas publicitarias</span><b>${S.stats.interstitials}</b></div>
    <div class="modal-actions">
      ${S.adsRemoved?`<button class="btn" id="ads-restore">Reactivar anuncios (simulación)</button>
                      <span class="owned-tag">Sin banner ni pausas</span>`
                    :`<button class="btn brass" id="ads-remove">Quitar banner y pausas · 0,00 € simulado</button>`}
    </div>
    <p><small>En la app Android los anuncios serán de AdMob, con consentimiento europeo. Aquí todo es simulación: no se cobra ni se envía nada.</small></p>
  </div>`;
  const rm=$("#ads-remove"), rs=$("#ads-restore");
  if(rm) rm.addEventListener("click",()=>{
    S.adsRemoved=true; save(); renderBanner(); renderMore();
    toast("Compra simulada: sin banner ni pausas. Los vídeos voluntarios se quedan.");
  });
  if(rs) rs.addEventListener("click",()=>{
    S.adsRemoved=false; S.bannerClosedUntil=0; save(); renderBanner(); renderMore();
  });
}

/* ---------------- Modal y navegación ---------------- */
function openModal(html){
  $("#modal-body").innerHTML=html;
  $("#modal-backdrop").hidden=false;
}
function closeModal(){ $("#modal-backdrop").hidden=true; $("#modal-body").innerHTML=""; }
$("#modal-close").addEventListener("click",closeModal);
$("#modal-backdrop").addEventListener("click",e=>{ if(e.target.id==="modal-backdrop") closeModal(); });

function switchView(name){
  $$(".view").forEach(v=>v.classList.toggle("active",v.id==="view-"+name));
  $$("#tabbar .tab").forEach(t=>t.classList.toggle("active",t.dataset.view===name));
  tankVisible = name==="tank";
  if(name==="tank"){ resizeTank(); renderTank(); }
  if(name==="collection") renderCollection();
  if(name==="games") renderGames();
  if(name==="eggs") renderEggs();
  if(name==="more") renderMore();
  window.scrollTo(0,0);
}
$$("#tabbar .tab").forEach(t=>t.addEventListener("click",()=>switchView(t.dataset.view)));
$("#bell").addEventListener("click",()=>switchView("more"));
$("#level-pill").addEventListener("click",()=>{
  openModal(`<h2>Nivel ${S.level}</h2>
    <p>Experiencia: <b>${S.xp} / ${xpForLevel(S.level)}</b>. Subes cuidando, jugando, incubando y desbloqueando especies.</p>
    ${SEAS.map(s=>`<div class="kv"><span>${s.name}</span><b>${seaUnlocked(s)?"Abierto":"Nivel "+s.unlockLevel}</b></div>`).join("")}`);
});

/* ---------------- Reloj del juego: desgaste y cuentas atrás ---------------- */
setInterval(()=>{
  // El ánimo y el cristal bajan despacio para dar motivos de volver
  Object.values(S.tanks).forEach(t=>{
    t.happy=clamp(t.happy-0.12,5,100);
    t.clean=clamp(t.clean-0.09,5,100);
  });
  save();
  if(tankVisible){
    const tank=S.tanks[S.sea];
    $("#meter-happy").style.width=tank.happy+"%";
    $("#meter-clean").style.width=tank.clean+"%";
  }
  // Cuentas atrás de huevos sin repintar todo
  $$("#eggs-list [data-count]").forEach(el=>{
    const egg=S.eggs.find(e=>e.id===el.dataset.count);
    if(egg) el.textContent=fmtCountdown(egg.hatchAt-Date.now());
  });
  if(S.eggs.some(e=>e.hatchAt<=Date.now())) renderHud();
},5000);

/* ---------------- Arranque ---------------- */
resizeTank();
renderHud();
renderSeas();
renderTank();
renderBanner();
requestAnimationFrame(tankLoop);
