// Historia 31-dic, 2 p. m. Uso (raíz del repo): node contenido/historias/2026-12-31/generar.js
// Saca 3 imágenes: Instagram con espacio pa' la encuesta, estado de WhatsApp y -dm (Instagram sin encuesta, pide responder por mensaje: Meta en el computador no tiene encuesta).
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const JS=fs.readFileSync('mascota/svg/salmita.js','utf8');
const FONT='<link href="https://fonts.googleapis.com/css2?family=Lilita+One&family=Poppins:wght@600;700&display=swap" rel="stylesheet">';
const uva=(x,y)=>`<circle cx="${x}" cy="${y}" r="25" fill="#7FB069"/><circle cx="${x-8}" cy="${y-9}" r="6" fill="#C5E3AE"/>`;
// Camisa colgada, zapatos, uvas y el hueco punteado del perfume que falta
const pinta=`<svg viewBox="0 0 900 460">
<path d="M20 40H880" stroke="#D9A35E" stroke-width="14" stroke-linecap="round"/>
<path d="M175 92V74q0-14 13-18 15-6 15-22 0-18-19-18-17 0-19 16" stroke="#F3D6A0" stroke-width="8" fill="none" stroke-linecap="round"/>
<path d="M130 98L175 84L220 98L302 146L264 214L234 196V400H116V196L86 214L48 146Z" fill="#FFF4DC" stroke="#FFF4DC" stroke-width="10" stroke-linejoin="round"/>
<path d="M130 98L175 142L220 98L175 84Z" fill="#E4CFA0"/><path d="M175 142V398" stroke="#CDB37E" stroke-width="5"/>
${[190,245,300,355].map(y=>`<circle cx="188" cy="${y}" r="6" fill="#B48A4A"/>`).join('')}
<g fill="#A8552F"><path d="M350 330q34 14 62-16q18 44 84 56q26 6 26 34H350z"/><path d="M350 404h172v16H350z" fill="#F3D6A0"/></g>
<path d="M432 330l18-14M450 346l18-14" stroke="#F3D6A0" stroke-width="7" stroke-linecap="round"/>
<path d="M436 122q6-34 34-44" stroke="#8A5A2B" stroke-width="9" fill="none" stroke-linecap="round"/>
<path d="M440 104q-42-34-66-6q26 32 66 6z" fill="#4F8A46"/>
${[[390,140],[436,136],[482,140],[412,180],[460,180],[436,222]].map(a=>uva(...a)).join('')}
<g fill="none" stroke="#FFD23F" stroke-width="9" stroke-dasharray="20 17" stroke-linecap="round"><rect x="610" y="190" width="230" height="230" rx="40"/><path d="M676 184V140H774V184"/><rect x="694" y="84" width="62" height="52" rx="10"/></g>
<text x="725" y="358" text-anchor="middle" font-family="Lilita One" font-size="150" fill="#FFD23F">?</text></svg>`;
const pagina=(ig,dm)=>`<!doctype html><meta charset=utf-8>${FONT}<style>
*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;position:relative;background:#14342B;color:#FFF4DC;font-family:Poppins}
body>div,body>h1{position:absolute}
h1{top:240px;left:40px;right:40px;text-align:center;font:400 108px/1.08 'Lilita One'}h1 b{font-weight:400;color:#FFD23F}
.a{top:520px;left:110px;width:860px}.a svg{display:block;width:100%}
.o{top:1040px;left:90px;right:90px;display:grid;grid-template-columns:1fr 1fr;gap:26px}
.o div{background:#FFF4DC;color:#14342B;border-radius:60px;text-align:center;font:400 46px/1 'Lilita One';padding:36px 10px}
.r{top:985px;left:60px;right:60px;text-align:center;font-weight:700;font-size:44px;color:#FFD23F}
.dm .o{top:1075px}
.m{width:230px;left:90px;top:1410px;transform:rotate(-4deg)}.m svg{width:100%;display:block}
.c{top:1415px;left:370px;right:40px;font-weight:700;font-size:44px;line-height:1.32}
.p{top:1690px;left:370px;right:50px;font-weight:600;font-size:34px;line-height:1.4}
</style><body class="${dm?'dm':''}"><h1>¿Qué te falta<br><b>pa' esta noche?</b></h1>
<div class="a">${pinta}</div>${ig?'':`<div class="o">${['La pinta','El perfume','Las uvas','¡Todo!'].map(t=>`<div>${t}</div>`).join('')}</div>`}${dm?'<div class="r">Respóndeme por mensaje:</div>':''}
<div class="m"></div><div class="c">Si es el perfume,<br>lo resuelves hoy desde<br>$6.000. Abrimos hasta<br>las 7 p. m.</div>
<div class="p">Galería Popular, G135 y G136<br>WhatsApp 315 835 5822</div>
<script>{${JS};document.querySelector('.m').innerHTML=salmita('guino')}</script>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const [ig,n,dm] of [[true,'2026-12-31-que-te-falta-instagram.png'],[false,'2026-12-31-que-te-falta-whatsapp.png'],[false,'2026-12-31-que-te-falta-instagram-dm.png',true]]){
await p.setContent(pagina(ig,dm),{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
console.log(n,await p.evaluate(()=>[document.fonts.check('20px "Lilita One"'),document.querySelector('.m').getBoundingClientRect().height]));
await p.screenshot({path:path.join(__dirname,n)});}await b.close()})();
