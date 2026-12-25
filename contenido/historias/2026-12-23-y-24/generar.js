// Historias 23 y 24 dic (sin fotos del local). Uso (raíz del repo): node contenido/historias/2026-12-23-y-24/generar.js
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const JS=fs.readFileSync('mascota/svg/salmita.js','utf8');
const FONT='<link href="https://fonts.googleapis.com/css2?family=Caveat:wght@700&family=Lilita+One&family=Playfair+Display:ital,wght@0,900;1,800&family=Poppins:wght@500;600;700&display=swap" rel="stylesheet">';
const base=`*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;font-family:Poppins;position:relative}body>div,body>h1,body>svg{position:absolute}.m svg{width:100%;display:block}`;
const pie=(c)=>`<div style="top:1640px;left:60px;right:60px;text-align:center;font-weight:600;font-size:38px;line-height:1.45;color:${c}">Galería Popular, locales G135 y G136<br>WhatsApp 315 835 5822</div>`;
const lista=[['Mamá',1],['Papá',1],['Mi amor',1],['La suegra',0]];
const marcas=[...Array(12)].map((_,i)=>`<line x1="300" y1="52" x2="300" y2="${i%3?76:92}" stroke="#7A1E2C" stroke-width="${i%3?8:14}" stroke-linecap="round" transform="rotate(${i*30} 300 300)"/>`).join('');
const P={
'2026-12-23-1-lista-de-regalos':['guiño',`body{background:#BFE3D3;color:#0B0806}
h1{top:215px;left:70px;right:70px;text-align:center;font:400 112px/1.04 'Lilita One';color:#7A1E2C}
.hoja{top:520px;left:120px;width:840px;height:560px;background:repeating-linear-gradient(#fffdf5 0 128px,#a9cfe6 128px 132px);border-left:none;border-radius:14px;box-shadow:0 18px 0 rgba(0,0,0,.14);transform:rotate(-2deg);padding:22px 60px 0 150px}
.hoja:before{content:'';position:absolute;left:105px;top:0;bottom:0;width:5px;background:#e79aa8}
.r{font:700 100px/132px Caveat;height:132px;display:flex;justify-content:space-between}.ok{color:#2b7a4b}.no{color:#C4283C}
.m{width:230px;left:790px;top:1045px;transform:rotate(6deg)}`,
`<h1>¿Pa' quién te falta regalo todavía?</h1><div class="hoja">${lista.map(([a,k])=>`<div class="r"><span>${a}</span><span class="${k?'ok':'no'}">${k?'✓':'¡falta!'}</span></div>`).join('')}</div><div class="m"></div><div style="top:1345px;left:110px;right:110px;text-align:center;background:#7A1E2C;color:#FAF0DE;border-radius:34px;padding:34px 24px;font:400 62px/1.12 'Lilita One';box-shadow:0 12px 0 rgba(0,0,0,.2)">Escríbeme pa' quién es y cuánto quieres gastar<br>y te digo qué llevarle</div>${pie('#0B0806')}`],
'2026-12-23-2-dulce-o-fresco':['',`h1{top:210px;left:70px;right:70px;text-align:center;font:900 100px/1.08 'Playfair Display';color:#FAF0DE;z-index:2}h1 i{color:#F3D6A0;font-weight:800}
body{background:#0F1B3D}.l,.d{top:640px;height:545px;width:480px;border-radius:44px;padding:56px 24px;text-align:center}
.l{left:45px;background:#E9B26B;color:#4A1420}.d{right:45px;background:#9FD8E8;color:#0F2A4A}
.t{font:400 104px/1 'Lilita One'}.q{font-size:36px;font-weight:600;margin:16px 0 40px}.n{font-size:46px;font-weight:700;line-height:1.75}`,
`${[...Array(26)].map((_,i)=>`<div style="width:${5+i%4*3}px;height:${5+i%4*3}px;border-radius:50%;background:#F3D6A0;opacity:.7;left:${(i*397)%1060}px;top:${30+(i*i*37+i*53)%165}px"></div>`).join('')}
<h1>¿Qué te vas a echar <i>mañana en la noche?</i></h1>
<div class="l"><div class="t">Dulce</div><div class="q">pa' que te abracen</div><div class="n">Vainilla Freak<br>Choco Overdose<br>Yara</div></div>
<div class="d"><div class="t">Fresco</div><div class="q">pa' bailar sin afán</div><div class="n">Hawas Ice<br>Acqua di Giò<br>Nautica Voyage</div></div>
<div style="top:1215px;width:100%;text-align:center;font-size:34px;font-weight:500;color:#FAF0DE">Versiones inspiradas, desde $6.000</div><div style="top:1270px;left:110px;right:110px;text-align:center;background:#F3D6A0;color:#4A1420;border-radius:34px;padding:34px 24px;font:400 62px/1.12 'Lilita One';box-shadow:0 12px 0 rgba(0,0,0,.2)">Escríbeme «dulce» o «fresco»<br>y te lo aparto</div>${pie('#FAF0DE')}`],
'2026-12-24-1-hasta-las-7':['sorprendida',`body{background:#7A1E2C;color:#FAF0DE}
h1{top:215px;left:60px;right:60px;text-align:center;font:400 136px/1 'Lilita One'}
.b{top:1130px;left:90px;right:90px;text-align:center;background:#FFD23F;color:#7A1E2C;border-radius:36px;padding:34px 20px;font:400 84px/1.08 'Lilita One';transform:rotate(-2deg);box-shadow:0 14px 0 rgba(0,0,0,.25)}
.m{width:270px;left:735px;top:760px;transform:rotate(7deg)}`,
`<h1>¿Te cogió<br>la tarde?</h1><svg viewBox="0 0 600 600" style="width:560px;left:150px;top:530px"><circle cx="300" cy="300" r="280" fill="#FAF0DE" stroke="#D9A35E" stroke-width="22"/>${marcas}<line x1="300" y1="300" x2="300" y2="110" stroke="#0B0806" stroke-width="16" stroke-linecap="round"/><line x1="300" y1="300" x2="300" y2="165" stroke="#C4283C" stroke-width="24" stroke-linecap="round" transform="rotate(210 300 300)"/><circle cx="300" cy="300" r="20" fill="#0B0806"/></svg><div class="m"></div>
<div class="b">Hoy abrimos hasta<br>las 7 p. m.</div>
<div style="top:1405px;left:80px;right:80px;text-align:center;font-size:46px;font-weight:600;line-height:1.35">Perfumes desde $6.000.<br>Ven y te lo llevas envuelto.</div>${pie('#F3D6A0')}`]};
// 24-dic: la misma pregunta, para "esta noche" (la del 23 no alcanzó a salir)
{const [e,c,h]=P['2026-12-23-2-dulce-o-fresco'];P['2026-12-24-2-dulce-o-fresco-esta-noche']=[e,c.replace('900 100px','900 104px').replace(/top:640px;height:545px/,'top:530px;height:545px'),
h.replace('echar <i>mañana en la noche?','echar<br><i>esta noche?').replace('top:1215px','top:1125px').replace('font-size:34px','font-size:40px').replace('top:1270px','top:1250px').replace('Escríbeme «dulce» o «fresco»<br>y te lo aparto','Escríbeme cuál y te lo aparto.<br>Hoy abrimos hasta las 7 p. m.').replace('400 62px','400 56px')]}
const solo=process.argv[2]; // opcional: nombre de una sola imagen
(async()=>{const b=await chromium.launch();
for(const [n,[e,css,html]] of Object.entries(P)){if(solo&&n!==solo)continue;const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.setContent(`<!doctype html><meta charset=utf-8>${FONT}<style>${base}${css}</style><body>${html}<script>{${JS};const m=document.querySelector('.m');if(m)m.innerHTML=salmita('${e}')}</script>`,{waitUntil:'networkidle'});
await p.evaluate(()=>document.fonts.ready);
console.log(n,await p.evaluate(()=>[document.fonts.check('20px "Lilita One"'),document.querySelector('.m')?.getBoundingClientRect().height]));
await p.screenshot({path:path.join(__dirname,n+'.png')})}
await b.close()})();
