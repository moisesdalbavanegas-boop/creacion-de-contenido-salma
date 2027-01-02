// Historia 2-ene-2027, 2 p. m. Uso (raíz del repo): node contenido/historias/2027-01-02/generar.js
// Saca 2 imágenes: Instagram con espacio pa' la encuesta, y una con las respuestas escritas (estado de WhatsApp o Instagram desde el computador).
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const JS=fs.readFileSync('mascota/svg/salmita.js','utf8');
const FONT='<link href="https://fonts.googleapis.com/css2?family=Lilita+One&family=Poppins:wght@600;700&display=swap" rel="stylesheet">';
// Salmita metida en una bañera y un frasco de perfume que hace de ducha
const gotas=[[395,150],[450,165],[505,150],[372,205],[425,220],[480,222],[532,205],[350,262],[555,262],[330,318],[578,318]];
const ducha=`<svg viewBox="0 0 900 560"><path d="M735 560V60q0-36-36-36H470" fill="none" stroke="#5B2A4A" stroke-width="18" stroke-linecap="round"/>
<g transform="translate(450 20)"><rect x="-92" y="-4" width="184" height="72" rx="26" fill="#F26B3A"/><rect x="-66" y="12" width="132" height="38" rx="14" fill="#FFC9A8"/><text y="41" text-anchor="middle" font-family="Lilita One" font-size="27" fill="#5B2A4A">PERFUME</text><rect x="-34" y="68" width="68" height="20" rx="6" fill="#5B2A4A"/></g>
${gotas.map(([x,y])=>`<path transform="translate(${x} ${y})" d="M0-15C9-2 12 4 12 9a12 12 0 0 1-24 0C-12 4-9-2 0-15z" fill="#F26B3A"/>`).join('')}</svg>`;
const banera=`<svg viewBox="0 0 900 330"><g fill="#fff">${[[190,70,44],[262,50,54],[345,68,42],[560,66,46],[636,48,56],[712,72,42]].map(c=>`<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}"/>`).join('')}</g>
<path d="M215 285l-22 40M685 285l22 40" stroke="#5B2A4A" stroke-width="22" stroke-linecap="round"/>
<path d="M130 100H770Q762 300 620 300H280Q138 300 130 100z" fill="#5B2A4A"/><rect x="100" y="80" width="700" height="44" rx="22" fill="#7C3F67"/>
<path d="M190 160q12 72 62 96" stroke="#A76A92" stroke-width="12" fill="none" stroke-linecap="round"/></svg>`;
const pagina=resp=>`<!doctype html><meta charset=utf-8>${FONT}<style>
*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;position:relative;background:#BFEBD3;color:#5B2A4A;font-family:Poppins}
body>div,body>h1{position:absolute}svg{display:block;width:100%;overflow:visible}
h1{top:240px;left:40px;right:40px;text-align:center;font:400 108px/1.08 'Lilita One'}h1 b{font-weight:400;color:#C2410C}
.d{top:510px;left:140px;width:800px}.m{width:215px;left:432px;top:715px}.b{top:845px;left:140px;width:800px}
.r{top:1175px;left:60px;right:60px;text-align:center;font-weight:700;font-size:44px;color:#A63A0C}
.o{top:1250px;left:90px;right:90px;display:grid;grid-template-columns:1fr 1fr;gap:24px}
.o div{background:#5B2A4A;color:#FFF4DC;border-radius:60px;text-align:center;font:400 48px/1 'Lilita One';padding:34px 10px}
.c{top:1545px;left:60px;right:60px;text-align:center;font-weight:700;font-size:44px;line-height:1.35}
.p{top:1690px;left:60px;right:60px;text-align:center;font-weight:600;font-size:35px;line-height:1.4}
</style><h1>¿Cuántas atomizadas<br><b>te echas?</b></h1><div class="d">${ducha}</div><div class="m"></div><div class="b">${banera}</div>
${resp?`<div class="r">Respóndeme por mensaje:</div><div class="o">${['1 o 2','3 o 4','5 o más','Me baño'].map(t=>`<div>${t}</div>`).join('')}</div>`:''}
<div class="c">Contesta y te digo si te pasas<br>o te quedas corto.</div>
<div class="p">Salma Perfum, Valledupar. Volvemos el martes 5<br>WhatsApp 315 835 5822</div>
<script>{${JS};document.querySelector('.m').innerHTML=salmita('emocionada')}</script>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const [r,n] of [[false,'2027-01-02-cuantas-atomizadas-instagram.png'],[true,'2027-01-02-cuantas-atomizadas-whatsapp.png']]){
await p.setContent(pagina(r),{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
console.log(n,await p.evaluate(()=>[document.fonts.check('20px "Lilita One"'),document.querySelector('.m').getBoundingClientRect().height]));
await p.screenshot({path:path.join(__dirname,n)});}await b.close()})();
