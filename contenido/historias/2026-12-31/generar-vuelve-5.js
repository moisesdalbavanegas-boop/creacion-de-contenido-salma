// Historia "Feliz año, volvemos el 5 de enero". Uso (raíz del repo): node contenido/historias/2026-12-31/generar-vuelve-5.js
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const JS=fs.readFileSync('mascota/svg/salmita.js','utf8');
const FONT='<link href="https://fonts.googleapis.com/css2?family=Lilita+One&family=Poppins:wght@600;700&display=swap" rel="stylesheet">';
const chispa=(x,y,r,c)=>Array.from({length:12},(_,i)=>{const a=i*Math.PI/6,f=i%2?.75:1;return `<path d="M${x+r*.35*Math.cos(a)} ${y+r*.35*Math.sin(a)}L${x+r*f*Math.cos(a)} ${y+r*f*Math.sin(a)}" stroke="${c}" stroke-width="8" stroke-linecap="round"/>`}).join('');
const fuegos=`<svg viewBox="0 0 900 360">${chispa(150,120,100,'#FFD23F')}${chispa(450,180,120,'#FF7A59')}${chispa(750,110,90,'#8FE3FF')}${chispa(300,300,45,'#F3D6A0')}${chispa(620,300,50,'#FFD23F')}</svg>`;
const html=`<!doctype html><meta charset=utf-8>${FONT}<style>
*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;position:relative;background:#7A1E2C;color:#FFF4DC;font-family:Poppins}
body>div,body>h1{position:absolute}
h1{top:250px;left:40px;right:40px;text-align:center;font:400 130px/1.05 'Lilita One'}h1 b{font-weight:400;color:#FFD23F}
.f{top:640px;left:90px;width:900px}.f svg{display:block;width:100%}
.v{top:1060px;left:90px;right:90px;background:#FFD23F;color:#7A1E2C;border-radius:60px;text-align:center;font:400 72px/1.15 'Lilita One';padding:50px 20px}
.g{top:1380px;left:80px;right:80px;text-align:center;font-weight:600;font-size:42px;line-height:1.4}
.m{width:200px;left:440px;top:1530px}.m svg{width:100%;display:block}
.w{top:1830px;left:0;right:0;text-align:center;font-weight:700;font-size:34px;color:#F3D6A0}
</style><body><h1>¡Feliz<br><b>año nuevo!</b></h1><div class="f">${fuegos}</div>
<div class="v">Volvemos el<br>martes 5 de enero</div>
<div class="g">Gracias por escogernos este 2026.<br>Escríbenos y te respondemos al regresar.</div>
<div class="m"></div><div class="w">WhatsApp 315 835 5822</div>
<script>{${JS};document.querySelector('.m').innerHTML=salmita('celebrando')}</script>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.setContent(html,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
console.log(await p.evaluate(()=>[document.fonts.check('20px "Lilita One"'),document.querySelector('.m').getBoundingClientRect().height]));
await p.screenshot({path:path.join(__dirname,'2026-12-31-feliz-ano-volvemos-5.png')});await b.close()})();
