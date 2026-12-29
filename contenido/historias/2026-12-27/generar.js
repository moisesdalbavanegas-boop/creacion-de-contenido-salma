// Historia 27-dic, 2 p. m. Uso (raíz del repo): node contenido/historias/2026-12-27/generar.js
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const JS=fs.readFileSync('mascota/svg/salmita.js','utf8');
const FONT='<link href="https://fonts.googleapis.com/css2?family=Lilita+One&family=Poppins:wght@600;700&display=swap" rel="stylesheet">';
// frasco sencillo: x, base y, ancho, alto, color del líquido, tapa
const f=(x,y,w,h,c,t,r=16)=>`<g transform="translate(${x} ${y-h})"><rect x="${w*.32}" y="-52" width="${w*.36}" height="40" rx="6" fill="${t}"/><rect x="${w*.4}" y="-14" width="${w*.2}" height="16" fill="#5B2A12"/><rect width="${w}" height="${h}" rx="${r}" fill="#FFF8EA"/><rect x="10" y="${h*.28}" width="${w-20}" height="${h*.72-10}" rx="${Math.max(r-8,4)}" fill="${c}"/><rect x="${w*.24}" y="${h*.5}" width="${w*.52}" height="${h*.22}" rx="4" fill="#FFF8EA"/></g>`;
const html=`<!doctype html><meta charset=utf-8>${FONT}<style>
*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;position:relative;background:#FFB14A;color:#4A1D0B;font-family:Poppins}
body>div,body>h1,body>svg{position:absolute}
h1{top:235px;left:60px;right:60px;text-align:center;font:400 116px/1.04 'Lilita One'}h1 b{font-weight:400;color:#0E5E63}
.t{left:0;top:640px}
.m{width:240px;left:100px;top:1400px;transform:rotate(-4deg)}.m svg{width:100%;display:block}
.c{top:1425px;left:390px;right:60px;font-weight:700;font-size:46px;line-height:1.32}
.p{top:1690px;left:390px;right:60px;font-weight:600;font-size:34px;line-height:1.4}
</style><body><h1>¿Un perfume pa’ todo o <b>uno pa’ cada salida?</b></h1>
<svg class="t" width="1080" height="500" viewBox="0 0 1080 500">
<rect x="80" y="400" width="300" height="26" rx="8" fill="#8A4218"/><rect x="440" y="400" width="560" height="26" rx="8" fill="#8A4218"/>
${f(150,400,160,230,'#D9A35E','#4A1D0B',22)}
${f(465,400,110,170,'#C22B3A','#4A1D0B')}${f(595,400,90,240,'#0E7C82','#D9A35E',12)}${f(705,400,130,150,'#7A3FA0','#4A1D0B',34)}${f(855,400,110,205,'#E8729A','#D9A35E')}
</svg>
<div class="m"></div><div class="c">Vota y te recomiendo<br>el que te falta,<br>desde $6.000.</div>
<div class="p">Galería Popular, G135 y G136<br>WhatsApp 315 835 5822</div>
<script>{${JS};document.querySelector('.m').innerHTML=salmita('pensativa')}</script>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.setContent(html,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
console.log(await p.evaluate(()=>[document.fonts.check('20px "Lilita One"'),document.querySelector('.m').getBoundingClientRect().height]));
await p.screenshot({path:path.join(__dirname,'2026-12-27-uno-o-varios.png')});await b.close()})();
