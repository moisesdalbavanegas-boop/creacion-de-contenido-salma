// Kit Nochebuena animado (16 s, 1080x1920, sin voz ni música; sonidos sutiles aparte en sonidos.py).
// Uso: node plantillas/video-kit-nochebuena/render.js <carpeta_salida>   (luego: python3 sonidos.py y ffmpeg, ver README)
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const OUT=process.argv[2]||'/tmp/kitframes';fs.mkdirSync(OUT,{recursive:true});
const JS=fs.readFileSync('mascota/svg/salmita.js','utf8');const SC=JSON.parse(process.env.KIT_SC||'[[0,3.2],[3.2,6.4],[6.4,9.6],[9.6,12.6],[12.6,16]]');const FPS=30,DUR=SC[4][1];
const FONT='<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">';
const html=`<!doctype html><meta charset=utf-8>${FONT}<style>
*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;font-family:Poppins;color:#7A1E2C;position:relative;background:#12382c}
#bg{position:absolute;inset:-420px;background:repeating-linear-gradient(135deg,#12382c 0 60px,#174536 60px 120px)}
.cinta{position:absolute;left:527px;top:0;width:26px;height:560px;background:#7A1E2C;z-index:3}
#tag{position:absolute;left:80px;top:430px;width:920px;height:1130px;background:#FAF0DE;border-radius:150px 150px 40px 40px;box-shadow:0 26px 60px rgba(0,0,0,.45);transform-origin:50% -300px}
#tag:before{content:'';position:absolute;inset:24px;border:4px solid #D9A35E;border-radius:130px 130px 24px 24px}
.hoyo{position:absolute;top:58px;left:50%;margin-left:-36px;width:72px;height:72px;border-radius:50%;background:#12382c;border:10px solid #D9A35E}
.esc{position:absolute;left:70px;right:70px;top:150px;bottom:60px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:34px;text-align:center;opacity:0}
.k{font-weight:700;letter-spacing:7px;font-size:34px;color:#8a5a1f}
h1{font-family:'Playfair Display';font-weight:900;font-size:112px;line-height:1.06}h1 i{color:#8a5a1f}
.p{font-size:46px;line-height:1.35;color:#0B0806}.precio{font-family:'Playfair Display';font-weight:900;font-size:150px;line-height:1;white-space:nowrap}
.mas{background:#7A1E2C;color:#FAF0DE;border-radius:36px;padding:30px 50px;font-size:52px;font-weight:700;line-height:1.25}
.ch{display:flex;flex-wrap:wrap;gap:22px;justify-content:center}.ch span{border:4px solid #D9A35E;background:#fff;border-radius:60px;padding:16px 34px;font-size:42px;font-weight:600;color:#0B0806;opacity:0}
.wa{background:#7A1E2C;color:#FAF0DE;border-radius:80px;padding:26px 52px;font-size:56px;font-weight:700}
.m{width:230px}.m svg{width:100%;height:auto;display:block}
#sal{position:absolute;right:50px;top:1560px;width:210px;z-index:5}#sal svg{width:100%;display:block}
#caja{position:absolute;left:50%;margin-left:-160px;top:0;width:320px;height:300px}
</style><body><div id=bg></div><div class=cinta id=cinta></div>
<div id=tag><div class=hoyo></div>
<div class=esc id=e1><div class=k>KIT NOCHEBUENA</div><h1>¿Vas a regalar original? Te damos <i>ñapa</i>.</h1></div>
<div class=esc id=e2><div class=k>EL REGALO</div><h1 style="font-size:88px">Original como Mandarin Sky</h1><div class=precio id=pr>$200.000</div><div class=mas id=mas>+ un 30 ml de regalo</div><div class=p id=pp>Uno pa' regalar y otro pa' ti</div></div>
<div class=esc id=e3><div class=k>LA ÑAPA</div><h1 style="font-size:84px">El aroma del 30 ml lo escoges <i>tú</i></h1><div class=ch><span>Vainilla Freak</span><span>Yara</span><span>Khamrah Qahwa</span><span>9PM</span><span>Choco Overdose</span></div><div class=p style="font-size:38px">Preparados inspirados en esos aromas</div></div>
<div class=esc id=e4><div class=k>LISTO PA' REGALAR</div><h1 style="font-size:92px">Te lo envolvemos ahí mismo</h1>
<svg id=caja viewBox="0 0 320 300"><rect x="30" y="120" width="260" height="160" rx="14" fill="#7A1E2C"/><rect id=tapa x="14" y="80" width="292" height="62" rx="12" fill="#9a2a3a"/><rect x="146" y="80" width="28" height="200" fill="#D9A35E"/><g id=lazo><path d="M160 80 C100 10 40 40 90 80Z" fill="#D9A35E"/><path d="M160 80 C220 10 280 40 230 80Z" fill="#D9A35E"/><circle cx="160" cy="80" r="16" fill="#b9803f"/></g></svg></div>
<div class=esc id=e5><div class=k>VEN A OLERLOS</div><h1 style="font-size:92px">Galería Popular de Valledupar</h1><div class=p>Locales G135 y G136<br>Abrimos de 8 a. m. a 6 p. m.</div><div class=p style="font-size:40px">Apártalo por WhatsApp</div><div class=wa id=wa>315 835 5822</div></div>
</div><div id=sal></div>
<script>${JS}
const E=['feliz','emocionada','guiño','celebrando','sorprendida'];window.cache={};
function sal(e){if(!window.cache[e]){window.cache[e]=salmita(e,{halo:false})}return window.cache[e]}
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),eo=x=>1-Math.pow(1-cl(x),3),eb=x=>{x=cl(x);const c=1.70158+1;return 1+c*Math.pow(x-1,3)+1.70158*Math.pow(x-1,2)};
const sc=${JSON.stringify(SC)};const a2=sc[1][0],d2=sc[1][1]-sc[1][0],a3=sc[2][0],a4=sc[3][0],a5=sc[4][0],d5=sc[4][1]-sc[4][0];
function set(t){
 // etiqueta entra balanceándose
 const tin=cl(t/0.9),ang=(1-eo(tin))*14*Math.cos(tin*9)+Math.sin(t*1.6)*1.2;
 document.getElementById('tag').style.transform='translateY('+((1-eo(tin))*-1200)+'px) rotate('+ang+'deg)';
 document.getElementById('cinta').style.transform='rotate('+ang*0.15+'deg)';
 document.getElementById('bg').style.transform='translate('+(-t*8)+'px,'+(t*8)+'px)';
 sc.forEach(([a,b],i)=>{const e=document.getElementById('e'+(i+1));const d=i==0?0.5:a;let o=cl((t-d)/0.35)*cl((b-t)/0.3);if(i==4)o=cl((t-d)/0.35);
  e.style.opacity=o;e.style.transform='translateY('+((1-eo((t-d)/0.5))*60)+'px) scale('+(0.94+0.06*eo((t-d)/0.5))+')'});
 // precio cuenta
 const k=cl((t-a2-0.5)/1.6);const v=Math.round(200000*eo(k));document.getElementById('pr').textContent='$'+v.toLocaleString('es-CO').replace(/,/g,'.');
 const mas=document.getElementById('mas');const mk=cl((t-(a2+d2*0.62))/0.5);mas.style.transform='scale('+eb(mk)+') rotate('+((1-mk)*-6)+'deg)';mas.style.opacity=mk>0?1:0;
 document.getElementById('pp').style.opacity=cl((t-(a2+d2*0.8))/0.4);
 document.querySelectorAll('.ch span').forEach((s,i)=>{const q=cl((t-(a3+0.5+i*0.4))/0.35);s.style.opacity=q;s.style.transform='scale('+(0.4+0.6*eb(q))+')'});
 // caja: la tapa baja y el lazo crece
 const tp=cl((t-(a4+0.3))/0.5);document.getElementById('tapa').setAttribute('y',String(-10+90*eb(tp)));
 const lz=cl((t-(a4+1.0))/0.6);document.getElementById('lazo').setAttribute('transform','translate(160 '+(80+(1-eb(lz))*-90)+') scale('+eb(lz)+') translate(-160 -80)');
 document.getElementById('caja').style.transform='translateY('+(Math.sin(t*6)*(t>a4+1.7?3:0))+'px)';
 const wk=cl((t-(a5+d5*0.55))/0.4);document.getElementById('wa').style.transform='scale('+(1+0.06*Math.sin(t*7)*wk)+')';
 // Salmita por escena
 const i=sc.findIndex(([a,b])=>t>=a&&t<b);const s=document.getElementById('sal');const a0=sc[Math.max(i,0)][0];
 const html=sal(E[Math.max(i,0)]);if(s.dataset.k!=i){s.innerHTML=html;s.dataset.k=i}
 const q=eb((t-a0-0.4)/0.5);s.style.transform='translateY('+((1-cl(q,0,1.2))*260)+'px) rotate('+(Math.sin(t*5)*4)+'deg) scale('+(t-a0>0.4?1:0)+')';
}
window.set=set;</script>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.setContent(html,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
const n=FPS*DUR;for(let f=+(process.env.F0||0);f<Math.min(n,+(process.env.F1||1e9));f++){await p.evaluate(t=>window.set(t),f/FPS);await p.screenshot({path:path.join(OUT,'f'+String(f).padStart(4,'0')+'.jpg'),type:'jpeg',quality:90})}
await b.close();console.log('frames',n)})();
