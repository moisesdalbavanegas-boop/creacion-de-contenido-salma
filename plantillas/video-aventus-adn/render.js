// Video "Creed Aventus · la historia y el secreto de los lotes" (1080x1920, 30 fps, ~45 s). Sin música; sonidos aparte (sonidos.py).
// Uso (desde la raíz del repo):  AV_DIR=/tmp/adn node plantillas/video-aventus-adn/render.js /tmp/adn/frames   (F0/F1 = rango de cuadros)
// Necesita en AV_DIR: voz/w.json (palabras con tiempos) y assets/ (botella.png, sil_fill.png, sil_outline.png y fotos .jpg de las notas).
// Reglas de Moisés (22-dic): rebote al final de cada entrada, entradas escalonadas, parallax, micro movimiento, cámara que sigue lo importante,
// texto con máscara (sin pop ni fade), máx. 2 líneas, nada importante debajo de y≈1180.
const fs = require('fs'), path = require('path'); const { chromium } = require('playwright');
const DIR = process.env.AV_DIR || '/tmp/adn'; const OUT = process.argv[2] || DIR + '/frames'; fs.mkdirSync(OUT, { recursive: true });
const WORDS = JSON.parse(fs.readFileSync(DIR + '/voz/w.json', 'utf8')); const FPS = 30; const DUR = WORDS[WORDS.length - 1].e + 1.3;
const JS = fs.readFileSync(path.join(__dirname, '../../mascota/svg/salmita.js'), 'utf8');
const A = n => 'file://' + DIR + '/assets/' + n;
const MASK = 'data:image/png;base64,' + fs.readFileSync(DIR + '/assets/sil_fill.png').toString('base64');
const FONT = '<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@500;700;800&family=Playfair+Display:ital,wght@0,800;1,700&family=JetBrains+Mono:wght@700&display=swap" rel="stylesheet">';
const photo = (k, size) => `<div class="chip" style="width:${size}px;height:${size}px;background-image:url('${A(k + '.jpg')}')"></div>`;
// una botella real con anillos que giran (fondo y frente)
const ring = (cls) => `<svg class="${cls}" viewBox="0 0 400 700" style="position:absolute;left:-30px;top:-50px;width:400px;height:700px;overflow:visible">${[0.2, 0.5, 0.82].map((f, i) => `<ellipse class="rg" data-i="${i}" cx="200" cy="${f * 600 + 50}" rx="190" ry="46" fill="none" stroke="#f3e6c4" stroke-width="2.5" stroke-linecap="round" transform="rotate(-8 200 ${f * 600 + 50})"/>`).join('')}</svg>`;
const bottle = (id) => `<div class="bt" id="${id}"><div class="rb">${ring('ringB')}</div><img class="out" src="${A('sil_outline.png')}"><div class="liq"></div><img class="ph" src="${A('botella.png')}"><div class="rf">${ring('ringF')}</div></div>`;
const html = `<!doctype html><meta charset=utf-8>${FONT}<style>
*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;background:#05060b;font-family:Poppins;color:#fff;position:relative}
#bg{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 38%,#16120a 0%,#07080d 55%,#030308 100%)}#glow{position:absolute;left:-200px;top:300px;width:1480px;height:1200px;border-radius:50%;filter:blur(50px)}
.ray{position:absolute;top:-300px;width:240px;height:2300px;background:linear-gradient(180deg,rgba(243,214,160,.13),rgba(243,214,160,0));transform-origin:50% 0}
.dust{position:absolute;border-radius:50%;background:#f3e6c4}
#cam{position:absolute;inset:0;transform-origin:50% 800px}
.abs{position:absolute;opacity:0}
.gold{color:#f2c14e}.mono{font-family:'JetBrains Mono',monospace;font-weight:700}
#hud{position:absolute;left:50px;right:50px;top:56px;height:200px}
#hud .r1{display:flex;justify-content:space-between;align-items:center;font-size:34px;letter-spacing:2px;font-weight:700}
#hud .pill{border:3px solid #f2c14e;color:#f2c14e;border-radius:40px;padding:8px 22px;font-size:32px;font-weight:800;letter-spacing:1px;white-space:nowrap}
#segs{display:flex;gap:10px;margin-top:22px}#segs i{flex:1;height:8px;border-radius:4px;background:#2a2a33;position:relative;overflow:hidden}#segs i b{position:absolute;left:0;top:0;bottom:0;background:#f2c14e;width:0}
#chap{margin-top:16px;font-size:38px;letter-spacing:4px;color:#cfc7b0;font-weight:800;text-align:center;height:46px;overflow:hidden}#chap span{display:block}
#cap{position:absolute;left:40px;right:40px;top:310px;height:220px;display:flex;align-items:center;justify-content:center;text-align:center}
.c{position:absolute;left:0;right:0;font-weight:800;font-size:88px;line-height:1.04;text-transform:uppercase;letter-spacing:-1px;text-shadow:0 6px 24px rgba(0,0,0,.7)}
.c.s{font-size:72px}.c em{font-style:normal;color:#f2c14e}
.edge{position:absolute;top:-10px;bottom:-10px;width:8px;background:#fff;box-shadow:0 0 22px #fff;opacity:0}
.bt{position:absolute;width:340px;height:600px;left:0;top:0;transform-origin:50% 50%}
.bt img{position:absolute;left:0;top:0;width:340px;height:600px}.bt .ph{filter:drop-shadow(0 20px 40px rgba(0,0,0,.7))}
.bt .liq{position:absolute;left:0;top:0;width:340px;height:600px;-webkit-mask:url('${MASK}') 0 0/100% 100% no-repeat;mask:url('${MASK}') 0 0/100% 100% no-repeat;overflow:hidden;background:rgba(255,255,255,.04)}
.bt .liq div{position:absolute;left:0;right:0;border-top:3px solid rgba(5,6,11,.9)}
.rb,.rf{position:absolute;left:0;top:0;width:340px;height:600px;pointer-events:none}
.chip{border-radius:50%;background:#1b2a40 center/cover;border:4px solid #f2c14e;box-shadow:0 0 22px rgba(242,193,78,.45);flex:none}
.row{position:absolute;display:flex;align-items:center;gap:16px;font-weight:800;font-size:46px;text-transform:uppercase;white-space:nowrap}
.hd{position:absolute;font-weight:800;font-size:36px;letter-spacing:3px;color:#f2c14e;white-space:nowrap}
#year{left:0;width:1080px;text-align:center;font-family:'Playfair Display';font-weight:800;font-size:210px;line-height:1;color:#f2c14e;text-shadow:0 0 60px rgba(242,193,78,.45)}
#nap{width:500px;height:330px;border-radius:26px;overflow:hidden;border:6px solid #f2c14e;background:#1b2a40 center 8%/cover;box-shadow:0 30px 70px rgba(0,0,0,.7)}
#nap .t{position:absolute;left:0;right:0;bottom:0;padding:16px;background:linear-gradient(0deg,rgba(0,0,0,.85),rgba(0,0,0,0));font-weight:800;font-size:42px;text-align:center;letter-spacing:2px}
.tag{display:inline-block;background:#f2c14e;color:#201400;font-weight:800;font-size:36px;letter-spacing:3px;padding:10px 28px;border-radius:40px}
.tag.t2{background:#43d6c4;color:#04201d}.tag.t3{background:#ece6d3;color:#222;border-radius:10px;font-size:34px}
#lock{left:440px;top:640px;width:200px;height:220px}
#ne{left:0;width:1080px;top:760px;text-align:center;font-weight:800;font-size:200px;color:#ff5d5d;line-height:1}
.gl{position:absolute;border-radius:50%;filter:blur(40px)}
#box{left:230px;top:660px;width:620px;height:400px}
#info{left:80px;right:80px;top:700px;padding:44px 50px;border-radius:44px;background:linear-gradient(160deg,#122340,#0a1226);border:5px solid #f2c14e;text-align:center;box-shadow:0 30px 80px rgba(0,0,0,.6)}
#info .a{font-weight:800;font-size:58px;line-height:1.1;color:#f2c14e}#info .b{font-weight:700;font-size:48px;margin-top:14px;line-height:1.15}#info .w{display:inline-block;margin-top:24px;background:#25d366;color:#052b12;font-weight:800;font-size:56px;padding:18px 46px;border-radius:70px}
#cm{left:80px;right:80px;top:700px;padding:34px 40px;border-radius:44px;background:#0f1b30;border:4px solid #f2c14e;font-weight:700;font-size:54px;display:flex;align-items:center;gap:20px;min-height:140px}
#cm .cur{display:inline-block;width:6px;height:60px;background:#fff;vertical-align:middle}
#fol{left:0;width:1080px;top:900px;text-align:center;font-weight:800;font-size:46px;letter-spacing:3px}#fol b{color:#f2c14e}
#sal{position:absolute;z-index:6;width:300px;left:70px;top:900px}#sal svg{width:100%;display:block}
#flash{position:absolute;inset:0;background:#fff;opacity:0;z-index:7}
#scan{left:340px;width:400px;height:6px;background:#fff;box-shadow:0 0 30px 8px rgba(243,214,160,.8)}
</style><body>
<div id=bg></div><div id=glow></div><div id=rays></div><div id=dust></div>
<div id=cam>
 ${bottle('hero')}
 <div class="abs mono" id="decod" style="left:0;width:1080px;top:556px;text-align:center;font-size:38px;letter-spacing:3px;color:#f2c14e">DECODIFICANDO ADN…</div>
 <div class="abs" id="scan"></div>
 <div class="abs" id="year">2010</div><div class="abs hd" id="y250" style="left:540px;width:500px;text-align:center;top:800px;font-size:40px;letter-spacing:1px;white-space:normal;line-height:1.15">PARA LOS 250 AÑOS<br>DE CREED</div>
 <div class="abs" id="nap"><div class="t">NAPOLEÓN</div></div><div class="abs" id="seg" style="left:530px;top:790px"><span class="tag t3" style="font-size:38px">SEGÚN OLIVIER CREED</span></div>
 <div id="rows"></div>
 <svg class="abs" id="lock" viewBox="0 0 100 110"><g id="shackle" style="transform-origin:74px 48px"><path d="M26 48 V32 a24 24 0 0 1 48 0 V48" fill="none" stroke="#f2c14e" stroke-width="10" stroke-linecap="round"/></g><rect x="14" y="46" width="72" height="56" rx="12" fill="#f2c14e"/><circle cx="50" cy="70" r="7" fill="#201400"/><rect x="46.5" y="72" width="7" height="16" rx="3" fill="#201400"/></svg>
 <div class="abs" id="ne">≠</div>
 <div class="abs" id="lA"></div><div class="abs" id="lB"></div>
 <div class="abs" id="box"><svg viewBox="0 0 620 400" width="620" height="400"><defs><linearGradient id="bx" x1="0" x2="1"><stop offset="0" stop-color="#f1ead8"/><stop offset="1" stop-color="#d8cfb6"/></linearGradient></defs>
  <polygon points="40,110 580,110 620,60 80,60" fill="#e4dcc4"/><rect x="40" y="110" width="540" height="270" rx="10" fill="url(#bx)"/><polygon points="580,110 620,60 620,330 580,380" fill="#bfb597"/>
  <rect x="70" y="140" width="190" height="14" rx="7" fill="#9a9072"/><rect x="70" y="168" width="130" height="14" rx="7" fill="#b3a98a"/>
  <rect x="330" y="290" width="220" height="62" rx="8" fill="#ffffff"/><text id="codeTxt" x="440" y="334" text-anchor="middle" font-family="JetBrains Mono" font-weight="700" font-size="40" fill="#1a1a1a" letter-spacing="3">A 12 B 34</text>
  <text x="440" y="280" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="34" fill="#6b6247" letter-spacing="2">CÓDIGO DE LOTE</text></svg>
  <div id="lens" style="position:absolute;left:0;top:0;width:150px;height:150px;border-radius:50%;border:10px solid #f2c14e;background:rgba(255,255,255,.12);box-shadow:0 0 40px rgba(242,193,78,.6)"></div>
  <div id="lensH" style="position:absolute;left:0;top:0;width:12px;height:80px;background:#f2c14e;border-radius:6px;transform-origin:50% 0"></div></div>
 <div class="abs" id="ej" style="left:0;width:1080px;top:1090px;text-align:center"><span class="tag t3">EJEMPLO DE CÓDIGO</span></div>
 <div class="abs" id="insp" style="left:0;width:1080px;top:600px;text-align:center"><span class="tag t2">VERSIÓN INSPIRADA EN AVENTUS</span></div>
 <div class="abs" id="info"><div class="a">GALERÍA POPULAR<br>DE VALLEDUPAR</div><div class="b">Locales G135 y G136<br>De 8 a. m. a 6 p. m.</div><div class="w">315 835 5822</div></div>
 <div class="abs" id="cm"><span id="cmt"></span><span class="cur" id="cur"></span></div><div class="abs" id="fol">SIGUE A <b>@PERFUM.SALMA</b></div>
</div>
<div id="hud"><div class="r1"><span>SALMA · HISTORIA #1</span><span class="pill" id="pill">SECRETO AL FINAL 🔒</span></div><div id="segs"><i><b></b></i><i><b></b></i><i><b></b></i><i><b></b></i></div><div id="chap"><span id="chapt"></span></div></div>
<div id="cap"></div><div id="flash"></div><div id="sal"></div>
<script>${JS}
const W=${JSON.stringify(WORDS)};const DUR=${DUR};
const nrm=s=>s.toLowerCase().replace(/[.,¿?:¡!…]/g,'');let _p=0;
function at(w,from){const a=from===undefined?_p:from;for(let i=a;i<W.length;i++){if(nrm(W[i].t)==nrm(w)){_p=i+1;return W[i].s}}return null}
// momentos clave (en orden de la voz)
const t_lo=0.06,t_guarda=at('guarda'),t_que=at('que',_p),t_llama=at('llama'),t_salio=at('Salió'),t_cuentan=at('cuentan'),t_oliv=at('Olivier'),t_nap=at('Napoleón'),
t_lee=at('lee'),t_fondo=at('fondo'),t_musgo=at('musgo'),t_amb=at('ámbar'),t_cor=at('corazón'),t_abe=at('abedul'),t_arr=at('arriba',_p),t_pina=at('piña'),t_gro=at('grosella'),t_ber=at('bergamota'),t_man=at('manzana'),
t_ahora=at('Ahora'),t_secreto=at('secreto'),t_cada=at('Cada'),t_unos=at('unos'),t_otros=at('otros'),t_porEso=at('Por'),t_cod=at('código'),
t_nos=at('Nosotros'),t_te=at('Te'),t_loc=at('locales'),t_y=at('tú'),t_com=at('Cuéntamelo');
const t_fin=W[W.length-1].e;
const SC=[0,t_llama-0.2,t_lee-0.2,t_ahora-0.2,t_nos-0.2,t_y-0.2,DUR];
const CHAP=['','CAP 1/4 · EL NACIMIENTO','CAP 2/4 · LA FÓRMULA','CAP 3/4 · EL SECRETO','CAP 4/4 · NOSOTROS','TU TURNO'];
const CAPS=[[t_lo,'Lo inspiró<br>un <em>emperador</em>'],[t_guarda-0.05,'Y guarda un<br><em>secreto</em>'],[t_que-0.05,'Que no viene<br>en la <em>etiqueta</em>'],
[t_llama-0.05,'Se llama<br><em>Aventus</em>'],[t_salio-0.05,'Salió en<br><em>2010</em>'],[t_cuentan-0.05,'Cuentan que se<br>inspiró en <em>Napoleón</em>'],
[t_lee-0.05,'Se lee de abajo<br><em>hacia arriba</em>'],[t_fondo-0.05,'De fondo:<br><em>musgo y ámbar</em>'],[t_cor-0.05,'En el corazón:<br><em>abedul ahumado</em>'],[t_arr-0.05,'Y arriba:<br><em>la fruta</em>'],
[t_ahora-0.05,'Ahora, el<br><em>secreto</em>'],[t_cada-0.05,'Cada lote huele<br><em>un poquito distinto</em>'],[t_unos-0.05,'Unos más<br><em>frutales</em>'],[t_otros-0.05,'Otros más<br><em>ahumados</em>'],[t_porEso-0.05,'Por eso buscan el<br><em>código del lote</em>'],
[t_nos-0.05,'Nosotros tenemos<br><em>nuestra inspirada</em>'],[t_te-0.05,'Te esperamos en la<br><em>Galería Popular</em>'],[t_loc-0.05,'Locales<br><em>G135 y G136</em>'],
[t_y-0.05,'¿Qué lote crees<br>que es <em>el mejor?</em>'],[t_com-0.05,'Cuéntamelo en<br><em>comentarios</em>']];
CAPS.sort((a,b)=>a[0]-b[0]);
const capEl=document.getElementById('cap');CAPS.forEach((c,i)=>{const d=document.createElement('div');d.className='c'+(c[1].replace(/<[^>]+>/g,'').length>26?' s':'');d.innerHTML=c[1]+'<div class="edge"></div>';d.id='cp'+i;capEl.appendChild(d)});
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),eo=x=>1-Math.pow(1-cl(x),3),eb=x=>{x=cl(x);const c=2.70158;return 1+c*Math.pow(x-1,3)+1.70158*Math.pow(x-1,2)};
const $=id=>document.getElementById(id);
// polvo y rayos (parallax)
const dust=$('dust');const rnd=(()=>{let s=11;return()=>(s=(s*16807)%2147483647)/2147483647})();const D=[];
for(let i=0;i<54;i++){const z=i%3;const e=document.createElement('div');e.className='dust';const sz=[3,6,12][z];e.style.cssText='width:'+sz+'px;height:'+sz+'px;opacity:'+[.3,.4,.2][z]+';filter:blur('+[0,0,3][z]+'px)';dust.appendChild(e);D.push({e,x:rnd()*1080,y:rnd()*1920,v:[14,34,90][z],ph:rnd()*6})}
const rays=$('rays');const R=[];for(let i=0;i<5;i++){const e=document.createElement('div');e.className='ray';e.style.left=(60+i*230)+'px';rays.appendChild(e);R.push({e,a:-14+i*7,ph:i})}
// capas del frasco (de abajo hacia arriba): [nombre, color, alto, momento]
const LAY=[['musgo','#4f7a3a',46,t_musgo],['ambar','#c9a96a',46,t_amb],['abedul','#8c7a66',74,t_abe],['pina','#f4c430',42,t_pina],['grosella','#7a35a8',42,t_gro],['bergamota','#d6df4a',42,t_ber],['manzana','#79c142',42,t_man]];
const liq=$('hero').querySelector('.liq');let base=582;LAY.forEach((l,i)=>{const d=document.createElement('div');d.id='ly'+i;d.style.background=l[1];liq.appendChild(d)});
// filas de notas (columna derecha)
const ROWS=[['hd','01 · SALIDA',600,t_pina-0.15],['pina','Piña',640,t_pina],['grosella','Grosella negra',694,t_gro],['bergamota','Bergamota',748,t_ber],['manzana','Manzana',802,t_man],
['hd','02 · CORAZÓN',862,t_abe-0.15],['abedul','Abedul ahumado',902,t_abe],['hd','03 · FONDO',962,t_musgo-0.15],['musgo','Musgo de roble',1002,t_musgo],['ambar','Ámbar gris',1056,t_amb]];
const rowsEl=$('rows');ROWS.forEach((r,i)=>{const d=document.createElement('div');d.id='rw'+i;if(r[0]=='hd'){d.className='hd';d.textContent=r[1]}else{d.className='row';d.innerHTML=${JSON.stringify('')}+'<div class="chip" style="width:48px;height:48px;background-image:url(\\''+IMG[r[0]]+'\\')"></div><span>'+r[1]+'</span>'}d.style.left='430px';d.style.top=r[2]+'px';d.style.opacity=0;rowsEl.appendChild(d)});
// lotes A y B (frascos reales con brillo distinto)
function lote(id,col,lab,chips){const e=$(id);e.style.cssText='left:0;top:0;width:340px;height:600px';e.innerHTML='<div class="gl" style="left:-30px;top:120px;width:400px;height:420px;background:'+col+'"></div><img src="'+IMG.botella+'" style="position:absolute;left:0;top:0;width:340px;height:600px;filter:drop-shadow(0 20px 40px rgba(0,0,0,.7))">'+chips+'<div style="position:absolute;left:0;width:340px;top:620px;text-align:center"><span class="tag">'+lab+'</span></div>'}
lote('lA','rgba(255,170,0,.55)','LOTE A',['pina','manzana'].map((k,i)=>'<div class="chip oc" data-i="'+i+'" style="position:absolute;width:84px;height:84px;background-image:url(\\''+IMG[k]+'\\')"></div>').join(''));
lote('lB','rgba(150,160,170,.5)','LOTE B','<div class="chip oc" data-i="0" style="position:absolute;width:84px;height:84px;background-image:url(\\''+IMG.abedul+'\\')"></div><div class="smk" style="position:absolute;left:60px;top:0;width:220px;height:200px"></div>');
$('lB').querySelector('.tag').className='tag t2';
const smk=$('lB').querySelector('.smk');for(let i=0;i<7;i++){const s=document.createElement('div');s.style.cssText='position:absolute;border-radius:50%;background:rgba(210,215,222,.35);filter:blur(14px);width:'+(60+i*8)+'px;height:'+(60+i*8)+'px';smk.appendChild(s)}
// Salmita
let curE='';function sal(e){const s=$('sal');if(curE!=e){s.innerHTML=salmita(e,{halo:false});curE=e}}
const set=(el,o,x,y,s,r)=>{el.style.opacity=o;el.style.transform='translate('+(x||0)+'px,'+(y||0)+'px) scale('+(s==null?1:s)+') rotate('+(r||0)+'deg)'};
const place=(el,cx,cy,w,h,s,extra)=>{el.style.left=(cx-w/2)+'px';el.style.top=(cy-h/2)+'px';el.style.transform='scale('+s+')'+(extra||'')};
function cap(t){CAPS.forEach((c,i)=>{const el=$('cp'+i);const a=c[0],b=i<CAPS.length-1?CAPS[i+1][0]:DUR;const edge=el.querySelector('.edge');
 const inn=cl((t-a)/0.34),out=cl((t-(b-0.2))/0.2);
 if(t<a||t>b){el.style.visibility='hidden';return}el.style.visibility='visible';
 const L=out>0?eo(out)*100:0,Rr=(1-eo(inn))*100;el.style.clipPath='inset(-20px '+Rr+'% -20px '+L+'%)';
 const x=out>0?L:100-Rr;edge.style.left=(x/100*el.clientWidth)+'px';edge.style.opacity=(inn<1||out>0)?1:0;el.style.transform='translateY('+((1-eb(inn))*18)+'px)'})}
const GL=['#7a5a1e','#8a6a2a','#2e5a2a','#4a4a55','#1f4f78','#5a3a78'];
function set_(t){
 const si=SC.findIndex((a,i)=>i<SC.length-1&&t>=a&&t<SC[i+1]);const s=Math.max(si,0);const ts=t-SC[s],dur=SC[s+1]-SC[s];
 $('glow').style.background='radial-gradient(closest-side,'+GL[s]+'88,transparent)';$('glow').style.transform='translate('+(Math.sin(t*.5)*40)+'px,'+(Math.cos(t*.4)*30)+'px)';
 R.forEach((r,i)=>{r.e.style.transform='rotate('+(r.a+Math.sin(t*.35+r.ph)*5)+'deg)';r.e.style.opacity=0.5+0.4*Math.sin(t*.6+i)});
 D.forEach(d=>{const y=(d.y-t*d.v+3840)%1960-20;d.e.style.transform='translate('+(d.x+Math.sin(t*.8+d.ph)*24*(d.v/34))+'px,'+y+'px)'});
 // cámara: empuje lento y desplazamiento hacia lo que se nombra
 let fx=0,fy=0;const zs=1+0.05*(ts/Math.max(dur,1));
 if(s==2){const k=[t_musgo,t_amb,t_abe,t_pina,t_gro,t_ber,t_man].filter(x=>t>=x).length;fy=-Math.min(k,7)*(-3)}
 $('cam').style.transform='translate('+fx+'px,'+fy+'px) scale('+zs+')';
 // HUD
 $('hud').style.opacity=cl(t/0.4);$('hud').style.transform='translateY('+((1-eo(t/0.6))*-100)+'px)';
 [0,1,2,3].forEach(i=>{const b=document.querySelectorAll('#segs b')[i];const a=SC[i+1];const full=t>=SC[i+2]||(i==3&&s==5);b.style.width=(full?100:(s==i+1?cl(ts/dur)*100:(s>i+1?100:0)))+'%'});
 const ct=$('chapt');if(ct.textContent!=CHAP[s]){ct.textContent=CHAP[s]}$('chap').style.opacity=CHAP[s]?1:0;
 $('pill').textContent=t>=t_cada?'SECRETO REVELADO 🔓':'SECRETO AL FINAL 🔒';$('pill').style.borderColor=t>=t_cada?'#43d6c4':'#f2c14e';$('pill').style.color=t>=t_cada?'#43d6c4':'#f2c14e';
 cap(t);
 // === FRASCO HÉROE ===
 const h=$('hero'),out=h.querySelector('.out'),ph=h.querySelector('.ph');
 const rev=t_guarda+0.55; // se revela con destello al decir "secreto"
 const rq=eb((t-rev)/0.8);let cx=540,cy=880,sc=1,ro=0;
 if(s==0){sc=0.98+0.02*Math.sin(t*1.5);cy=880+Math.sin(t*1.6)*8}
 if(s==1){const q=eo((t-SC[1])/0.7);cx=540-250*q;cy=880-10*q+Math.sin(t*1.6)*6;sc=1-0.12*q}
 if(s==2){const q=eo((t-SC[2])/0.6);cx=250;cy=895;sc=0.88+0.02*q;if(t<SC[2]+0.6){cx=290-40*q}}
 if(s>=3){const q=1-eo((t-SC[3])/0.4);sc=(0.9)*q;cx=250;cy=895}
 ro=Math.sin(t*1.3)*1.4;
 place(h,cx,cy,340,600,sc,' rotate('+ro+'deg)');
 const photoOp=s==0?cl((t-rev)/0.25):s==2?(t<SC[2]+0.5?1-cl((t-SC[2])/0.5):0):s==1?1:0;
 ph.style.opacity=photoOp;ph.style.transform='scale('+(s==0?0.9+0.1*cl(rq,0,1.2):1)+')';
 out.style.opacity=s==0?(t<rev?0.4+0.6*(0.5+0.5*Math.sin(t*5)):cl(1-(t-rev)/0.4)):s==2?cl((t-SC[2])/0.5):0;out.style.filter='drop-shadow(0 0 14px #f2c14e)';
 h.style.opacity=s>=3?cl(sc*3):cl(t/0.4);
 h.querySelectorAll('.rb,.rf').forEach(e=>e.style.opacity=(s==0&&t>=rev)||s==1?cl((t-rev)/0.4):0);
 h.querySelectorAll('.rg').forEach(e=>{const i=+e.dataset.i;e.setAttribute('ry',46+14*Math.sin(t*1.6+i*1.4));e.setAttribute('stroke-dasharray',(i%2?'260 80':'420 120'));e.setAttribute('stroke-dashoffset',-t*(90+i*40));e.setAttribute('stroke-opacity',0.85)});
 h.querySelectorAll('.ringB path,.ringB ellipse').forEach(e=>e.style.clipPath='inset(0 0 50% 0)');h.querySelectorAll('.ringF ellipse').forEach(e=>e.style.clipPath='inset(50% 0 0 0)');
 // linea de escaneo y destello
 const sc0=cl((t-0.9)/1.5);$('scan').style.opacity=(s==0&&t>0.9&&t<rev-0.1)?1:0;$('scan').style.top=(590+sc0*560)+'px';
 const dc=$('decod');dc.style.opacity=s==0&&t>0.7?1:0;dc.textContent=t<rev?'DECODIFICANDO ADN'+'.'.repeat(1+Math.floor(t*3)%3):'ADN DECODIFICADO ✓';dc.style.color=t<rev?'#f2c14e':'#43d6c4';
 const fl=t>=rev&&t<rev+0.5?1-(t-rev)/0.5:0;$('flash').style.opacity=0.8*fl*fl;
 // === ESCENA 1: año y Napoleón ===
 const yq=eb((t-t_salio)/0.7);const yv=Math.round(2000+10*eo((t-t_salio)/0.9));
 const y=$('year');y.textContent=yv;set(y,cl((t-t_salio)/0.2)*(s==1?1:0),230,0,0.8+0.2*yq,0);y.style.top='560px';y.style.left='0';y.style.width='1080px';y.style.textAlign='center';y.style.transform='translate(250px,'+((1-cl(yq,0,1.1))*-60)+'px) scale('+(0.8+0.2*yq)+')';
 const y2=$('y250');const q2=eb((t-(t_salio+0.9))/0.6);set(y2,cl((t-(t_salio+0.9))/0.2)*(s==1?1:0),0,(1-cl(q2,0,1.1))*40,1,0);y2.style.left='550px';y2.style.top='770px';y2.style.width='480px';y2.style.textAlign='center';
 const sg=$('seg');const q3=eb((t-t_oliv)/0.6);set(sg,cl((t-t_oliv)/0.2)*(s==1?1:0),0,(1-cl(q3,0,1.1))*50,1,0);sg.style.top='880px';sg.style.left='540px';
 const nq=eb((t-(t_nap-0.35))/0.8);const np=$('nap');set(np,cl((t-(t_nap-0.35))/0.25)*(s==1?cl((SC[2]-t)/0.3):0),(1-nq)*260,0,0.85+0.15*nq,(1-nq)*6+Math.sin(t*1.2)*0.6);np.style.left='530px';np.style.top='945px';np.style.backgroundPosition='center '+(8+ts*1.2)+'%';np.style.height='225px';
 // === ESCENA 2: capas ===
 let acc=0;LAY.forEach((l,i)=>{const d=$('ly'+i);const q=eb((t-(l[3]-0.1))/0.7);const hh=l[2]*cl(q,0,1.08);d.style.bottom=(600-base+acc)+'px';d.style.height=hh+'px';d.style.display=hh<2?'none':'block';acc+=l[2]});
 // el líquido sube con ondas suaves
 liq.style.opacity=s==2||(s==1&&false)?1:(s>=3?cl(1-(t-SC[3])/0.3):0);
 ROWS.forEach((r,i)=>{const e=$('rw'+i);const a=r[3];const q=eb((t-a)/0.5);const vis=s==2?cl((t-a)/0.15):(s>=3?cl(1-(t-SC[3])/0.3)*1:0);
  e.style.opacity=vis;e.style.transform='translateX('+((1-cl(q,0,1.1))*70)+'px)';e.style.clipPath='inset(-10px '+((1-eo((t-a)/0.4))*100)+'% -10px 0)';if(s>=3)e.style.opacity=cl(1-(t-SC[3])/0.3)});
 // === ESCENA 3: candado, ≠, lotes, caja ===
 const lq=eb((t-t_ahora)/0.7);const lk=$('lock');const un=cl((t-t_cada)/0.4);
 set(lk,cl((t-t_ahora)/0.2)*(s==3&&t<t_cada+0.7?1:0)*(t<t_cada+0.4?1:cl((t_cada+0.7-t)/0.3)),0,(1-cl(lq,0,1.1))*-120+(t>=t_cada?-un*60:0),(0.6+0.4*lq)*(1-0.3*un),(1-cl(lq))*-20+Math.sin(t*2)*2);
 lk.style.left='440px';lk.style.top='650px';$('shackle').style.transform='translateY('+(-un*10)+'px) rotate('+(un*32)+'deg)';
 const nq4=eb((t-(t_cada+0.7))/0.6);const ne=$('ne');set(ne,cl((t-(t_cada+0.7))/0.2)*(s==3&&t<t_porEso-0.1?1:0)*cl((t_porEso-0.1-t)/0.3),0,(1-cl(nq4,0,1.1))*-120,0.6+0.4*nq4,Math.sin(t*3)*2);ne.style.top='760px';
 [['lA',t_unos,235],['lB',t_otros,845]].forEach(([id,a0,cxx],k)=>{const a=t_cada+0.75+k*0.25;const hot=cl((t-a0)/0.4);const e=$(id);const q=eb((t-a)/0.7);e.querySelector('.gl').style.opacity=0.25+0.75*hot;e.querySelectorAll('.oc,.smk').forEach(c=>c.style.opacity=hot);const vis=s==3?cl((t-a)/0.2)*(t<t_porEso-0.1?1:cl((t_porEso+0.2-t)/0.3)):0;
  const sl=t>=t_porEso-0.1?eo((t-(t_porEso-0.1))/0.4)*(k?400:-400):0;
  place(e,cxx+sl,850,340,600,0.76*(0.7+0.3*cl(q,0,1.1)),' rotate('+((1-cl(q,0,1.1))*(k?10:-10)+Math.sin(t*1.5+k)*1.5)+'deg)');e.style.opacity=vis;e.style.zIndex=2;
  e.querySelectorAll('.oc').forEach(c=>{const i=+c.dataset.i;const ang=t*1.8+i*3.1+k;c.style.left=(128+Math.cos(ang)*150)+'px';c.style.top=(60+Math.sin(ang)*40+i*80)+'px'});});
 smk.querySelectorAll('div').forEach((d,i)=>{const p=(t*0.35+i/7)%1;d.style.left=(40+Math.sin(t+i)*40)+'px';d.style.top=(160-p*190)+'px';d.style.opacity=Math.sin(p*Math.PI)});
 const bq=eb((t-t_cod)/0.7);const bx=$('box');const bv=s==3?cl((t-t_cod)/0.2):0;place(bx,540,870,620,400,1.05*(0.7+0.3*cl(bq,0,1.1)),' rotate('+((1-cl(bq,0,1.1))*-8)+'deg)');bx.style.opacity=bv;
 const lp=cl((t-(t_cod+0.8))/1.3);const lens=$('lens'),lh=$('lensH');const lx=60+Math.sin(lp*Math.PI*1.2)*40+lp*300,ly=210+Math.sin(lp*Math.PI*2)*18+lp*10;lens.style.left=lx+'px';lens.style.top=ly+'px';lh.style.left=(lx+120)+'px';lh.style.top=(ly+120)+'px';lh.style.transform='rotate(-45deg)';
 lens.style.opacity=lh.style.opacity=bv*(t>t_cod+0.6?1:0);
 const ej=$('ej');set(ej,cl((t-(t_cod+0.5))/0.2)*(s==3?1:0),0,0,1,0);ej.style.top='1100px';
 // === ESCENA 4: local ===
 const iq=eb((t-(t_nos+0.25))/0.7);const inf=$('info');set(inf,cl((t-(t_nos+0.25))/0.2)*(s==4?cl((SC[5]-t)/0.3):0),0,(1-cl(iq,0,1.1))*200,0.88+0.12*iq,0);inf.style.top='670px';inf.style.transform+=' translateY('+Math.sin(t*2)*4+'px)';
 const pq=eb((t-t_nos)/0.6);const ip=$('insp');set(ip,cl((t-t_nos)/0.2)*(s==4?cl((SC[5]-t)/0.3):0),0,(1-cl(pq,0,1.1))*-60,1,0);ip.style.top='585px';
 // === ESCENA 5: comentario ===
 const txt='¿Cuál lote es el mejor?';const n=Math.floor(cl((t-(t_y+0.1))/Math.max(0.5,(t_com-t_y)*0.75))*txt.length);$('cmt').textContent=txt.slice(0,n);$('cur').style.opacity=(Math.floor(t*2.5)%2)?0:1;
 const cm=$('cm');set(cm,cl((t-SC[5])/0.25)*(s==5?1:0),0,(1-eb((t-SC[5])/0.5))*80,1,0);cm.style.top='640px';
 const fo=$('fol');set(fo,cl((t-(t_com-0.2))/0.3)*(s==5?1:0),0,(1-eb((t-(t_com-0.2))/0.5))*40,1,0);fo.style.top='850px';
 // === SALMITA ===
 const ex=s==0?'pensativa':s==1?'sorprendida':s==2?'feliz':s==3?(t<t_cada?'sorprendida':'guiño'):s==4?'celebrando':'guiño';sal(ex);
 const saE=$('sal');let sx=-40,sy=1010,ss=0.5,so=0;
 if(s==1){so=0}
 if(s==2){sx=730;sy=1030;ss=0.5;so=cl((t-t_arr)/0.4)*cl((SC[3]-t)/0.3)}
 if(s==3){sx=385;sy=985;ss=0.5;so=cl((t-t_cada-0.4)/0.4)*(t<t_porEso-0.1?1:cl((t_porEso+0.2-t)/0.3))}
 if(s==4){sx=730;sy=960;ss=0.65;so=cl((t-(t_nos+0.6))/0.4)}
 if(s==5){sx=385;sy=930;ss=0.7;so=cl((t-SC[5]-0.3)/0.4)}
 const sq=eb((t-(SC[s]+0.5))/0.7);saE.style.left=sx+'px';saE.style.top=sy+'px';saE.style.opacity=so;
 saE.style.transform='translateY('+((1-cl(sq,0,1.1))*220+Math.sin(t*3)*8)+'px) rotate('+(Math.sin(t*2.2)*4)+'deg) scale('+ss+')';
}
window.set=set_;
window.EV={caps:CAPS.map(c=>c[0]),sc:SC,rev:t_guarda+0.55,salio:t_salio,oliv:t_oliv,nap:t_nap-0.35,lay:LAY.map(l=>l[3]),ahora:t_ahora,cada:t_cada,unos:t_unos,otros:t_otros,cod:t_cod,nos:t_nos,y:t_y,com:t_com,fin:t_fin,dur:DUR};
</script>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const IMGS = {}; for (const k of ['grosella', 'bergamota', 'manzana', 'pina', 'abedul', 'musgo', 'ambar', 'napoleon']) IMGS[k] = A(k + '.jpg'); IMGS.botella = A('botella.png');
  const hp = path.join(DIR, 'page.html');
  fs.writeFileSync(hp, html.replace('const W=', 'const IMG=' + JSON.stringify(IMGS) + ';const W='));
  p.on('console', m => { const t = m.text(); if (/rror/.test(t)) console.log('page:', t) }); p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('file://' + hp, { waitUntil: 'networkidle' }); await p.waitForFunction(() => window.EV, null, { timeout: 60000 }); await p.evaluate(() => document.fonts.ready);
  await p.evaluate(() => { document.getElementById('nap').style.backgroundImage = 'url("' + IMG.napoleon + '")'; });
  { const ev = await p.evaluate(() => window.EV); if (ev) fs.writeFileSync(DIR + '/ev.json', JSON.stringify(ev)) }
  if (process.env.STILLS) { for (const t of process.env.STILLS.split(',')) { await p.evaluate(x => window.set(x), +t); await p.screenshot({ path: path.join(OUT, 's' + String(t).replace('.', '_') + '.jpg'), type: 'jpeg', quality: 85 }) } await b.close(); console.log('stills'); return }
  const n = Math.ceil(FPS * DUR); for (let f = +(process.env.F0 || 0); f < Math.min(n, +(process.env.F1 || 1e9)); f++) { await p.evaluate(t => window.set(t), f / FPS); await p.screenshot({ path: path.join(OUT, 'f' + String(f).padStart(4, '0') + '.jpg'), type: 'jpeg', quality: 90 }) }
  await b.close(); console.log('frames', n)
})();
