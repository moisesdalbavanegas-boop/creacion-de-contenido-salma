// Carrusel "6, 25 o 45 mil": letreros de tienda con estrella de precio. Uso (raíz del repo): node contenido/carruseles/2026-12-23-regalo-6-25-45/generar.js
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const JS=fs.readFileSync('mascota/svg/salmita.js','utf8');const OUT=__dirname;
const FONT='<link href="https://fonts.googleapis.com/css2?family=Lilita+One&family=Poppins:wght@500;600;700&display=swap" rel="stylesheet">';
const V='#7A1E2C',Y='#FFD23F',N='#0B0806',C='#FFF6E3';
const estrella=(txt,sub,w,rot,col=Y,ink=V)=>{let p='';const n=22;for(let i=0;i<n*2;i++){const r=i%2?168:198,a=Math.PI*i/n;p+=`${200+r*Math.cos(a)},${200+r*Math.sin(a)} `}
const fs=txt.length>6?74:txt.length>3?92:150;return `<svg viewBox="0 0 400 400" style="width:${w}px;transform:rotate(${rot}deg);filter:drop-shadow(0 12px 0 rgba(0,0,0,.22))"><polygon points="${p}" fill="${col}"/><text x="200" y="${txt.length>3?228:232}" text-anchor="middle" font-family="Lilita One" font-size="${fs}" fill="${ink}">${txt}</text>${sub?`<text x="200" y="${txt.length>3?142:292}" text-anchor="middle" font-family="Lilita One" font-size="46" fill="${ink}">${sub}</text>`:''}</svg>`};
// frascos dibujados: k = tamaño, liq = color del perfume, mono = con moño
const frasco=(x,k,liq,et,mono)=>`<g transform="translate(${x} 420) scale(${k})"><rect x="-26" y="-330" width="52" height="60" rx="8" fill="${N}"/><rect x="-18" y="-272" width="36" height="22" fill="#D9A35E"/><rect x="-85" y="-252" width="170" height="250" rx="26" fill="#fff" stroke="${N}" stroke-width="9"/><path d="M-71 -190H71V-32Q71 -16 55 -16H-55Q-71 -16 -71 -32Z" fill="${liq}"/><rect x="-54" y="-146" width="108" height="76" rx="8" fill="${C}" stroke="${N}" stroke-width="5"/><text y="-96" text-anchor="middle" font-family="Lilita One" font-size="${et.length>4?31:36}" fill="${N}">${et}</text>${mono?`<g fill="${V}" stroke="${N}" stroke-width="5"><path d="M0 -250Q-70 -310 -76 -250Q-70 -200 0 -250Z"/><path d="M0 -250Q70 -310 76 -250Q70 -200 0 -250Z"/><circle cy="-250" r="16"/></g>`:''}</g>`;
const spray=(x,k,liq,et='5 ml')=>`<g transform="translate(${x} 420) scale(${k})"><rect x="-26" y="-230" width="52" height="84" rx="12" fill="${N}"/><rect x="-32" y="-146" width="64" height="144" rx="14" fill="${liq}" stroke="${N}" stroke-width="8"/><text y="-60" text-anchor="middle" font-family="Lilita One" font-size="27" fill="${N}">${et}</text></g>`;
const dib=(g,w)=>`<svg viewBox="0 0 700 440" style="width:${w}px;margin-top:-20px"><ellipse cx="350" cy="422" rx="300" ry="16" fill="rgba(0,0,0,.18)"/>${g}</svg>`;
const css=`*{margin:0;box-sizing:border-box}body{width:1080px;height:var(--h);overflow:hidden;font-family:Poppins;background:var(--bg);color:var(--ink);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:var(--g);padding:var(--pt) 80px;text-align:center}body>*{zoom:var(--z)}
h1{font-family:'Lilita One';font-weight:400;font-size:132px;line-height:1.02}h2{font-family:'Lilita One';font-weight:400;font-size:98px;line-height:1.05}
.p{font-size:48px;line-height:1.35;font-weight:600}.s{font-size:40px;line-height:1.35;font-weight:500}
.fila{display:flex;align-items:center;justify-content:center}.m{width:270px}.m svg{width:100%;display:block}
.wa{background:${V};color:${C};border-radius:26px;padding:20px 54px;font-family:'Lilita One';font-size:84px}`;
const S=[
[V,C,'sorprendida',`<h1>¿Te falta<br>un regalo?</h1><div class="fila">${estrella('6','mil',330,-9)}${estrella('25','mil',360,5,C)}${estrella('45','mil',330,-4)}</div><div class="fila" style="gap:36px"><div class="m"></div><div class="p" style="text-align:left;font-size:54px">Mira qué te<br>llevas con<br>cada uno</div></div>`],
[Y,N,'',`<h2>Pa'l detallito</h2>${estrella('$6.000','desde',430,-6,V,C)}${dib(spray(350,1.75,'#E8A0B4',''),660)}<div class="p">Perfume preparado,<br>con el aroma que tú escojas</div>`],
['#F7C6CF',N,'',`<h2>Pa'l amigo secreto</h2>${estrella('$25.000','',430,5)}${dib(frasco(270,1.12,'#D98B4A','30 ml',1)+spray(480,1.05,'#D98B4A'),660)}<div class="p">Kit Aguinaldo: un 30 ml<br>+ un perfumero de 5 ml</div><div class="s">Pídelo dulce, tipo Vainilla Freak<br>o Choco Overdose</div>`],
['#BFE3D3',N,'',`<h2>Pa' los dos</h2>${estrella('$45.000','',430,-5,V,C)}${dib(frasco(215,1.12,'#6FA8DC','Él',1)+frasco(485,1.12,'#E8A0B4','Ella',1),660)}<div class="p">Kit Pareja: dos de 30 ml,<br>uno pa' él y uno pa' ella</div><div class="s">Los aromas los escogen ustedes</div>`],
[C,V,'guiño',`<h2>Ven y te lo<br>envolvemos</h2><div class="m"></div><div class="p" style="color:${N}">Galería Popular de Valledupar<br>Locales G135 y G136</div><div class="s" style="color:${N}">Apártalo por WhatsApp</div><div class="wa">315 835 5822</div><div class="p">Mándaselo al que siempre<br>deja el regalo pa' última hora</div>`]];
(async()=>{const b=await chromium.launch();
for(const [red,h] of [['ig',1350],['tiktok',1920]]){const p=await b.newPage({viewport:{width:1080,height:h}});
for(let i=0;i<S.length;i++){const [bg,ink,e,c]=S[i];
await p.setContent(`<!doctype html><meta charset=utf-8>${FONT}<style>:root{--h:${h}px;--bg:${bg};--ink:${ink};--g:${red=='ig'?26:52}px;--z:${red=='tiktok'&&i?1.14:1};--pt:${red=='ig'?40:160}px}${css}</style><body>${c}<script>{${JS};const m=document.querySelector('.m');if(m)m.innerHTML=salmita('${e}',{halo:false})}</script>`,{waitUntil:'networkidle'});
await p.evaluate(()=>document.fonts.ready);
console.log(red,i+1,await p.evaluate(()=>[document.body.scrollHeight<=innerHeight,Math.min(...[...document.body.children].filter(x=>x.tagName!='SCRIPT').map(x=>x.getBoundingClientRect().top)),document.fonts.check('20px "Lilita One"')]));
await p.screenshot({path:path.join(OUT,`S2-02-${red}-0${i+1}.jpg`),type:'jpeg',quality:92});}}
await b.close()})();
