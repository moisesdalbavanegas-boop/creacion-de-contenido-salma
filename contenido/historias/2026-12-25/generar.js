// Historia 25-dic (local cerrado). Uso (raíz del repo): node contenido/historias/2026-12-25/generar.js
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const JS=fs.readFileSync('mascota/svg/salmita.js','utf8');
const FONT='<link href="https://fonts.googleapis.com/css2?family=Lilita+One&family=Poppins:wght@600;700&display=swap" rel="stylesheet">';
const html=`<!doctype html><meta charset=utf-8>${FONT}<style>
*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;position:relative;background:#FF9E7A;color:#4A1420;font-family:Poppins;text-align:center}
body>div,body>h1{position:absolute}
.sol{width:1500px;height:1500px;border-radius:50%;background:#FFD27A;left:-210px;top:900px}
h1{top:225px;left:50px;right:50px;font:400 116px/1.02 'Lilita One'}
.g{border-radius:60px;padding:34px 44px;font:400 70px/1.08 'Lilita One'}
.a{top:590px;left:70px;width:690px;background:#FFF6E6;border-bottom-left-radius:8px;transform:rotate(-2deg)}
.b{top:850px;right:70px;width:690px;background:#7A1E2C;color:#FFF6E6;border-bottom-right-radius:8px;transform:rotate(2deg)}
.m{width:240px;left:105px;top:1395px;transform:rotate(-4deg)}.m svg{width:100%;display:block}
.c{top:1430px;left:390px;right:70px;text-align:left;font-weight:700;font-size:46px;line-height:1.32}
.p{top:1690px;left:390px;right:70px;text-align:left;font-weight:600;font-size:34px;line-height:1.4}
</style><body><div class="sol"></div><h1>¿A qué huele tu 25 de diciembre?</h1>
<div class="g a">A pastel recalentado</div><div class="g b">Al perfume<br>de anoche</div>
<div class="m"></div><div class="c">Hoy descansamos.<br>Mañana te espero<br>desde las 8&nbsp;a.&nbsp;m.</div>
<div class="p">Galería Popular, G135 y G136<br>WhatsApp 315 835 5822</div>
<script>{${JS};document.querySelector('.m').innerHTML=salmita('feliz')}</script>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.setContent(html,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
console.log(await p.evaluate(()=>[document.fonts.check('20px "Lilita One"'),document.querySelector('.m').getBoundingClientRect().height]));
await p.screenshot({path:path.join(__dirname,'2026-12-25-a-que-huele-tu-25.png')});await b.close()})();
