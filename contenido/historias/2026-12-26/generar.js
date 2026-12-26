// Historia 26-dic, 2 p. m. Uso (raíz del repo): node contenido/historias/2026-12-26/generar.js
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const JS=fs.readFileSync('mascota/svg/salmita.js','utf8');
const FONT='<link href="https://fonts.googleapis.com/css2?family=Lilita+One&family=Poppins:wght@600;700&display=swap" rel="stylesheet">';
const D='M60 0H200V250Q200 290 240 312L330 362Q380 392 358 440Q338 484 280 476L130 452Q60 440 60 360Z';
const media=(id,x,rot,c1,c2)=>`<g transform="translate(${x} 42) rotate(${rot} 130 0) scale(.86)"><clipPath id="${id}"><path d="${D}"/></clipPath>
<g clip-path="url(#${id})"><rect width="400" height="500" fill="${c1}"/>${[90,170,250].map(y=>`<rect y="${y}" width="400" height="38" fill="${c2}"/>`).join('')}<rect width="400" height="58" fill="#FFF6E6"/><circle cx="360" cy="440" r="85" fill="${c2}"/><circle cx="75" cy="430" r="70" fill="${c2}"/></g>
<rect x="116" y="-34" width="28" height="78" rx="8" fill="#C98B4B"/></g>`;
const html=`<!doctype html><meta charset=utf-8>${FONT}<style>
*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;position:relative;background:#C9B6F2;color:#2E1650;font-family:Poppins}
body>div,body>h1,body>svg{position:absolute}
h1{top:225px;left:50px;right:50px;text-align:center;font:400 118px/1.03 'Lilita One'}h1 b{font-weight:400;color:#C22B3A}
.t{left:0;top:625px}
.m{width:240px;left:100px;top:1400px;transform:rotate(-4deg)}.m svg{width:100%;display:block}
.c{top:1425px;left:390px;right:60px;font-weight:700;font-size:46px;line-height:1.32}
.p{top:1690px;left:390px;right:60px;font-weight:600;font-size:34px;line-height:1.4}
</style><body><h1>¿Te regalaron perfume o te tocaron <b>medias?</b></h1>
<svg class="t" width="1080" height="560" viewBox="0 0 1080 560"><path d="M-10 30Q540 75 1090 30" fill="none" stroke="#2E1650" stroke-width="7"/>${media('a',150,3,'#C22B3A','#FFC94D')}${media('b',600,-3,'#1F7A5C','#FFF6E6')}</svg>
<div class="m"></div><div class="c">Si fueron medias, ven<br>por el tuyo desde $6.000.<br>Hoy hasta las 6&nbsp;p.&nbsp;m.</div>
<div class="p">Galería Popular, G135 y G136<br>WhatsApp 315 835 5822</div>
<script>{${JS};document.querySelector('.m').innerHTML=salmita('guiño')}</script>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.setContent(html,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
console.log(await p.evaluate(()=>[document.fonts.check('20px "Lilita One"'),document.querySelector('.m').getBoundingClientRect().height]));
await p.screenshot({path:path.join(__dirname,'2026-12-26-perfume-o-medias.png')});await b.close()})();
