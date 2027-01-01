// Historia 30-dic, 2 p. m. Uso (raíz del repo): node contenido/historias/2026-12-30/generar.js
// Saca 2 imágenes: la de Instagram (con espacio pa' la encuesta) y la del estado de WhatsApp (con las respuestas escritas).
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const JS=fs.readFileSync('mascota/svg/salmita.js','utf8');
const FONT='<link href="https://fonts.googleapis.com/css2?family=Lilita+One&family=Poppins:wght@600;700&display=swap" rel="stylesheet">';
const chispa=(x,y,r,c)=>Array.from({length:12},(_,i)=>{const a=i*Math.PI/6,f=i%2?.75:1;return `<path d="M${x+r*.35*Math.cos(a)} ${y+r*.35*Math.sin(a)}L${x+r*f*Math.cos(a)} ${y+r*f*Math.sin(a)}" stroke="${c}" stroke-width="8" stroke-linecap="round"/>`}).join('');
const abrazo=`<svg viewBox="0 0 900 480"><defs><clipPath id="k"><rect width="900" height="480"/></clipPath></defs><g clip-path="url(#k)">
${chispa(120,130,95,'#FFB627')}${chispa(785,110,85,'#FF7A59')}${chispa(760,330,55,'#8FE3FF')}${chispa(140,350,50,'#8FE3FF')}
<path d="M300 440V320q0-90 90-90h50q70 0 70 90v155H335q-35 0-35-35z" fill="#FF7A59"/>
<path d="M430 475V310q0-95 85-95h40q95 0 95 95v130q0 35-35 35z" fill="#FFF4DC"/>
<path d="M330 150q-34 120 6 190q56 0 84-60z" fill="#3A1D14"/>
<rect x="388" y="190" width="46" height="70" rx="20" fill="#C98456"/><rect x="512" y="170" width="52" height="70" rx="22" fill="#8A5233"/>
<circle cx="410" cy="150" r="70" fill="#C98456"/>
<path d="M338 160q-10-90 74-92q56 0 66 46q-60 6-92-14q-10 44-48 60z" fill="#3A1D14"/>
<circle cx="535" cy="125" r="72" fill="#8A5233"/>
<path d="M466 104q8-62 72-60q74 2 72 76l-8 26q-14-12-14-42q-60 10-122 0z" fill="#20130E"/>
<circle cx="600" cy="136" r="15" fill="#8A5233"/>
<g fill="none" stroke="#20130E" stroke-width="7" stroke-linecap="round"><path d="M398 156q12-14 24 0M440 152q9-12 18 0M492 130q11-14 22 0M542 130q12-14 24 0"/><path d="M412 184q16 16 34 2M506 160q20 20 42 0"/></g>
<path d="M590 285Q520 372 352 352" stroke="#EBD9B0" stroke-width="58" stroke-linecap="round" fill="none"/><circle cx="342" cy="350" r="31" fill="#8A5233"/>
<path d="M345 280Q430 262 560 236" stroke="#E45F3F" stroke-width="50" stroke-linecap="round" fill="none"/><circle cx="574" cy="234" r="28" fill="#C98456"/>
</g></svg>`;
const pagina=ig=>`<!doctype html><meta charset=utf-8>${FONT}<style>
*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;position:relative;background:#2340C7;color:#FFF4DC;font-family:Poppins}
body>div,body>h1{position:absolute}
h1{top:235px;left:40px;right:40px;text-align:center;font:400 98px/1.08 'Lilita One'}h1 b{font-weight:400;color:#FFB627}
.a{top:${ig?475:500}px;left:${ig?160:90}px;width:${ig?760:900}px}.a svg{display:block;width:100%}
.o{top:1000px;left:90px;right:90px;display:grid;grid-template-columns:1fr 1fr;gap:26px}
.o div{background:#FFF4DC;color:#1B2C86;border-radius:60px;text-align:center;font:400 46px/1 'Lilita One';padding:36px 10px}
.m{width:230px;left:90px;top:1410px;transform:rotate(-4deg)}.m svg{width:100%;display:block}
.c{top:1405px;left:370px;right:40px;font-weight:700;font-size:44px;line-height:1.32}
.p{top:1690px;left:370px;right:50px;font-weight:600;font-size:34px;line-height:1.4}
</style><body><h1>¿Quién te da el primer<br><b>abrazo a las 12?</b></h1>
<div class="a">${abrazo}</div>${ig?'':`<div class="o">${['Mi mamá','Mi pareja','Mis hijos','El que esté al lado'].map(t=>`<div>${t}</div>`).join('')}</div>`}
<div class="m"></div><div class="c">Que te abrace y te pregunte<br>qué perfume es ese.<br>Desde $6.000, hoy y<br>mañana hasta las 7 p. m.</div>
<div class="p">Galería Popular, G135 y G136<br>WhatsApp 315 835 5822</div>
<script>{${JS};document.querySelector('.m').innerHTML=salmita('emocionada')}</script>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const [ig,n] of [[true,'2026-12-30-abrazo-instagram.png'],[false,'2026-12-30-abrazo-whatsapp.png']]){
await p.setContent(pagina(ig),{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
console.log(n,await p.evaluate(()=>[document.fonts.check('20px "Lilita One"'),document.querySelector('.m').getBoundingClientRect().height]));
await p.screenshot({path:path.join(__dirname,n)});}await b.close()})();
