// Historia 29-dic, 2 p. m. Uso (raíz del repo): node contenido/historias/2026-12-29/generar.js
// Saca 2 imágenes: la de Instagram (con espacio pa' la encuesta) y la del estado de WhatsApp (sin espacio vacío).
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const JS=fs.readFileSync('mascota/svg/salmita.js','utf8');
const FONT='<link href="https://fonts.googleapis.com/css2?family=Lilita+One&family=Poppins:wght@600;700&display=swap" rel="stylesheet">';
const uva=(x,y)=>`<circle cx="${x}" cy="${y}" r="19" fill="#6B2C91"/><circle cx="${x-6}" cy="${y-7}" r="5" fill="#B98AD6"/>`;
const dib={
Uvas:`<path d="M100 48q2-22 14-32" stroke="#5B3A1A" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M104 40q34-34 62-10q-26 30-62 10z" fill="#4E9A3B"/>${[[58,66],[92,62],[126,66],[74,96],[108,96],[142,94],[90,126],[124,126],[106,156]].map(a=>uva(...a)).join('')}`,
Maleta:`<path d="M74 52V26h52v26" stroke="#0B3A53" stroke-width="10" fill="none" stroke-linejoin="round"/><rect x="36" y="50" width="128" height="112" rx="16" fill="#1E88B5"/><rect x="58" y="50" width="12" height="112" fill="#0B3A53"/><rect x="130" y="50" width="12" height="112" fill="#0B3A53"/><circle cx="64" cy="170" r="9" fill="#0B3A53"/><circle cx="136" cy="170" r="9" fill="#0B3A53"/><rect x="82" y="86" width="36" height="26" rx="5" fill="#FFD23F"/>`,
Lentejas:`<ellipse cx="100" cy="84" rx="66" ry="24" fill="#8A5A22"/>${[[60,80],[80,72],[102,70],[124,74],[142,82],[72,92],[94,86],[116,90],[134,94],[98,100]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="11" ry="7" fill="#C98B3C"/>`).join('')}<path d="M28 84a72 78 0 0 0 144 0a72 25 0 0 1-144 0z" fill="#E4572E"/><rect x="72" y="156" width="56" height="14" rx="6" fill="#B63C18"/>`,
'Calzón amarillo':`<path d="M26 54h148l-6 44q-42 8-50 56h-36q-8-48-50-56z" fill="#FFD23F" stroke="#C98F00" stroke-width="6" stroke-linejoin="round"/><path d="M26 54h148l-3 18H29z" fill="#F2B705"/><path d="M100 74l-13-8v16zM100 74l13-8v16z" fill="#E4572E"/>`};
const pagina=ig=>`<!doctype html><meta charset=utf-8>${FONT}<style>
*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;position:relative;background:#D81E6A;color:#FFF6E5;font-family:Poppins}
body>div,body>h1{position:absolute}
h1{top:235px;left:60px;right:60px;text-align:center;font:400 124px/1.04 'Lilita One'}h1 b{font-weight:400;color:#FFD23F}
.g{left:60px;right:60px;top:${ig?530:560}px;display:grid;grid-template-columns:repeat(${ig?4:2},1fr);gap:${ig?20:30}px}
.g div{background:#FFF6E5;border-radius:34px;color:#5A0F33;text-align:center;font:400 ${ig?36:52}px/1.05 'Lilita One';padding:${ig?'18px 8px':'20px'};height:${ig?300:375}px;display:flex;flex-direction:column;align-items:center}
.g div:nth-child(odd){transform:rotate(-2deg)}.g div:nth-child(even){transform:rotate(2deg)}
.g span{flex:1;display:flex;align-items:center}
.g svg{width:${ig?180:260}px;display:block}
.m{width:230px;left:90px;top:1410px;transform:rotate(-4deg)}.m svg{width:100%;display:block}
.c{top:1425px;left:370px;right:50px;font-weight:700;font-size:45px;line-height:1.32}
.p{top:1690px;left:370px;right:50px;font-weight:600;font-size:34px;line-height:1.4}
</style><body><h1>¿Cuál es tu agüero <b>pa’ el 31?</b></h1>
<div class="g">${Object.entries(dib).map(([n,d])=>`<div><svg viewBox="0 0 200 184">${d}</svg><span>${n}</span></div>`).join('')}</div>
<div class="m"></div><div class="c">El de Salmita: oler rico<br>en el abrazo de las 12.<br>Perfumes desde $6.000.</div>
<div class="p">Galería Popular, G135 y G136<br>WhatsApp 315 835 5822</div>
<script>{${JS};document.querySelector('.m').innerHTML=salmita('guiño')}</script>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const [ig,n] of [[true,'2026-12-29-aguero-instagram.png'],[false,'2026-12-29-aguero-whatsapp.png']]){
await p.setContent(pagina(ig),{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
console.log(n,await p.evaluate(()=>[document.fonts.check('20px "Lilita One"'),document.querySelector('.m').getBoundingClientRect().height]));
await p.screenshot({path:path.join(__dirname,n)});}await b.close()})();
