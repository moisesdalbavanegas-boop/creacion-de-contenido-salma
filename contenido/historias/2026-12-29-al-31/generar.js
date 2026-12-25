// Historias 29, 30 y 31 dic (sin fotos del local). Uso (raíz del repo): node contenido/historias/2026-12-29-al-31/generar.js
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const JS=fs.readFileSync('mascota/svg/salmita.js','utf8');
const FONT='<link href="https://fonts.googleapis.com/css2?family=Caveat:wght@700&family=Lilita+One&family=Playfair+Display:ital,wght@0,900;1,800&family=Poppins:wght@500;600;700&display=swap" rel="stylesheet">';
const base=`*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;font-family:Poppins;position:relative}body>div,body>h1,body>svg{position:absolute}.m svg{width:100%;display:block}`;
const pie=(c)=>`<div style="top:1640px;left:60px;right:60px;text-align:center;font-weight:600;font-size:38px;line-height:1.45;color:${c}">Galería Popular, locales G135 y G136<br>WhatsApp 315 835 5822</div>`;
const P={
'2026-12-29-estrena-aroma':['guiño',`body{background:#0F1B3D;color:#FAF0DE}
h1{top:230px;left:60px;right:60px;text-align:center;font:900 112px/1.08 'Playfair Display'}h1 i{color:#E9B26B}
.c{top:760px;left:90px;right:90px;background:#E9B26B;color:#4A1420;border-radius:44px;padding:50px 30px;text-align:center;font:400 96px/1.1 'Lilita One'}
.m{width:300px;left:390px;top:1090px;transform:rotate(-4deg)}`,
`<h1>Pa' estrenar aroma <i>el 31</i></h1><div class="c">Perfumes desde<br>$6.000</div>
<div style="top:1535px;width:100%;text-align:center;font-size:44px;font-weight:600">Ven y huele cuál es el tuyo</div>${pie('#F3D6A0')}<div class="m"></div>`],
'2026-12-30-horario':['sorprendida',`body{background:#BFE3D3;color:#0B0806}
h1{top:215px;left:60px;right:60px;text-align:center;font:400 124px/1.04 'Lilita One';color:#7A1E2C}
.b{top:720px;left:90px;right:90px;text-align:center;background:#7A1E2C;color:#FAF0DE;border-radius:36px;padding:40px 20px;font:400 80px/1.12 'Lilita One'}
.m{width:270px;left:715px;top:1010px;transform:rotate(6deg)}`,
`<h1>Hoy y mañana<br>abrimos</h1><div class="b">De 8 a. m.<br>a 7 p. m.</div>
<div style="top:1080px;left:80px;right:300px;font-size:44px;font-weight:600;line-height:1.35">Todavía llegas a estrenar aroma.</div>${pie('#0B0806')}<div class="m"></div>`],
'2026-12-31-ultimo-dia':['guiño',`body{background:#7A1E2C;color:#FAF0DE}
h1{top:215px;left:60px;right:60px;text-align:center;font:400 128px/1.02 'Lilita One'}
.b{top:860px;left:90px;right:90px;text-align:center;background:#FFD23F;color:#7A1E2C;border-radius:36px;padding:36px 20px;font:400 76px/1.1 'Lilita One'}
.s{top:1190px;left:80px;right:80px;text-align:center;font-size:46px;font-weight:600;line-height:1.4}
.m{width:200px;left:440px;top:1350px}`,
`<h1>¡Último día<br>del año!</h1><div class="b">Hoy abrimos de<br>8 a. m. a 7 p. m.</div>
<div class="s">Estrena aroma pa' esta noche.<br>Volvemos el 5 de enero.</div>${pie('#F3D6A0')}<div class="m"></div>`]};
(async()=>{const b=await chromium.launch();
for(const [n,[e,css,html]] of Object.entries(P)){const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.setContent(`<!doctype html><meta charset=utf-8>${FONT}<style>${base}${css}</style><body>${html}<script>{${JS};const m=document.querySelector('.m');if(m)m.innerHTML=salmita('${e}')}</script>`,{waitUntil:'networkidle'});
await p.evaluate(()=>document.fonts.ready);
console.log(n,await p.evaluate(()=>[document.fonts.check('20px "Lilita One"'),document.querySelector('.m')?.getBoundingClientRect().height]));
await p.screenshot({path:path.join(__dirname,n+'.png')})}
await b.close()})();
