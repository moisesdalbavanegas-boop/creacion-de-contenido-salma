// Historias 28-dic (Día de los Inocentes): pregunta y respuesta. Uso (raíz del repo): node contenido/historias/2026-12-28/generar.js
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const JS=fs.readFileSync('mascota/svg/salmita.js','utf8');
const FONT='<link href="https://fonts.googleapis.com/css2?family=Lilita+One&family=Poppins:wght@600;700&display=swap" rel="stylesheet">';
// etiqueta de precio colgada; sello = texto de la respuesta
const tag=(c,t,sello)=>`<svg class="t" width="1080" height="560" viewBox="0 0 1080 560"><g transform="rotate(-6 540 280)">
<path d="M300 280 C200 200 150 90 40 60" fill="none" stroke="${t}" stroke-width="8" stroke-linecap="round"/>
<path d="M250 280 L370 130 H880 a30 30 0 0 1 30 30 V400 a30 30 0 0 1 -30 30 H370 Z" fill="${c}"/><circle cx="330" cy="280" r="24" fill="#fff" stroke="${t}" stroke-width="8"/>
<text x="640" y="225" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="44" fill="${t}">Un perfume desde</text>
<text x="640" y="370" text-anchor="middle" font-family="Lilita One" font-size="150" fill="${t}">$6.000</text></g>
${sello?`<g transform="rotate(9 790 450)"><rect x="590" y="395" width="400" height="120" rx="18" fill="#1E7A3C"/><text x="790" y="482" text-anchor="middle" font-family="Lilita One" font-size="84" fill="#fff">${sello}</text></g>`:''}</svg>`;
const pag=o=>`<!doctype html><meta charset=utf-8>${FONT}<style>
*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;position:relative;background:${o.bg};color:${o.tx};font-family:Poppins}
body>div,body>h1,body>svg{position:absolute}
.k{top:215px;left:60px;right:60px;text-align:center;font-weight:700;font-size:40px}
h1{top:290px;left:60px;right:60px;text-align:center;font:400 132px/1.04 'Lilita One'}h1 b{font-weight:400;color:${o.ac}}
.t{left:0;top:${o.ty}px}
.s{top:1190px;left:90px;right:90px;text-align:center;font-weight:700;font-size:46px;line-height:1.35}
.m{width:230px;left:110px;top:1410px;transform:rotate(-4deg)}.m svg{width:100%;display:block}
.c{top:1430px;left:390px;right:60px;font-weight:700;font-size:46px;line-height:1.32}
.p{top:1690px;left:390px;right:60px;font-weight:600;font-size:34px;line-height:1.4}
</style><body><div class="k">${o.k}</div><h1>${o.h}</h1>${tag(o.tc,o.tt,o.sello)}<div class="s">${o.s||''}</div>
<div class="m"></div><div class="c">${o.c}</div><div class="p">Galería Popular, G135 y G136<br>WhatsApp 315 835 5822</div>
<script>{${JS};document.querySelector('.m').innerHTML=salmita('${o.cara}')}</script>`;
const P=[['2026-12-28-1-verdad-o-inocentada.png',{bg:'#2EC4B6',tx:'#0B2B3A',ac:'#FFF6D8',tc:'#FFD84D',tt:'#0B2B3A',ty:590,k:'Hoy es Día de los Inocentes',h:'¿Verdad o <b>inocentada?</b>',cara:'guiño',c:'Vota y en un rato<br>te digo la respuesta.'}],
['2026-12-28-2-es-verdad.png',{bg:'#FFD84D',tx:'#0B2B3A',ac:'#0A6B62',tc:'#2EC4B6',tt:'#0B2B3A',ty:590,sello:'¡VERDAD!',k:'Con tu aroma no jugamos',h:'No era <b>inocentada</b>',s:'Preparado con el aroma<br>que tú escojas.',cara:'celebrando',c:'Ven y lo hueles.<br>Hoy hasta las 6 p. m.'}]];
(async()=>{const b=await chromium.launch();for(const [n,o] of P){const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.setContent(pag(o),{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
console.log(n,await p.evaluate(()=>[document.fonts.check('20px "Lilita One"'),document.querySelector('h1').getBoundingClientRect().bottom,document.querySelector('.m').getBoundingClientRect().bottom]));
await p.screenshot({path:path.join(__dirname,n)});await p.close()}await b.close()})();
