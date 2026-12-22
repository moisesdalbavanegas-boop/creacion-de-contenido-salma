// Carrusel Kit Nochebuena sin fotos del local. Uso (desde la raíz del repo): node contenido/carruseles/2026-12-22-kit-nochebuena/generar.js
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const JS=fs.readFileSync('mascota/svg/salmita.js','utf8');const OUT=__dirname;
const FONT='<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">';
const css=`*{margin:0;box-sizing:border-box}body{width:1080px;height:var(--h);overflow:hidden;font-family:Poppins;position:relative;color:#7A1E2C;
background:repeating-linear-gradient(135deg,#12382c 0 60px,#174536 60px 120px)}
.tag{position:absolute;left:80px;right:80px;top:50%;transform:translateY(-50%);height:1130px;background:#FAF0DE;border-radius:150px 150px 40px 40px;box-shadow:0 26px 60px rgba(0,0,0,.45);padding:150px 70px 60px;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:34px}
.tag:before{content:'';position:absolute;inset:24px;border:4px solid #D9A35E;border-radius:130px 130px 24px 24px}
.hoyo{position:absolute;top:58px;left:50%;margin-left:-36px;width:72px;height:72px;border-radius:50%;background:#12382c;border:10px solid #D9A35E}
.cinta{position:absolute;left:50%;margin-left:-13px;top:0;width:26px;height:calc(50% - 565px + 90px);background:#7A1E2C;z-index:2}
.k{font-weight:700;letter-spacing:7px;font-size:34px;color:#8a5a1f}
h1{font-family:'Playfair Display';font-weight:900;font-size:112px;line-height:1.06}h1 i{color:#8a5a1f}
.p{font-size:46px;line-height:1.35;color:#0B0806}.precio{font-family:'Playfair Display';font-weight:900;font-size:150px;line-height:1;font-feature-settings:'lnum'}
.mas{background:#7A1E2C;color:#FAF0DE;border-radius:36px;padding:30px 50px;font-size:52px;font-weight:700;line-height:1.25}
.ch{display:flex;flex-wrap:wrap;gap:22px;justify-content:center}.ch span{border:4px solid #D9A35E;background:#fff;border-radius:60px;padding:16px 34px;font-size:42px;font-weight:600;color:#0B0806}
.wa{background:#7A1E2C;color:#FAF0DE;border-radius:80px;padding:26px 52px;font-size:56px;font-weight:700}
.m{width:230px;flex:none}.m svg{width:100%;height:auto;display:block}`;
const S=[
['emocionada',`<div class="k">KIT NOCHEBUENA</div><h1>¿Vas a regalar original? Te damos <i>ñapa</i>.</h1><div class="m"></div>`],
['',`<div class="k">EL REGALO</div><h1 style="font-size:88px">Original como Mandarin Sky</h1><div class="precio">$200.000</div><div class="mas">+ un 30 ml de regalo</div><div class="p">Uno pa' regalar y otro pa' ti</div>`],
['guiño',`<div class="k">LA ÑAPA</div><h1 style="font-size:76px">El aroma del 30 ml lo escoges <i>tú</i></h1><div class="ch"><span>Vainilla Freak</span><span>Yara</span><span>Khamrah Qahwa</span><span>9PM</span><span>Choco Overdose</span></div><div class="p" style="font-size:38px">Preparados inspirados en esos aromas</div><div class="m" style="width:125px"></div>`],
['',`<div class="k">VEN A OLERLOS</div><h1 style="font-size:92px">Te lo envolvemos ahí mismo</h1><div class="p"><b>Galería Popular de Valledupar</b><br>Locales G135 y G136<br>Abrimos de 8 a. m. a 6 p. m.</div><div class="p" style="font-size:40px">Apártalo por WhatsApp</div><div class="wa">315 835 5822</div>`]];
(async()=>{const b=await chromium.launch();
for(const [red,h] of [['ig',1350],['tiktok',1920]]){const p=await b.newPage({viewport:{width:1080,height:h}});p.on('pageerror',e=>console.log('ERR',String(e).slice(0,150)));
for(let i=0;i<4;i++){const [e,c]=S[i];
await p.setContent(`<!doctype html><meta charset=utf-8>${FONT}<style>:root{--h:${h}px}${css}</style><body><div class="cinta"></div><div class="tag"><div class="hoyo"></div>${c}</div><script>${JS};{const m=document.querySelector('.m');if(m)m.innerHTML=salmita('${e}',{halo:false})}</script>`,{waitUntil:'networkidle'});
await p.evaluate(()=>document.fonts.ready);
console.log(red,i+1,await p.evaluate(()=>{const t=document.querySelector('.tag');const m=document.querySelector('.m');return [t.scrollHeight<=t.clientHeight+1,m?Math.round(m.getBoundingClientRect().height):'sin-salmita',document.fonts.check('900 20px "Playfair Display"')&&[...document.fonts].some(f=>f.status=='loaded')]}));
await p.screenshot({path:path.join(OUT,`S2-01-${red}-0${i+1}.jpg`),type:'jpeg',quality:92});}}
await b.close()})();
