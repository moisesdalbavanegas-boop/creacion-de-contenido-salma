// Historia 1-ene-2027, 2 p. m. Uso (raíz del repo): node contenido/historias/2027-01-01/generar.js
// Saca 2 imágenes: Instagram con espacio pa' la encuesta, y una con las respuestas escritas (estado de WhatsApp o Instagram desde el computador).
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const JS=fs.readFileSync('mascota/svg/salmita.js','utf8');
const FONT='<link href="https://fonts.googleapis.com/css2?family=Lilita+One&family=Poppins:wght@600;700&display=swap" rel="stylesheet">';
// El año con un frasco en lugar del cero; del frasco sale una nube con lo que uno pide: plata, amor, viaje y paz
const num=(x,t)=>`<text x="${x}" y="470" text-anchor="middle" font-family="Lilita One" font-size="330" fill="#1F2A5A">${t}</text>`;
const arte=`<svg viewBox="0 0 900 500">
${num(110,'2')}${num(585,'2')}${num(785,'7')}
<g><rect x="242" y="248" width="212" height="222" rx="46" fill="#E8503A"/><rect x="262" y="330" width="172" height="120" rx="28" fill="#FFB199"/><rect x="306" y="212" width="84" height="40" rx="8" fill="#C23B28"/><rect x="316" y="160" width="64" height="52" rx="12" fill="#1F2A5A"/><path d="M268 300q4-28 30-32" stroke="#FFE9DA" stroke-width="9" fill="none" stroke-linecap="round"/></g>
<g fill="#E8503A"><circle cx="412" cy="176" r="6"/><circle cx="436" cy="162" r="7"/><circle cx="438" cy="188" r="6"/><circle cx="464" cy="146" r="8"/><circle cx="468" cy="176" r="7"/></g>
<path d="M530 200a52 52 0 0 1-8-103a66 66 0 0 1 118-34a62 62 0 0 1 104 8a50 50 0 0 1 70 34a48 48 0 0 1-14 95z" fill="#fff"/>
<g transform="translate(552 150)"><circle r="27" fill="#F2B632"/><text y="13" text-anchor="middle" font-family="Lilita One" font-size="38" fill="#7A4E00">$</text></g>
<path transform="translate(630 128)" d="M0 24C-36 0-30-28-12-28Q-3-28 0-18Q3-28 12-28C30-28 36 0 0 24z" fill="#E8503A"/>
<g transform="translate(706 130)" fill="#2F8FD0"><rect x="-26" y="-14" width="52" height="42" rx="8"/><path d="M-11-14v-9q0-6 6-6H5q6 0 6 6v9" fill="none" stroke="#2F8FD0" stroke-width="6"/><path d="M-12-14v42M12-14v42" stroke="#fff" stroke-width="4"/></g>
<g transform="translate(782 158)" fill="none" stroke="#3E9B6E" stroke-width="7" stroke-linecap="round"><path d="M-22 8q11-12 22 0t22 0M-22-10q11-12 22 0t22 0"/></g>
</svg>`;
const pagina=resp=>`<!doctype html><meta charset=utf-8>${FONT}<style>
*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;position:relative;background:#FFDDBF;color:#1F2A5A;font-family:Poppins}
body>div,body>h1{position:absolute}
h1{top:240px;left:40px;right:40px;text-align:center;font:400 104px/1.08 'Lilita One'}h1 b{font-weight:400;color:#C7361F}
.a{top:500px;left:110px;width:860px}.a svg{display:block;width:100%}
.r{top:1010px;left:60px;right:60px;text-align:center;font-weight:700;font-size:44px;color:#C7361F}
.o{top:1095px;left:90px;right:90px;display:grid;grid-template-columns:1fr 1fr;gap:26px}
.o div{background:#1F2A5A;color:#FFF4DC;border-radius:60px;text-align:center;font:400 48px/1 'Lilita One';padding:34px 10px}
.m{width:220px;left:100px;top:1425px;transform:rotate(-4deg)}.m svg{width:100%;display:block}
.c{top:1430px;left:370px;right:40px;font-weight:700;font-size:43px;line-height:1.32}
.p{top:1690px;left:370px;right:50px;font-weight:600;font-size:35px;line-height:1.4}
</style><h1>¿A qué quieres que<br><b>huela tu 2027?</b></h1><div class="a">${arte}</div>
${resp?`<div class="r">Respóndeme por mensaje:</div><div class="o">${['A plata','A amor','A viaje','A paz'].map(t=>`<div>${t}</div>`).join('')}</div>`:''}
<div class="m"></div><div class="c">Hoy descansamos.<br>El martes 5 volvemos<br>y te digo qué aroma<br>va con tu respuesta.</div>
<div class="p">Salma Perfum, Valledupar<br>WhatsApp 315 835 5822</div>
<script>{${JS};document.querySelector('.m').innerHTML=salmita('feliz')}</script>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const [r,n] of [[false,'2027-01-01-huela-tu-2027-instagram.png'],[true,'2027-01-01-huela-tu-2027-whatsapp.png']]){
await p.setContent(pagina(r),{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
console.log(n,await p.evaluate(()=>[document.fonts.check('20px "Lilita One"'),document.querySelector('.m').getBoundingClientRect().height]));
await p.screenshot({path:path.join(__dirname,n)});}await b.close()})();
