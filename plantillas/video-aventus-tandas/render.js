// Video "Creed Aventus: el problema de las tandas" (1080x1920, 30 fps). Sin música; sonidos aparte (sonidos.py).
// Uso (desde la raíz del repo):
//   AV_DIR=/tmp/av node plantillas/video-aventus-tandas/render.js /tmp/av/frames        (F0/F1 = rango de cuadros, pa' correr en varias tandas)
// Necesita en AV_DIR: w.json (palabras de la voz con tiempos), assets/*.jpg (fotos libres de Wikimedia Commons).
// Reglas de Moisés (22-dic): rebote al final de cada entrada, entradas escalonadas, parallax, micro movimiento,
// cámara que sigue lo importante, texto con máscara (sin pop ni fade), máx. 2 líneas, texto por encima de y≈1180.
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const DIR=process.env.AV_DIR||'/tmp/av';const OUT=process.argv[2]||DIR+'/frames';fs.mkdirSync(OUT,{recursive:true});
const WORDS=JSON.parse(fs.readFileSync(DIR+'/w.json','utf8'));const FPS=30;const DUR=WORDS[WORDS.length-1].e+1.2;
const JS=fs.readFileSync(path.join(__dirname,'../../mascota/svg/salmita.js'),'utf8');
const have=n=>fs.existsSync(DIR+'/assets/'+n+'.jpg')?'file://'+DIR+'/assets/'+n+'.jpg':'';
const IM={grosella:have('grosella'),bergamota:have('bergamota'),manzana:have('manzana'),pina:have('pina'),abedul:have('abedul'),musgo:have('musgo'),ambar:have('ambar'),almizcle:have('almizcle'),pachuli:have('pachuli'),napoleon:have('napoleon'),botella:have('botella')};
const FONT='<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@500;700;800&family=Playfair+Display:ital,wght@0,800;1,700&display=swap" rel="stylesheet">';
const BOT=fs.existsSync(DIR+'/assets/botella.png')?'file://'+DIR+'/assets/botella.png':'';
const bottle=(id,liq,silueta)=>(BOT&&!silueta)?`<img id="${id}" src="${BOT}" style="width:100%;aspect-ratio:200/380;object-fit:contain;display:block">`:`<svg id="${id}" viewBox="0 0 200 380" style="overflow:visible"><defs>
<linearGradient id="${id}g" x1="0" x2="1"><stop offset="0" stop-color="#cfe3f2" stop-opacity=".55"/><stop offset=".5" stop-color="#ffffff" stop-opacity=".18"/><stop offset="1" stop-color="#9fbad0" stop-opacity=".5"/></linearGradient>
<linearGradient id="${id}s" x1="0" x2="1"><stop offset="0" stop-color="#8d949c"/><stop offset=".45" stop-color="#f4f6f8"/><stop offset="1" stop-color="#7b838c"/></linearGradient>
<linearGradient id="${id}l" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${liq}"/><stop offset="1" stop-color="#0a1a2c"/></linearGradient></defs>
${silueta?`<g fill="#05070d"><rect x="66" y="26" width="68" height="54" rx="7"/><rect x="82" y="78" width="36" height="26"/><rect x="26" y="102" width="148" height="262" rx="20"/></g><text x="100" y="268" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="120" fill="#3fb6ff" style="filter:drop-shadow(0 0 14px #3fb6ff)">?</text>`:
`<rect x="26" y="102" width="148" height="262" rx="20" fill="url(#${id}g)" stroke="#dfeaf3" stroke-opacity=".7" stroke-width="3"/>
<rect x="34" y="150" width="132" height="206" rx="14" fill="url(#${id}l)"/>
<rect x="82" y="78" width="36" height="26" fill="#cfd6dd"/><rect x="66" y="26" width="68" height="54" rx="7" fill="url(#${id}s)"/><rect x="66" y="64" width="68" height="4" fill="#5b636b" opacity=".5"/>
<rect x="52" y="214" width="96" height="84" rx="4" fill="#ece6d3"/><text x="100" y="246" text-anchor="middle" font-family="Playfair Display" font-weight="800" font-size="20" fill="#2b2b2b">AVENTUS</text><text x="100" y="268" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="9" fill="#555" letter-spacing="2">INSPIRADO EN</text><path d="M70 278h60" stroke="#b98a2a" stroke-width="2"/>
<rect x="40" y="112" width="12" height="236" rx="6" fill="#fff" opacity=".35"/><rect x="146" y="112" width="6" height="236" rx="3" fill="#fff" opacity=".18"/>`}</svg>`;
const FB={bergamota:`<svg viewBox="0 0 100 100" width="100%" height="100%"><rect width="100" height="100" fill="#cfd96b"/><circle cx="50" cy="50" r="40" fill="#f2d33b"/><circle cx="50" cy="50" r="34" fill="#f7e783"/>${[0,1,2,3,4,5,6,7].map(i=>`<path d="M50 50 L${50+31*Math.cos(i*Math.PI/4+0.1)} ${50+31*Math.sin(i*Math.PI/4+0.1)} A31 31 0 0 1 ${50+31*Math.cos((i+1)*Math.PI/4-0.1)} ${50+31*Math.sin((i+1)*Math.PI/4-0.1)}Z" fill="#fbf1b4"/>`).join('')}</svg>`,almizcle:`<svg viewBox="0 0 100 100" width="100%" height="100%"><rect width="100" height="100" fill="#8a6a4a"/><circle cx="35" cy="40" r="30" fill="#b99468" opacity=".7"/><circle cx="68" cy="66" r="34" fill="#5a4030" opacity=".7"/></svg>`};
const med=(k,lab,i)=>`<div class="med" id="m_${k}"><div class="ph" style="background-image:url('${IM[k]}')">${IM[k]?'':(FB[k]||'')}</div><div class="lb">${lab}</div></div>`;
const html=`<!doctype html><meta charset=utf-8>${FONT}<style>
*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;background:#050912;font-family:Poppins;color:#fff;position:relative}
#bg{position:absolute;inset:0;background:linear-gradient(180deg,#0a1630,#050912)}#glow{position:absolute;left:-200px;top:300px;width:1480px;height:1200px;border-radius:50%;filter:blur(40px)}
.ray{position:absolute;top:-300px;width:260px;height:2300px;background:linear-gradient(180deg,rgba(255,255,255,.16),rgba(255,255,255,0));transform-origin:50% 0}
#cam{position:absolute;inset:0;transform-origin:50% 800px}
.dust{position:absolute;border-radius:50%;background:#cfe6ff}
#bar{position:absolute;left:0;right:0;top:78px;height:230px;display:flex;flex-direction:column;align-items:center;gap:20px}
#chain{display:flex;align-items:center;gap:0}.chip{width:112px;height:112px;border-radius:30px;background:#0f1d33;border:4px solid #26405f;display:flex;align-items:center;justify-content:center;font-size:56px;opacity:.9}
.chip svg{width:70px;height:70px}.link{width:34px;height:8px;background:#26405f}
#rot{font-weight:800;font-size:36px;letter-spacing:3px;padding:12px 26px;border-radius:40px;background:#131b2b;border:3px solid #e24c4c;color:#fff;white-space:nowrap}
#rot b{color:#ff6b6b}
#cap{position:absolute;left:50px;right:50px;top:350px;height:230px;display:flex;align-items:center;justify-content:center;text-align:center}
.c{position:absolute;left:0;right:0;font-weight:800;font-size:92px;line-height:1.05;text-transform:uppercase;letter-spacing:-1px;text-shadow:0 6px 24px rgba(0,0,0,.6)}
.c.s{font-size:76px}.c em{font-style:normal;color:#f2c14e}.c i{font-style:normal;color:#43d6c4}
.edge{position:absolute;top:-10px;bottom:-10px;width:8px;background:#fff;box-shadow:0 0 22px #fff;opacity:0}
#hero{position:absolute;left:0;right:0;top:600px;height:560px}
.med{position:absolute;width:210px;text-align:center;opacity:0}.med .ph{overflow:hidden;width:210px;height:210px;border-radius:50%;background:#1b2a40 center/cover;border:6px solid #f2c14e;box-shadow:0 0 30px rgba(242,193,78,.45),inset 0 0 20px rgba(0,0,0,.4)}
.med .lb{margin-top:12px;font-weight:800;font-size:35px;letter-spacing:-.5px;line-height:1.05;text-transform:uppercase;text-shadow:0 4px 12px #000}
.tier{position:absolute;left:0;right:0;text-align:center;font-weight:800;font-size:40px;letter-spacing:6px;color:#f2c14e;opacity:0}
#bt{position:absolute;left:50%;width:300px;margin-left:-150px;top:600px}#bt svg{width:100%;display:block}
#bts{position:absolute;left:50%;width:300px;margin-left:-150px;top:600px}#bts svg{width:100%;display:block}
#flash{position:absolute;inset:0;background:#fff;opacity:0}
.obj{position:absolute;opacity:0}
#nap{left:130px;top:620px;width:820px;height:480px;border-radius:26px;overflow:hidden;border:8px solid #f2c14e;background:#1b2a40 center/cover;box-shadow:0 30px 70px rgba(0,0,0,.6)}
#nap .t{position:absolute;left:0;right:0;bottom:0;padding:18px;background:linear-gradient(0deg,rgba(0,0,0,.8),rgba(0,0,0,0));font-weight:700;font-size:40px;line-height:1.1;text-align:center}
#anio{left:0;right:0;top:640px;text-align:center;font-family:'Playfair Display';font-weight:800;font-size:260px;color:#f2c14e;text-shadow:0 0 50px rgba(242,193,78,.5)}
.tag3{position:absolute;width:300px;text-align:center}.tag3 .bx{width:100px;margin:0 auto}.tag3 .bx svg{width:100%}
.tg{display:inline-block;margin-top:10px;background:#ece6d3;color:#222;font-weight:800;font-size:30px;padding:8px 18px;border-radius:10px;transform:rotate(-3deg)}
#neq{left:0;right:0;top:560px;text-align:center;font-weight:800;font-size:150px;color:#ff5d5d}
#medalla{left:0;right:0;top:640px;text-align:center}.mdl{display:inline-block;width:440px;height:440px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff3b0,#f2c14e 45%,#a8761a);box-shadow:0 0 60px rgba(242,193,78,.6);color:#3a2605;padding-top:84px}
.mdl b{display:block;font-family:'Playfair Display';font-size:88px;line-height:1}.mdl span{display:block;font-weight:800;font-size:40px;letter-spacing:3px;margin-top:10px}
.coin{position:absolute;width:56px;height:56px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff3b0,#f2c14e 55%,#a8761a);border:3px solid #a8761a;opacity:0}
#slot{left:90px;right:90px;top:650px;height:420px}.reel{position:absolute;top:60px;width:280px;height:300px;border-radius:26px;background:#0c1424;border:6px solid #f2c14e;overflow:hidden;text-align:center}
.reel div{position:absolute;left:0;right:0;top:0;font-family:'Playfair Display';font-weight:800;font-size:112px;line-height:300px}.reel small{font-family:Poppins;font-size:30px;display:block;position:absolute;top:18px;left:0;right:0;color:#f2c14e;letter-spacing:4px;font-weight:800}
#lot{left:0;right:0;top:0;text-align:center;font-weight:800;font-size:46px;letter-spacing:8px;color:#f2c14e}
#ins{left:0;right:0;top:900px;text-align:center}#ins .rb{display:inline-block;background:#43d6c4;color:#04201d;font-weight:800;font-size:44px;letter-spacing:5px;padding:14px 40px;border-radius:10px;transform:rotate(-4deg)}
#sal{position:absolute;z-index:6;width:300px;left:70px;top:1180px}#sal svg{width:100%;display:block}
#tcoin{left:600px;top:690px;width:300px;height:300px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff3b0,#f2c14e 55%,#a8761a);border:8px solid #a8761a;text-align:center;font-family:'Playfair Display';font-weight:800;font-size:120px;line-height:284px;color:#3a2605}
#slash{left:560px;top:830px;width:390px;height:22px;background:#ff4d4d;border-radius:12px;transform:rotate(-35deg);transform-origin:left center}
#info{left:90px;right:90px;top:640px;padding:44px 50px;border-radius:44px;background:linear-gradient(160deg,#122340,#0a1226);border:5px solid #f2c14e;text-align:center;box-shadow:0 30px 80px rgba(0,0,0,.6)}
#info .a{font-weight:800;font-size:60px;line-height:1.1;color:#f2c14e}#info .b{font-weight:700;font-size:50px;margin-top:14px}#info .w{display:inline-block;margin-top:24px;background:#25d366;color:#052b12;font-weight:800;font-size:56px;padding:18px 46px;border-radius:70px}
#cm{left:90px;right:90px;top:660px;padding:34px 40px;border-radius:44px;background:#0f1b30;border:4px solid #f2c14e;font-weight:700;font-size:54px;display:flex;align-items:center;gap:20px}
#cm .cur{display:inline-block;width:6px;height:60px;background:#fff;vertical-align:middle}#fol{left:0;right:0;top:850px;text-align:center;font-weight:800;font-size:44px;letter-spacing:3px}#fol b{color:#f2c14e}
</style><body>
<div id=bg></div><div id=glow></div><div id=rays></div><div id=dust></div>
<div id=cam>
 <div id=hero>
  <div class="tier" id="t1">NOTAS DE SALIDA</div><div class="tier" id="t2">CORAZÓN</div><div class="tier" id="t3">NOTAS DE FONDO</div>
  ${[['grosella','Grosella'],['bergamota','Bergamota'],['manzana','Manzana'],['pina','Piña'],['abedul','Abedul ahumado'],['musgo','Musgo de roble'],['ambar','Ámbar gris'],['almizcle','Almizcle'],['pachuli','Pachulí']].map(([k,l])=>med(k,l)).join('')}
  <div class="obj" id="nap"><div class="t">Napoleón, según Creed su inspiración</div></div>
  <div class="obj" id="anio">2010</div>
  <div class="obj" id="tg1"></div>
 </div>
 <div id="bts">${bottle('b0','#1a4f86',true)}</div><div id="bt">${bottle('b1','#2a6aa8',false)}</div>
 <div class="obj tag3" id="x1"><div class="bx">${bottle('b2','#2a6aa8')}</div><div class="tg">TANDA 001</div></div>
 <div class="obj tag3" id="x2"><div class="bx">${bottle('b3','#3b7f9e')}</div><div class="tg">TANDA 002</div></div>
 <div class="obj tag3" id="x3"><div class="bx">${bottle('b4','#1d3f6b')}</div><div class="tg">TANDA 003</div></div>
 <div class="obj" id="neq">≠</div>
 <div class="obj" id="medalla"><div class="mdl"><b>2010–2012</b><span>LAS MEJORES</span><span style="font-size:30px;letter-spacing:2px;margin-top:6px">DICEN LOS FANÁTICOS</span></div></div>
 <div id="coins"></div>
 <div class="obj" id="slot"><div id="lot">¿LOTERÍA?</div><div class="reel" style="left:0"><small>TANDA</small><div id="r0"></div></div><div class="reel" style="left:300px"><small>TANDA</small><div id="r1"></div></div><div class="reel" style="left:600px"><small>TANDA</small><div id="r2"></div></div></div>
 <div class="obj" id="ins"><span class="rb">INSPIRADO</span></div><div class="obj" id="tcoin">$$$</div><div class="obj" id="slash"></div>
 <div class="obj" id="info"><div class="a">GALERÍA POPULAR<br>DE VALLEDUPAR</div><div class="b">Locales G135 y G136<br>Abrimos de 8 a. m. a 6 p. m.</div><div class="w">315 835 5822</div></div>
 <div class="obj" id="cm"><span id="cmt"></span><span class="cur" id="cur"></span></div><div class="obj" id="fol">SIGUE A <b>@PERFUM.SALMA</b></div>
</div>
<div id="bar"><div id="chain">
 <div class="chip" id="c1"><svg viewBox="0 0 64 64"><path d="M8 48 L12 20 L24 32 L32 14 L40 32 L52 20 L56 48Z" fill="#f2c14e"/><rect x="8" y="48" width="48" height="8" rx="3" fill="#c9962f"/></svg></div><div class="link"></div>
 <div class="chip" id="c2"><svg viewBox="0 0 64 64"><rect x="22" y="6" width="20" height="12" rx="3" fill="#cfd6dd"/><rect x="14" y="20" width="36" height="38" rx="8" fill="#9fc4e6"/></svg></div><div class="link"></div>
 <div class="chip" id="c3"><svg viewBox="0 0 64 64"><path d="M6 14h34l18 18-18 18H6z" fill="#ece6d3"/><circle cx="16" cy="32" r="4" fill="#0f1d33"/><text x="26" y="38" font-size="18" font-weight="800" font-family="Poppins" fill="#222">Nº</text></svg></div><div class="link"></div>
 <div class="chip" id="c4"><div id="cs" style="width:84px"></div></div></div>
 <div id="rot"><span id="lock">🔒</span> AL FINAL: <b>EL PROBLEMA</b></div></div>
<div id="cap"></div><div id="flash"></div><div id="sal"></div>
<script>${JS}
const W=${JSON.stringify(WORDS)};const DUR=${DUR};
const nrm=s=>s.toLowerCase().replace(/[.,¿?:¡!]/g,'');let _p=0;
function at(w,from){const a=from===undefined?_p:from;for(let i=a;i<W.length;i++){if(nrm(W[i].t)==nrm(w)){_p=i+1;return W[i].s}}return null}
const T=[];// tiempos clave en orden de la voz
const t_emp=at('emperador'),t_fam=at('familia'),t_prob=at('problema'),t_av=at('Aventus'),t_nap=at('Napoleón'),t_abre=at('Abre'),t_gro=at('grosella'),t_ber=at('bergamota'),t_man=at('manzana'),t_pina=at('piña'),
 t_luego=at('Luego'),t_abe=at('abedul'),t_hum=at('humo'),t_fondo=at('fondo'),t_mus=at('musgo'),t_amb=at('ámbar'),t_alm=at('almizcle'),t_pach=at('pachulí'),t_note=at('note'),
 t_ahora=at('Ahora'),t_cada=at('Cada'),t_los=at('Los'),t_num=at('número'),t_dicen=at('Dicen'),t_car=at('carísimo'),t_osea=at('O'),t_jug=at('jugársela'),
 t_por=at('Por'),t_ins=at('inspirada'),t_fort=at('fortuna'),t_nos=at('Nosotros'),t_gal=at('Galería'),t_ven=at('Ven'),t_cual=at('¿Cuál'),t_com=at('comentarios');
const END=W[W.length-1].e;
// subtítulos: [tiempo de inicio, html (máx. 2 líneas), clase]
const CAPS=[[0.05,'Lo inspiró un <em>emperador</em>'],[W.find(w=>nrm(w.t)=='lo'&&w.s>1.5).s,'Lo hizo una <em>familia</em>'],[at('hoy',0),'Hoy medio mundo<br>lo quiere'],[at('Pero',0),'Pero tiene<br><em>un problema</em>'],
 [t_av-0.1,'Se llama<br><em>Aventus</em>'],[at('Creed',0),'Casa Creed<br><em>2010</em>'],[at('cuentan',0),'Dicen que se inspiró<br>en <em>Napoleón</em>'],
 [t_abre-0.05,'Abre con <i>grosella</i><br>negra'],[t_ber-0.05,'<i>Bergamota</i>'],[t_man-0.05,'<i>Manzana</i>'],[t_pina-0.05,'<i>Piña</i>'],[at('Fresco',0),'Fresco<br>y frutal'],
 [t_luego-0.05,'Luego,<br><em>abedul ahumado</em>'],[at('Ese',0),'Ese humo<br>es su <em>firma</em>'],
 [t_fondo-0.5,'Y de fondo…'],[t_mus-0.05,'<i>Musgo</i> de roble'],[t_amb-0.05,'<i>Ámbar</i> gris'],[t_alm-0.05,'<i>Almizcle</i>'],[t_pach-0.05,'<i>Pachulí</i>'],[at('Pa',0),'Pa\\' cuando quieres<br>que se <em>note</em>'],
 [t_ahora-0.05,'Ahora sí,<br>el <em>problema</em>'],[at('no',t_ahora?0:0),'No sale<br>igual siempre'],[t_cada-0.05,'Cada <em>tanda</em><br>huele distinto'],
 [t_los-0.05,'Un <em>número</em><br>en el frasco'],[at('tanda',0),'Es el de<br>la <em>tanda</em>'],[t_dicen-0.05,'Dicen que <em>2010–2012</em><br>son las mejores'],[at('venden',0),'Las venden<br><em>carísimo</em>'],
 [t_osea-0.05,'Comprar uno original<br>es <em>jugársela</em>'],
 [t_por-0.05,'Por eso buscan<br>una <i>inspirada</i>'],[t_fort-0.9,'Sin pagar<br>una <em>fortuna</em>'],
 [t_nos-0.05,'Nosotros tenemos<br><em>la nuestra</em>'],[t_gal-0.05,'Galería <em>Popular</em><br>G135 y G136'],[t_ven-0.05,'Ven, huélela y<br><em>compárala</em>'],
 [t_cual-0.05,'¿Cuál tanda es<br>la <em>mejor</em>?'],[at('Cuéntamelo',0)-0.05,'Cuéntamelo<br>en <em>comentarios</em>']];
CAPS.forEach(c=>{if(c[0]==null||isNaN(c[0]))console.log('CAP sin tiempo',c[1])});
CAPS.sort((a,b)=>a[0]-b[0]);
const capEl=document.getElementById('cap');CAPS.forEach((c,i)=>{const d=document.createElement('div');d.className='c'+(c[1].length>40?' s':'');d.innerHTML=c[1]+'<div class="edge"></div>';d.id='cp'+i;capEl.appendChild(d)});
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),eo=x=>1-Math.pow(1-cl(x),3),eb=x=>{x=cl(x);const c=1.70158+1;return 1+c*Math.pow(x-1,3)+1.70158*Math.pow(x-1,2)},ei=x=>cl(x)*cl(x);
// polvo en 3 capas (parallax)
const dust=document.getElementById('dust');const rnd=(()=>{let s=7;return()=>(s=(s*16807)%2147483647)/2147483647})();const D=[];
for(let i=0;i<54;i++){const z=i%3;const e=document.createElement('div');e.className='dust';const sz=[3,6,12][z];e.style.cssText='width:'+sz+'px;height:'+sz+'px;opacity:'+[.35,.45,.25][z]+';filter:blur('+[0,0,3][z]+'px)';dust.appendChild(e);D.push({e,x:rnd()*1080,y:rnd()*1920,v:[14,34,90][z],ph:rnd()*6})}
const rays=document.getElementById('rays');const R=[];for(let i=0;i<5;i++){const e=document.createElement('div');e.className='ray';e.style.left=(60+i*230)+'px';rays.appendChild(e);R.push({e,a:-14+i*7,ph:i})}
// Salmita
const SE={0:'pensativa',1:'sorprendida',2:'feliz',3:'guiño',4:'sorprendida',5:'feliz',6:'celebrando'};let curE='';
function sal(e){const s=document.getElementById('sal');if(curE!=e){s.innerHTML=salmita(e,{halo:false});curE=e}}
document.getElementById('cs').innerHTML=salmita('feliz',{halo:false});
// escenas (inicio, fin)
const SC=[[0,t_av-0.15],[t_av-0.15,t_abre-0.2],[t_abre-0.2,t_luego-0.1],[t_luego-0.1,t_fondo-0.55],[t_fondo-0.55,t_ahora-0.1],[t_ahora-0.1,t_los-0.1],[t_los-0.1,t_osea-0.1],[t_osea-0.1,t_por-0.1],[t_por-0.1,t_nos-0.1],[t_nos-0.1,t_cual-0.1],[t_cual-0.1,DUR]];
const GL=['#1e6bd6','#d4a63a','#c9d83a','#8892a0','#b8641e','#d63a3a','#d4a63a','#9a4fd6','#2aa3a0','#d4a63a','#1e6bd6'];
const $=id=>document.getElementById(id);const set=(el,o,x,y,s,r)=>{el.style.opacity=o;el.style.transform='translate('+(x||0)+'px,'+(y||0)+'px) scale('+(s==null?1:s)+') rotate('+(r||0)+'deg)'};
const medPos=(n,i,y)=>{const gap=236,w=n*gap;return [(1080-w)/2+i*gap+13,y]};
function medShow(k,t,t0,n,i,y,out){const m=$('m_'+k);const q=eb((t-t0)/0.55);const o=cl((t-t0)/0.2)*(out==null?1:cl((out-t)/0.3));const [x,yy]=medPos(n,i,y);const bob=Math.sin(t*2.4+i)*8;
 m.style.left=x+'px';m.style.top=(yy+(1-cl(q,0,1.15))*160+bob)+'px';m.style.opacity=o;m.style.transform='scale('+(0.3+0.7*q)+') rotate('+((1-cl(q))*-12)+'deg)'}
function tier(id,t,a,b){const e=$(id);e.style.opacity=cl((t-a)/0.3)*cl((b-t)/0.3);e.style.top=(10+(1-eo((t-a)/0.4))*30)+'px'}
function cap(t){CAPS.forEach((c,i)=>{const el=$('cp'+i);const a=c[0],b=i<CAPS.length-1?CAPS[i+1][0]:DUR;const edge=el.querySelector('.edge');
 const inn=cl((t-a)/0.34),out=cl((t-(b-0.2))/0.2);
 if(t<a||t>b){el.style.visibility='hidden';return}el.style.visibility='visible';
 // máscara que barre detrás de un borde: entra de izquierda a derecha, sale barriendo igual
 const L=out>0?eo(out)*100:0,Rr=(1-eo(inn))*100;el.style.clipPath='inset(-20px '+Rr+'% -20px '+L+'%)';
 const x=out>0?L:100-Rr;edge.style.left=(x/100*el.clientWidth)+'px';edge.style.opacity=(inn<1||out>0)?1:0;el.style.transform='translateY('+((1-eb(inn))*18)+'px)'})}
function set_(t){
 const si=SC.findIndex(([a,b])=>t>=a&&t<b);const s=Math.max(si,0);const ts=t-SC[s][0];const dur=SC[s][1]-SC[s][0];
 // fondo: resplandor que cambia de color por escena + parallax de rayos
 $('glow').style.background='radial-gradient(closest-side,'+GL[s]+'66,transparent)';$('glow').style.transform='translate('+(Math.sin(t*.5)*40)+'px,'+(Math.cos(t*.4)*30)+'px)';
 R.forEach((r,i)=>{r.e.style.transform='rotate('+(r.a+Math.sin(t*.35+r.ph)*5)+'deg)';r.e.style.opacity=0.55+0.4*Math.sin(t*.6+i)});
 D.forEach(d=>{const y=(d.y-t*d.v+3840)%1960-20;d.e.style.transform='translate('+(d.x+Math.sin(t*.8+d.ph)*24*(d.v/34))+'px,'+y+'px)'});
 // cámara: empuje lento + sigue lo importante
 let fx=0,fy=0,zs=1+0.07*(ts/Math.max(dur,1));
 if(s==2){const i=t>=t_pina?3:t>=t_man?2:t>=t_ber?1:0;fx=-(i-1.5)*12}
 if(s==4){const i=t>=t_pach?3:t>=t_alm?2:t>=t_amb?1:0;fx=-(i-1.5)*12}
 if(s==5){fx=Math.sin(t*38)*(ts<0.5?12*(1-ts/0.5):0)}
 const cam=$('cam');cam.style.transform='translate('+fx+'px,'+fy+'px) scale('+zs+')';
 // barra de íconos: se enciende uno por uno con rebote
 [[ 'c1',t_emp+0.2],['c2',t_fam+0.2],['c3',t_ahora],['c4',t_ins]].forEach(([id,a])=>{const q=eb((t-a)/0.5),on=t>=a;const c=$(id);c.style.borderColor=on?'#f2c14e':'#26405f';c.style.boxShadow=on?'0 0 30px rgba(242,193,78,.55)':'none';c.style.transform='scale('+(on?1+0.18*Math.sin(cl((t-a)/0.5)*Math.PI)+Math.sin(t*3)*0.02:1)+')'});
 $('lock').textContent=t>=t_ahora?'🔓':'🔒';$('rot').style.borderColor=t>=t_ahora?'#43d6c4':'#e24c4c';$('rot').style.transform='translateY('+Math.sin(t*2)*3+'px)';
 $('bar').style.opacity=cl(t/0.5);$('bar').style.transform='translateY('+((1-eo(t/0.7))*-160)+'px)';
 cap(t);
 // botella: silueta con "?" al inicio → se revela con destello en 'Aventus'
 const bt=$('bt'),bs=$('bts');const rev=cl((t-t_av)/0.45);const fl=t>=t_av&&t<t_av+0.5?(1-(t-t_av)/0.5):0;$('flash').style.opacity=0.85*fl*fl;
 let bx=0,by=0,bsc=1,bo=1,brot=Math.sin(t*1.3)*2;
 if(s==0){bsc=0.95+0.05*eo(t/1.2);by=-20+Math.sin(t*1.8)*12;bo=cl(t/0.5)}
 if(s==1){bsc=0.98*eb((t-t_av)/0.7);by=-30+Math.sin(t*1.8)*10;bx=t>=t_nap-0.2?-300*eo((t-t_nap+0.2)/0.6):0;bsc*=t>=t_nap-0.2?1-0.28*eo((t-t_nap+0.2)/0.6):1}
 if(s==2||s==3||s==4){bsc=0.4;by=185+Math.sin(t*1.8)*6;if(s==3)bx=330}
 if(s==5){bsc=0.5;by=60;bo=0}
 if(s==6){bsc=0.6;by=110;bx=0;bo=cl((t_dicen-t)/0.3)}
 if(s==7){bo=0}
 if(s==8){bsc=0.95*eb((t-SC[8][0])/0.7);by=-10+Math.sin(t*1.8)*8;bx=-170}
 if(s==9){bsc=0.6;by=100;bx=-250*eo((t-SC[9][0])/0.6);bo=cl((SC[9][0]+0.5-t)/0.4)}
 if(s==10){bo=0}
 const base='translate('+bx+'px,'+by+'px) scale('+bsc+') rotate('+brot+'deg)';
 bt.style.transform=base;bs.style.transform=base;bt.style.opacity=(s==0&&t<t_av?0:rev)*bo;bs.style.opacity=(s==0&&t<t_av?1:1-rev)*(s<=1?1:0);bt.style.filter='drop-shadow(0 0 '+(30+20*Math.sin(t*2))+'px '+GL[s]+'aa)';bs.style.filter='drop-shadow(0 0 40px #1e6bd6aa)';
 if(s==1&&t<t_av)bt.style.opacity=0;
 // ESCENA 2: año + Napoleón
 const an=$('anio');const aq=eb((t-(t_av+0.9))/0.6);set(an,cl((t-(t_av+0.9))/0.2)*(t>=t_nap-0.3?cl((t_nap-0.1-t)/0.3):1),0,-10+(1-cl(aq,0,1.1))*-120,0.8+0.2*aq,0);
 an.style.display='none';
 const nq=eb((t-(t_nap-0.2))/0.7);set($('nap'),cl((t-(t_nap-0.2))/0.25)*cl((t_abre-0.3-t)/0.3),150*(1-nq),0,(0.8+0.2*nq)*1,0);$('nap').style.left='400px';$('nap').style.width='600px';$('nap').style.height='500px';$('nap').style.top='-20px';$('nap').style.backgroundImage=IMN?'url("'+IMN+'")':'none';$('nap').style.backgroundPosition='center '+(10+ts*3)+'%';$('nap').style.transform+=' translateX('+(Math.sin(t*1.1)*8)+'px)';
 // ESCENA 3-5: medallones
 tier('t1',t,t_abre,t_luego-0.2);tier('t2',t,t_luego,t_fondo-0.6);tier('t3',t,t_fondo-0.5,t_ahora-0.2);
 [['grosella',t_gro],['bergamota',t_ber],['manzana',t_man],['pina',t_pina]].forEach(([k,a],i)=>medShow(k,t,a-0.1,4,i,75,t_luego-0.15));
 medShow('abedul',t,t_abe-0.1,1,0,80,t_fondo-0.55);
 [['musgo',t_mus],['ambar',t_amb],['almizcle',t_alm],['pachuli',t_pach]].forEach(([k,a],i)=>medShow(k,t,a-0.1,4,i,75,t_ahora-0.15));
 ['abedul'].forEach(k=>{const m=$('m_'+k);m.style.width='280px';m.querySelector('.ph').style.cssText+=';width:280px;height:280px';m.style.left=((1080-280)/2-70)+'px'});
 // humo del abedul
 // líquido del frasco por etapa (sube la intensidad)
 // ESCENA 6: problema: tres frascos casi iguales + ≠
 const q6=s==5?1:0;[['x1',0],['x2',1],['x3',2]].forEach(([id,i])=>{const el=$(id);const a=SC[5][0]+0.5+i*0.35;const q=eb((t-a)/0.5);el.style.left=(60+i*330)+'px';el.style.top=(600+(1-cl(q,0,1.1))*180+Math.sin(t*2+i)*7)+'px';el.style.opacity=(s==5?cl((t-a)/0.2):0)*cl((SC[5][1]-t)/0.3);el.style.transform='scale('+(0.4+0.6*q)+')';el.style.zIndex=3;el.querySelector('.bx').style.width='190px'});
 set($('neq'),s==5?cl((t-(t_cada-0.1))/0.2)*cl((SC[5][1]-t)/0.3):0,0,(1-eb((t-(t_cada-0.1))/0.5))*-80,1,0);$('neq').style.top='1000px';$('neq').style.fontSize='120px';
 // ESCENA 7: número, medalla y monedas
 const mq=eb((t-(t_dicen-0.1))/0.7);set($('medalla'),s==6?cl((t-(t_dicen-0.1))/0.2)*cl((SC[6][1]-t)/0.3):0,0,(1-cl(mq,0,1.1))*160,0.6+0.4*mq,(1-mq)*-20+Math.sin(t*2)*2);
 // número que se estampa sobre el frasco al decir "número"
 const nq2=eb((t-(t_num-0.05))/0.5);const nb=$('tg1');nb.innerHTML='<div class="tg" style="font-size:44px;padding:12px 26px">TANDA Nº 4817</div>';set(nb,s==6&&t<t_dicen-0.1?cl((t-(t_num-0.05))/0.15)*cl((t_dicen-0.15-t)/0.2):0,0,0,1.3-0.3*nq2,-6);nb.style.left='330px';nb.style.top='380px';nb.style.zIndex=4;
 const cn=$('coins');if(!cn.children.length){for(let i=0;i<22;i++){const c=document.createElement('div');c.className='coin';cn.appendChild(c)}}
 [...cn.children].forEach((c,i)=>{const a=t_car-0.05+i*0.07;const q=t-a;c.style.opacity=(q>0&&q<1.6)?1:0;c.style.left=(120+((i*149)%820))+'px';c.style.top=(620+q*800)+'px';c.style.transform='rotate('+(q*400)+'deg) scaleX('+Math.abs(Math.cos(q*9+i))+')'});
 // ESCENA 8: lotería (tragamonedas) con números que giran y se detienen distintos
 const sl=$('slot');set(sl,s==7?cl((t-SC[7][0])/0.3)*cl((SC[7][1]-t)/0.3):0,0,(1-eb((t-SC[7][0])/0.5))*120,1,0);
 const stops=[t_jug-1.6,t_jug-1.0,t_jug-0.4],fin=['07','21','13'];[0,1,2].forEach(i=>{const r=$('r'+i);const sp=t<stops[i];r.textContent=sp?String(Math.floor(t*26+i*37)%90+10):fin[i];r.style.transform='translateY('+(sp?((t*900)%24-12):(eb((t-stops[i])/0.4)-1)*60)+'px)'});
 // ESCENA 9: versión inspirada: frasco + sello + moneda tachada
 const iq=eb((t-(t_ins-0.2))/0.6);set($('ins'),s==8?cl((t-(t_ins-0.2))/0.2)*cl((SC[8][1]-t)/0.3):0,0,(1-cl(iq,0,1.1))*-100,0.7+0.3*iq,-4);$('ins').style.top='1070px';$('ins').style.left='-150px';
 const cq=eb((t-(t_fort-1.3))/0.6);set($('tcoin'),s==8?cl((t-(t_fort-1.3))/0.2)*cl((SC[8][1]-t)/0.3):0,0,(1-cl(cq,0,1.1))*120,0.5+0.5*cq,Math.sin(t*3)*3);
 const xq=cl((t-(t_fort-0.2))/0.35);set($('slash'),s==8&&t>t_fort-0.2?cl((SC[8][1]-t)/0.3):0,0,0,xq,-35);$('slash').style.transform='rotate(-35deg) scaleX('+eo(xq)+')';
 // ESCENA 10: datos del local
 const iw=eb((t-SC[9][0]-0.3)/0.7);set($('info'),s==9?cl((t-SC[9][0]-0.3)/0.2)*cl((SC[9][1]-t)/0.3):0,0,(1-cl(iw,0,1.1))*260,0.85+0.15*iw,0);$('info').style.transform+=' translateY('+Math.sin(t*2)*4+'px)';
 // ESCENA 11: comentario escribiéndose
 const txt='¿Cuál tanda es la mejor?';const n=Math.floor(cl((t-(t_cual+0.1))/(Math.max(0.5,(t_com-t_cual)*0.7)))*txt.length);$('cmt').textContent=txt.slice(0,n);$('cur').style.opacity=(Math.floor(t*2.5)%2)?0:1;
 set($('cm'),s==10?cl((t-SC[10][0])/0.25):0,0,(1-eb((t-SC[10][0])/0.5))*80,1,0);set($('fol'),s==10?cl((t-(t_com-0.2))/0.3):0,0,(1-eb((t-(t_com-0.2))/0.5))*40,1,0);
 // Salmita: abajo, siempre con micro movimiento; cambia de gesto por escena y sube a abrazar el frasco en la versión inspirada
 const ex=s<2?'pensativa':s<5?'feliz':s==5?'sorprendida':s==6?'sorprendida':s==7?'guiño':s==8?'emocionada':s==9?'celebrando':'guiño';sal(ex);
 const sa=$('sal');const sq=eb((t-(t_fam+0.5))/0.7);let sx=60,sy=900,sscale=0.62;
 if(s==1){sx=-35;sy=990;sscale=0.5}if(s==2||s==4){sx=800}if(s==5){sx=385;sy=960;sscale=0.5}if(s==8){sx=720;sy=900;sscale=0.7}if(s==9){sx=790;sy=1010;sscale=0.55}if(s==10){sx=385;sy=930;sscale=0.72}
 sa.style.left=sx+'px';sa.style.top=sy+'px';sa.style.opacity=cl((t-(t_fam+0.5))/0.3);sa.style.transform='translateY('+((1-cl(sq,0,1.1))*320+Math.sin(t*3)*8)+'px) rotate('+(Math.sin(t*2.2)*4)+'deg) scale('+sscale+')';
}
window.set=set_;window.EV={caps:CAPS.map(c=>c[0]),sc:SC.map(x=>x[0]),med:[t_gro,t_ber,t_man,t_pina,t_abe,t_mus,t_amb,t_alm,t_pach],av:t_av,num:t_num,dicen:t_dicen,jug:t_jug,ins:t_ins,fort:t_fort,dur:DUR};
</script>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
const hp=path.join(DIR,'page.html');fs.writeFileSync(hp,html.replace(/\$\{IM(\w+)\}/g,'').replace('const W=','const IMN='+JSON.stringify(IM.napoleon)+';const IM='+JSON.stringify(IM)+';const W='));
p.on('console',m=>{const t=m.text();if(/CAP|rror/.test(t))console.log('page:',t)});p.on('pageerror',e=>console.log('PAGEERR',e.message));
await p.goto('file://'+hp,{waitUntil:'networkidle'});await p.waitForFunction(()=>window.EV,null,{timeout:60000});await p.evaluate(()=>document.fonts.ready);
{const ev=await p.evaluate(()=>window.EV);if(ev)fs.writeFileSync(DIR+'/ev.json',JSON.stringify(ev))}
// poner las fotos de los medallones
await p.evaluate(()=>{for(const k of Object.keys(IM)){const m=document.getElementById('m_'+k);if(m&&IM[k])m.querySelector('.ph').style.backgroundImage='url("'+IM[k]+'")'}});
if(process.env.STILLS){for(const t of process.env.STILLS.split(',')){await p.evaluate(x=>window.set(x),+t);await p.screenshot({path:path.join(OUT,'s'+String(t).replace('.','_')+'.jpg'),type:'jpeg',quality:85})}await b.close();console.log('stills');return}
const n=Math.ceil(FPS*DUR);for(let f=+(process.env.F0||0);f<Math.min(n,+(process.env.F1||1e9));f++){await p.evaluate(t=>window.set(t),f/FPS);await p.screenshot({path:path.join(OUT,'f'+String(f).padStart(4,'0')+'.jpg'),type:'jpeg',quality:90})}
await b.close();console.log('frames',n)})();
