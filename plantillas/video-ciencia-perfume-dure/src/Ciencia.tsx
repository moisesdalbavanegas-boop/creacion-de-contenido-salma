// Video "La ciencia de que el perfume dure" · Salma Perfum · voz Federico
// Estilo ilustrado cálido: brazos y perfil que parecen de persona (SVG), piel de cerca en 3D, Salmita encima.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring, Audio, Img, staticFile, Easing} from 'remotion';
import WORDS from './words2.json';
import WARP from './warp.json';
import salmita from '../../../mascota/video/fuente/salmita.js';
import {Brazo, Bokeh, TONOS} from './Piezas';

export const FPS = 30;
export const DURACION = 61.6;
const W = 1080, H = 1920;
const C = {crema:'#FAF0DE', champ:'#F3D6A0', oro:'#D9A35E', oroOsc:'#B9803F', negro:'#0B0806', vino:'#7A1E2C', vino2:'#3A0E16', rojo:'#E53945', verde:'#1EA952', azul:'#8FC6F0'};
const cl = {extrapolateLeft:'clamp', extrapolateRight:'clamp'} as const;
const lerp = (t:number, a:number[], b:number[], e?:(x:number)=>number) => interpolate(t, a, b, {...cl, easing:e});
const eo = Easing.out(Easing.cubic), eio = Easing.inOut(Easing.cubic);
const sp = (t:number, en0:number, d=12) => spring({frame:Math.max(0,(t-en0)*FPS), fps:FPS, config:{damping:d}});
const rnd = (i:number, k:number) => { const x = Math.sin(i*12.9898+k*78.233)*43758.5453; return x-Math.floor(x); };
const en = (t:number, a:number, b:number) => t>=a && t<b;
const fontCss = `
@font-face{font-family:Poppins;font-weight:400;src:url(${staticFile('poppins-latin-400-normal.woff2')})}
@font-face{font-family:Poppins;font-weight:600;src:url(${staticFile('poppins-latin-600-normal.woff2')})}
@font-face{font-family:Poppins;font-weight:800;src:url(${staticFile('poppins-latin-800-normal.woff2')})}
@font-face{font-family:Playfair;font-weight:900;src:url(${staticFile('playfair-display-latin-900-normal.woff2')})}
@font-face{font-family:Playfair;font-style:italic;font-weight:700;src:url(${staticFile('playfair-display-latin-700-italic.woff2')})}`;

// Escenas (segundos de la voz de Federico)
const S = {gancho:0, ciencia:4.3, mezcla:7.25, notas:14.5, piel:21.35, calor:31.9, sangre:37.65, ante:41.8, frotar:46.5, nariz:50.6, atom:56.85, mandar:62.0, cierre:64.65};
// fundido de entrada/salida de una escena
const vis = (t:number, a:number, b:number, f=0.3) => Math.min(lerp(t,[a-f,a+f*0.2],[0,1]), lerp(t,[b-f*0.2,b+f],[1,0]));

const Sal: React.FC<{expr:string; x:number; y:number; w:number; rot?:number; op?:number}> = ({expr,x,y,w,rot=0,op=1}) =>
  <div style={{position:'absolute', left:x, top:y, width:w, transform:`rotate(${rot}deg)`, opacity:op}} dangerouslySetInnerHTML={{__html: salmita(expr)}}/>;
const Chip: React.FC<{t:number; a:number; x:number; y:number; txt:string; fondo?:string; color?:string; fs?:number}> = ({t,a,x,y,txt,fondo=C.crema,color=C.vino,fs=54}) => {
  const p = sp(t,a,11); if (t < a) return null;
  return <div style={{position:'absolute', left:x, top:y, transform:`translate(-50%,-50%) scale(${p})`, background:fondo, color, fontFamily:'Poppins', fontWeight:800, fontSize:fs, padding:'12px 34px', borderRadius:44, whiteSpace:'nowrap', boxShadow:'0 10px 30px rgba(0,0,0,.35)'}}>{txt}</div>;
};
// Olor que sube: hilos curvos
const Olor: React.FC<{t:number; x:number; y:number; op?:number; n?:number; alto?:number; color?:string; vel?:number}> = ({t,x,y,op=1,n=3,alto=300,color=C.champ,vel=0.7}) => op<=0.01 ? null :
  <svg width={W} height={H} style={{position:'absolute', inset:0, opacity:op, pointerEvents:'none'}}>
    {Array.from({length:n}).map((_,j) => { const f = (t*vel + j/n) % 1, y0 = y - f*alto, x0 = x + (j-(n-1)/2)*26 + Math.sin(t*2+j)*8;
      return <path key={j} d={`M ${x0} ${y0} q 18 -26 0 -52 q -18 -26 0 -52`} stroke={color} strokeWidth={6} fill="none" strokeLinecap="round" opacity={Math.sin(f*Math.PI)*0.9}/>; })}
  </svg>;
// Partículas sueltas
const Polvo: React.FC<{t:number; n?:number; color?:string}> = ({t,n=26,color=C.oro}) => <AbsoluteFill>
  {Array.from({length:n}).map((_,i) => { const x = rnd(i,1)*W, v = 25+rnd(i,2)*60, y = H-((t*v + rnd(i,3)*H) % (H+100)), s = 3+rnd(i,4)*7;
    return <div key={i} style={{position:'absolute', left:x, top:y, width:s, height:s, borderRadius:'50%', background:color, opacity:0.2+0.4*Math.abs(Math.sin(t*1.7+i)), boxShadow:`0 0 ${s*2.5}px ${color}`}}/>; })}
</AbsoluteFill>;

// ---------- Perfil de persona (cara de lado, cuello y hombro) ----------
const Perfil: React.FC<{w:number; tono?:keyof typeof TONOS; cuello?:number; oreja?:number; nariz?:number; id:string; pelo?:string}> = ({w,tono='canela',cuello=0,oreja=0,nariz=0,id,pelo='#2A160E'}) => {
  const c = TONOS[tono], g = (n:string)=>`${n}-${id}`;
  return <svg width={w} height={w*1.5} viewBox="0 0 600 900" style={{overflow:'visible', WebkitMaskImage:'linear-gradient(180deg,#000 78%,transparent 100%)', maskImage:'linear-gradient(180deg,#000 78%,transparent 100%)'}}>
    <defs>
      <linearGradient id={g('p')} x1="0" x2="1" y1="0" y2="0.3"><stop offset="0" stopColor={c.sombra}/><stop offset=".45" stopColor={c.base}/><stop offset=".8" stopColor={c.luz}/><stop offset="1" stopColor={c.base}/></linearGradient>
      <radialGradient id={g('h')} cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#5A3424"/><stop offset="1" stopColor={pelo}/></radialGradient>
      <radialGradient id={g('calor')}><stop offset="0" stopColor="#FFF6D8"/><stop offset=".35" stopColor="#FFC764"/><stop offset="1" stopColor="#FF9A2E" stopOpacity="0"/></radialGradient>
      <filter id={g('b')} x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="16"/></filter>
      <linearGradient id={g('f')} x1="0" y1="0" x2="0" y2="1"><stop offset=".8" stopColor="#fff"/><stop offset="1" stopColor="#fff" stopOpacity="0"/></linearGradient>
      <mask id={g('m')}><rect x="-100" y="-100" width="800" height="1000" fill={`url(#${g('f')})`}/></mask>
    </defs>
    <g>
      {/* cara, cuello y hombro */}
      <path d="M 300 120 C 385 110 440 165 448 245 C 452 285 462 305 492 345 C 496 352 490 360 474 362 C 466 372 470 382 476 390 C 480 400 470 410 464 416 C 472 428 466 442 452 448 C 432 474 410 482 382 486 C 372 525 376 565 394 640 C 424 700 520 740 620 762 L 620 900 L 60 900 C 90 800 190 720 226 640 C 240 560 222 480 202 420 C 160 330 190 140 300 120 Z" fill={`url(#${g('p')})`}/>
      {/* luz de mejilla y sombra bajo la mandíbula */}
      <ellipse cx="400" cy="330" rx="40" ry="28" fill="#E98C7A" opacity=".25"/>
      <path d="M 382 486 C 360 492 330 490 300 470" stroke={c.linea} strokeWidth="5" fill="none" opacity=".35" strokeLinecap="round"/>
      {/* ojo cerrado y ceja */}
      <path d="M 396 268 q 18 10 34 2" stroke="#3A2016" strokeWidth="5" fill="none" strokeLinecap="round"/>
      <path d="M 390 236 q 22 -10 44 0" stroke={pelo} strokeWidth="7" fill="none" strokeLinecap="round"/>
      {/* labios */}
      <path d="M 470 392 q -10 4 -16 0" stroke="#A4483F" strokeWidth="6" fill="none" strokeLinecap="round"/>
      {/* oreja */}
      <ellipse cx="292" cy="330" rx="30" ry="46" fill={c.base} stroke={c.linea} strokeWidth="3" opacity=".95"/>
      <path d="M 296 304 q -14 26 2 52" stroke={c.linea} strokeWidth="3" fill="none" opacity=".6"/>
      {/* pelo recogido */}
      <path d="M 300 104 C 200 100 140 190 168 300 C 182 360 214 396 240 420 C 236 360 250 300 268 280 C 300 250 330 210 420 200 C 440 160 380 100 300 104 Z" fill={`url(#${g('h')})`}/>
      <circle cx="176" cy="160" r="70" fill={`url(#${g('h')})`}/>
      <path d="M 150 140 q 30 -20 60 6" stroke="#6B4030" strokeWidth="5" fill="none" opacity=".6"/>
      {/* brillos de calor */}
      {cuello>0 && <g style={{mixBlendMode:'screen'}}><circle cx="370" cy="600" r="110" fill={`url(#${g('calor')})`} opacity={0.9*cuello} filter={`url(#${g('b')})`}/><circle cx="370" cy="600" r="50" fill={`url(#${g('calor')})`} opacity={cuello}/></g>}
      {oreja>0 && <g style={{mixBlendMode:'screen'}}><circle cx="262" cy="390" r="90" fill={`url(#${g('calor')})`} opacity={0.9*oreja} filter={`url(#${g('b')})`}/><circle cx="262" cy="390" r="40" fill={`url(#${g('calor')})`} opacity={oreja}/></g>}
      {nariz>0 && <g style={{mixBlendMode:'screen'}}><circle cx="486" cy="352" r="60" fill={`url(#${g('calor')})`} opacity={nariz} filter={`url(#${g('b')})`}/></g>}
    </g>
  </svg>;
};

// ---------- Íconos dibujados ----------
const Frasco: React.FC<{w:number}> = ({w}) => <svg width={w} height={w*1.4} viewBox="0 0 200 280">
  <defs><linearGradient id="vid" x1="0" x2="1"><stop offset="0" stopColor="#F7D9A6" stopOpacity=".55"/><stop offset=".5" stopColor="#FFF4DE" stopOpacity=".85"/><stop offset="1" stopColor="#D9A35E" stopOpacity=".6"/></linearGradient>
    <linearGradient id="liq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F3C36C"/><stop offset="1" stopColor="#C77A18"/></linearGradient></defs>
  <rect x="82" y="8" width="36" height="34" rx="6" fill="#D9A35E"/><rect x="70" y="40" width="60" height="30" rx="8" fill="#B9803F"/>
  <rect x="20" y="70" width="160" height="200" rx="34" fill="url(#vid)" stroke="#F3D6A0" strokeWidth="4"/>
  <rect x="32" y="130" width="136" height="128" rx="26" fill="url(#liq)" opacity=".9"/>
  <rect x="40" y="86" width="16" height="150" rx="8" fill="#fff" opacity=".5"/>
</svg>;
const Limon: React.FC<{s:number; color?:string}> = ({s,color='#F6C445'}) => <svg width={s} height={s} viewBox="0 0 100 100">
  <circle cx="50" cy="50" r="46" fill={color}/><circle cx="50" cy="50" r="38" fill="#FFF3C4"/>
  {Array.from({length:8}).map((_,i)=>{const a=i*Math.PI/4; return <path key={i} d={`M50 50 L ${50+34*Math.cos(a-0.32)} ${50+34*Math.sin(a-0.32)} A 34 34 0 0 1 ${50+34*Math.cos(a+0.32)} ${50+34*Math.sin(a+0.32)} Z`} fill={color} opacity=".75"/>;})}
</svg>;
const Vainilla: React.FC<{s:number}> = ({s}) => <svg width={s} height={s} viewBox="0 0 100 100">
  <path d="M18 88 C 30 60, 50 34, 84 14" stroke="#4A2A16" strokeWidth="9" fill="none" strokeLinecap="round"/>
  <path d="M26 92 C 40 64, 58 40, 90 22" stroke="#2E1A0D" strokeWidth="7" fill="none" strokeLinecap="round"/>
  {[0,1,2,3,4].map(i=>{const a=i*Math.PI*2/5; return <ellipse key={i} cx={32+14*Math.cos(a)} cy={36+14*Math.sin(a)} rx="11" ry="7" transform={`rotate(${a*57} ${32+14*Math.cos(a)} ${36+14*Math.sin(a)})`} fill="#FFF8E8"/>;})}
  <circle cx="32" cy="36" r="6" fill="#F3C36C"/>
</svg>;
const Madera: React.FC<{s:number}> = ({s}) => <svg width={s} height={s} viewBox="0 0 100 100">
  <circle cx="50" cy="50" r="44" fill="#8A5530"/><circle cx="50" cy="50" r="36" fill="#D9A06A"/>
  {[28,20,12,5].map((r,i)=><circle key={i} cx={50+i} cy={50-i} r={r} fill="none" stroke="#9C6238" strokeWidth="3"/>)}
</svg>;
const Gota: React.FC<{s:number; color:string; brillo?:number}> = ({s,color,brillo=0}) => <div style={{width:s, height:s*1.2, borderRadius:'50% 50% 50% 50% / 60% 60% 40% 40%', background:`radial-gradient(circle at 35% 30%, #fff, ${color} 55%)`, boxShadow:`0 0 ${10+brillo*30}px ${color}`}}/>;
const Termometro: React.FC<{s:number; nivel:number}> = ({s,nivel}) => <svg width={s*0.5} height={s} viewBox="0 0 50 100">
  <rect x="17" y="6" width="16" height="70" rx="8" fill="rgba(250,240,222,.25)" stroke={C.crema} strokeWidth="3"/>
  <rect x="21" y={70-56*nivel} width="8" height={56*nivel+8} rx="4" fill={C.rojo}/><circle cx="25" cy="82" r="13" fill={C.rojo} stroke={C.crema} strokeWidth="3"/>
</svg>;
const Reloj: React.FC<{x:number; y:number; r:number; giro:number; color?:string}> = ({x,y,r,giro,color=C.crema}) => (
  <svg width={r*2+20} height={r*2+20} style={{position:'absolute', left:x-r-10, top:y-r-10}}>
    <circle cx={r+10} cy={r+10} r={r} fill="rgba(11,8,6,.55)" stroke={color} strokeWidth={7}/>
    <line x1={r+10} y1={r+10} x2={r+10+Math.sin(giro)*r*0.75} y2={r+10-Math.cos(giro)*r*0.75} stroke={C.oro} strokeWidth={8} strokeLinecap="round"/>
    <line x1={r+10} y1={r+10} x2={r+10+Math.sin(giro/12)*r*0.5} y2={r+10-Math.cos(giro/12)*r*0.5} stroke={color} strokeWidth={10} strokeLinecap="round"/>
    <circle cx={r+10} cy={r+10} r={9} fill={C.oro}/>
  </svg>);
const Nube: React.FC<{x:number; y:number; t:number; en0:number; dir?:number; n?:number; escala?:number}> = ({x,y,t,en0,dir=-1,n=22,escala=1}) => {
  const lt = t-en0; if (lt < 0 || lt > 1.6) return null;
  return <AbsoluteFill>{Array.from({length:n}).map((_,i) => { const a = (rnd(i,5)-0.5)*1.1 + (dir<0? Math.PI : 0), v = (120+rnd(i,6)*260)*escala;
    const d = v*(1-Math.exp(-lt*3)); const s = (14+rnd(i,7)*30)*escala*(1+lt);
    return <div key={i} style={{position:'absolute', left:x+Math.cos(a)*d-s/2, top:y+Math.sin(a)*d*0.6-s/2-lt*40, width:s, height:s, borderRadius:'50%', background:'#FFF4DC', opacity:Math.max(0,0.55-lt*0.38), filter:'blur(3px)'}}/>; })}</AbsoluteFill>;
};
const Titulo: React.FC<{t:number; a:number; txt:string; y?:number; color?:string}> = ({t,a,txt,y=470,color=C.champ}) =>
  <div style={{position:'absolute', top:y, width:'100%', textAlign:'center', fontFamily:'Playfair', fontStyle:'italic', fontWeight:700, fontSize:70, color, opacity:lerp(t,[a,a+0.4],[0,1]), transform:`translateY(${lerp(t,[a,a+0.4],[24,0],eo)}px)`}}>{txt}</div>;

// ---------- Escena 1: gancho (ya no hueles tu propio perfume) ----------
const Gancho: React.FC<{t:number}> = ({t}) => {
  const v = vis(t,0,S.ciencia); if (v<=0) return null; const pz = 1+0.035*lerp(t,[0,S.ciencia],[0,1]);
  const olorOp = lerp(t,[1.9,3.4],[1,0.08]);
  const zoom = lerp(t,[3.7,4.5],[1,2.4],eio);
  return <AbsoluteFill style={{opacity:v, transform:`scale(${pz})`}}>
    <AbsoluteFill style={{transform:`scale(${zoom})`, transformOrigin:'560px 1180px'}}>
      <div style={{position:'absolute', left:330, top:lerp(sp(t,0,14),[0,1],[1100,620])}}><Brazo id="g1" tono="canela" w={400} brillo={olorOp}/></div>
      <Olor t={t} x={530} y={1240} op={olorOp} n={4} alto={420}/>
    </AbsoluteFill>
    <Sal expr={t<2? 'feliz':'sorprendida'} x={lerp(sp(t,0.5,12),[0,1],[-300,40])} y={1450} w={250} rot={8}/>
    {t>2.3 && <div style={{position:'absolute', left:820, top:1000, fontFamily:'Playfair', fontWeight:900, fontSize:200, color:C.champ, transform:`scale(${sp(t,2.35,8)}) rotate(12deg)`, textShadow:'0 8px 30px rgba(0,0,0,.5)'}}>?</div>}
  </AbsoluteFill>;
};
// ---------- Escena 2: no se acabó, mira la ciencia (lupa) ----------
const Ciencia: React.FC<{t:number}> = ({t}) => {
  const v = vis(t,S.ciencia,S.mezcla); if (v<=0) return null; const pz = 1+0.035*lerp(t,[S.ciencia,S.mezcla],[0,1]);
  const lupa = sp(t,5.85,12);
  return <AbsoluteFill style={{opacity:v, transform:`scale(${pz})`}}>
    <div style={{position:'absolute', left:360, top:lerp(t,[S.ciencia,S.mezcla],[600,560])}}><Brazo id="c1" tono="canela" w={380} brillo={0.15}/></div>
    {/* moléculas escondidas: se ven dentro de la lupa */}
    <div style={{position:'absolute', left:540-230, top:1090-230, width:460, height:460, borderRadius:'50%', overflow:'hidden', transform:`scale(${lupa})`, border:`14px solid ${C.oro}`, boxShadow:'0 20px 60px rgba(0,0,0,.5), inset 0 0 40px rgba(255,255,255,.4)', background:'radial-gradient(circle, #F7C9A2, #D99B72)'}}>
      {Array.from({length:14}).map((_,i)=>{ const x=40+rnd(i,1)*360, y=40+rnd(i,2)*360+Math.sin(t*3+i)*10;
        return <div key={i} style={{position:'absolute', left:x, top:y}}><Gota s={30+rnd(i,3)*18} color={i%2? '#F2A93B':'#E8913A'} brillo={0.6}/></div>; })}
    </div>
    <div style={{position:'absolute', left:540+150, top:1090+150, width:40, height:200, background:`linear-gradient(90deg, ${C.oroOsc}, ${C.oro})`, borderRadius:20, transform:`rotate(-45deg) scale(${lupa})`, transformOrigin:'top'}}/>
    <Chip t={t} a={4.5} x={540} y={520} txt="no se acabó" fondo={C.vino} color={C.crema}/>
  </AbsoluteFill>;
};
// ---------- Escena 3: alcohol + aceites ----------
const Mezcla: React.FC<{t:number}> = ({t}) => {
  const v = vis(t,S.mezcla,S.notas); if (v<=0) return null; const pz = 1+0.035*lerp(t,[S.mezcla,S.notas],[0,1]);
  const sale = sp(t,8.3,13);     // salen las gotas del frasco
  const alcoholSube = lerp(t,[10.9,12.2],[0,1],Easing.in(Easing.quad));
  const brilloAceite = lerp(t,[12.5,13.2],[0,1]);
  return <AbsoluteFill style={{opacity:v, transform:`scale(${pz})`}}>
    <div style={{position:'absolute', left:540-120, top:1260, transform:`scale(${lerp(t,[7.2,7.7],[0.4,1],eo)})`}}><Frasco w={240}/></div>
    {/* alcohol: gotas azules a la izquierda */}
    {Array.from({length:9}).map((_,i)=>{ const bx = 170+(i%3)*95, by = 760+Math.floor(i/3)*110;
      const x = lerp(sale,[0,1],[540,bx]) + Math.sin(t*4+i)*6*alcoholSube, y = lerp(sale,[0,1],[1330,by]) - alcoholSube*(700+rnd(i,4)*300);
      return <div key={'a'+i} style={{position:'absolute', left:x, top:y, opacity:(1-alcoholSube)*Math.min(1,sale*2)}}><Gota s={56} color={C.azul}/></div>; })}
    {/* aceites: gotas ámbar a la derecha */}
    {Array.from({length:6}).map((_,i)=>{ const bx = 680+(i%2)*120, by = 790+Math.floor(i/2)*120;
      const x = lerp(sale,[0,1],[540,bx]), y = lerp(sale,[0,1],[1330,by]) + Math.sin(t*2+i)*5;
      return <div key={'o'+i} style={{position:'absolute', left:x, top:y, opacity:Math.min(1,sale*2)}}><Gota s={74} color="#F2A93B" brillo={brilloAceite}/></div>; })}
    <Chip t={t} a={8.45} x={290} y={1190} txt="alcohol" fondo={C.azul} color={C.negro}/>
    <Chip t={t} a={8.95} x={790} y={1190} txt="aceites que huelen" fs={44}/>
    {t>10.5 && <div style={{position:'absolute', left:290-80, top:560, opacity:lerp(t,[10.5,10.8],[0,1])*lerp(t,[13.9,14.4],[1,0])}}>
      <div style={{position:'relative', width:160, height:160}}><Reloj x={80} y={80} r={62} giro={lerp(t,[10.6,12.0],[0,Math.PI*8])}/></div>
      <div style={{fontFamily:'Poppins', fontWeight:800, fontSize:52, color:'#fff', textAlign:'center', width:160, textShadow:'0 3px 12px #000'}}>segundos</div></div>}
    {t>12.4 && <div style={{position:'absolute', left:745, top:610, fontFamily:'Poppins', fontWeight:800, fontSize:56, color:C.champ, transform:`translateX(-50%) scale(${sp(t,13.5,10)})`, whiteSpace:'nowrap'}}>✓ se quedan</div>}
  </AbsoluteFill>;
};
// ---------- Escena 4: livianos vs pesados (balanza) ----------
const Notas: React.FC<{t:number}> = ({t}) => {
  const v = vis(t,S.notas,S.piel); if (v<=0) return null; const pz = 1+0.035*lerp(t,[S.notas,S.piel],[0,1]);
  const ang = lerp(t,[17.9,19.6],[0,-16],eio);          // la vainilla y maderas pesan: baja el lado derecho
  const vuela = lerp(t,[16.5,17.6],[0,1],Easing.in(Easing.quad));
  const cx = 540, cy = 1000, L = 330, rad = ang*Math.PI/180;
  const izq = {x:cx-L*Math.cos(rad), y:cy+L*Math.sin(rad)}, der = {x:cx+L*Math.cos(rad), y:cy-L*Math.sin(rad)};
  const plato = (p:{x:number;y:number}, hijos:React.ReactNode) => <>
    <svg width={W} height={H} style={{position:'absolute', inset:0}}><path d={`M ${p.x} ${p.y} L ${p.x-110} ${p.y+180} M ${p.x} ${p.y} L ${p.x+110} ${p.y+180}`} stroke={C.champ} strokeWidth={4} opacity={.7}/>
      <path d={`M ${p.x-150} ${p.y+180} Q ${p.x} ${p.y+260} ${p.x+150} ${p.y+180} Z`} fill={C.oro}/></svg>
    <div style={{position:'absolute', left:p.x-150, top:p.y+40, width:300, height:150, display:'flex', justifyContent:'center', alignItems:'flex-end', gap:6}}>{hijos}</div></>;
  return <AbsoluteFill style={{opacity:v, transform:`scale(${pz})`}}>
    <svg width={W} height={H} style={{position:'absolute', inset:0}}>
      <path d={`M ${cx} ${cy} L ${cx-70} 1560 L ${cx+70} 1560 Z`} fill={C.oroOsc}/><rect x={cx-160} y={1550} width={320} height={30} rx={14} fill={C.oro}/>
      <line x1={izq.x} y1={izq.y} x2={der.x} y2={der.y} stroke={C.oro} strokeWidth={18} strokeLinecap="round"/><circle cx={cx} cy={cy} r={22} fill={C.champ}/>
    </svg>
    {plato(izq, <>{[0,1,2].map(i => <div key={i} style={{transform:`translate(${Math.sin(i*2+t*3)*20*vuela}px, ${-vuela*(500+i*160)}px) rotate(${vuela*200*(i-1)}deg)`, opacity:1-vuela*0.85}}><Limon s={86} color={i===1? '#F59A2E':'#F6C445'}/></div>)}</>)}
    {plato(der, <><div style={{transform:`scale(${sp(t,17.9,11)})`}}><Vainilla s={150}/></div><div style={{transform:`scale(${sp(t,18.7,11)})`}}><Madera s={130}/></div></>)}
    <Chip t={t} a={14.9} x={Math.max(260,izq.x)} y={izq.y-110} txt="cítricos: livianitos" fs={50} fondo={'#FFF3C4'} color={C.negro}/>
    <Chip t={t} a={17.95} x={Math.min(820,der.x-40)} y={der.y-110} txt="vainilla y maderas" fs={50}/>
    {t>20.1 && <div style={{position:'absolute', left:der.x-60, top:der.y+290, transform:`scale(${sp(t,20.1,10)})`}}><div style={{position:'relative', width:120, height:120}}><Reloj x={60} y={60} r={48} giro={lerp(t,[20.1,21.4],[0,Math.PI*2])} color={C.champ}/></div>
      <div style={{fontFamily:'Poppins', fontWeight:800, fontSize:52, color:C.champ, marginLeft:-6}}>horas</div></div>}
    {t>16.5 && <div style={{position:'absolute', left:izq.x-90, top:izq.y+290, fontFamily:'Poppins', fontWeight:800, fontSize:52, color:'#FFF3C4', opacity:lerp(t,[16.6,16.9],[0,1])}}>se van primero</div>}
  </AbsoluteFill>;
};
// ---------- Escena 5: piel de cerca (3D) ----------
// Piel vista de cerca en 2D con perspectiva (sin WebGL: el 3D daba cuadros dañados en este video)
let PIEL_URL = '';
const pielUrl = () => { if (PIEL_URL) return PIEL_URL;
  const cv = document.createElement('canvas'); cv.width = 1600; cv.height = 1440; const x = cv.getContext('2d')!;
  const gr = x.createLinearGradient(0,0,1600,1440); gr.addColorStop(0,'#E9B791'); gr.addColorStop(1,'#D8A07A'); x.fillStyle = gr; x.fillRect(0,0,1600,1440);
  let sd = 7; const r = () => { sd = (sd*16807) % 2147483647; return sd/2147483647; };
  x.strokeStyle = 'rgba(150,90,60,.35)'; x.lineWidth = 2;
  for (let i=0;i<260;i++){ x.beginPath(); let px=r()*1600, py=r()*1440; x.moveTo(px,py); for(let k=0;k<4;k++){ px+=(r()-0.5)*120; py+=(r()-0.5)*120; x.lineTo(px,py);} x.stroke(); }
  for (let i=0;i<5200;i++){ const px=r()*1600, py=r()*1440, rr=1+r()*2.2; x.fillStyle='rgba(120,65,40,.45)'; x.beginPath(); x.arc(px,py,rr,0,Math.PI*2); x.fill(); x.fillStyle='rgba(255,230,210,.25)'; x.beginPath(); x.arc(px-1,py-1,rr*0.6,0,Math.PI*2); x.fill(); }
  PIEL_URL = cv.toDataURL('image/jpeg', 0.85); return PIEL_URL; };
const PielPlana: React.FC<{t:number; gotas:{x:number; z:number; r:number; vida:number}[]}> = ({t,gotas}) => {
  const zoom = lerp(t,[S.piel,24.5],[0.9,1.08],eio), dx = Math.sin(t*0.25)*30;
  return <AbsoluteFill style={{overflow:'hidden'}}>
    <Img src={staticFile('piel-suelo.jpg')} style={{position:'absolute', left:-110+dx, top:720, width:1300, height:1200, transform:`scale(${zoom})`, transformOrigin:'50% 100%'}}/>
    <AbsoluteFill style={{background:'linear-gradient(180deg, #F0B98F 0%, #F0B98F 40%, rgba(240,185,143,.55) 52%, rgba(240,185,143,0) 68%)'}}/>
    {[...gotas].sort((a,b)=>a.z-b.z).map((g,i) => { if (g.vida<=0.01) return null;
      const k = 1/(1+(-g.z+1.2)*0.32), sx = 540 + dx*k + g.x*300*k*zoom, sy = 1040 + 620*k*zoom - 300, w = g.r*560*k*zoom*g.vida;
      return <div key={i} style={{position:'absolute', left:sx-w/2, top:sy-w*0.62, width:w, height:w*0.62}}>
        <div style={{position:'absolute', left:'6%', right:'-8%', bottom:'-14%', height:'34%', borderRadius:'50%', background:'rgba(120,60,20,.35)', filter:'blur(6px)'}}/>
        <div style={{position:'absolute', inset:0, borderRadius:'50%', background:'radial-gradient(ellipse at 36% 28%, #FFF8E6 0%, #F9CF7A 14%, #EBA03A 52%, #B8650F 100%)', boxShadow:'inset 0 -8px 18px rgba(120,55,0,.35), 0 0 22px rgba(255,170,60,.45)'}}/>
        <div style={{position:'absolute', left:'22%', top:'14%', width:'26%', height:'18%', borderRadius:'50%', background:'rgba(255,255,255,.85)', filter:'blur(1px)'}}/>
      </div>; })}
  </AbsoluteFill>;
};
const PIEL_GOTAS = Array.from({length:12}).map((_,i)=>({x:(i%4-1.5)*1.35+Math.sin(i*3)*0.25, z:-Math.floor(i/4)*1.7+0.6, r:0.26+0.09*(i%3)}));
const Piel: React.FC<{t:number}> = ({t}) => {
  const v = vis(t,S.piel,S.calor,0.35); if (v<=0) return null; const pz = 1+0.035*lerp(t,[S.piel,S.calor],[0,1]);
  const seca = lerp(t,[24.7,25.3],[0,1])*lerp(t,[28.7,29.3],[1,0]);       // la piel se pone seca
  const vuelan = lerp(t,[27.3,28.4],[0,1],Easing.in(Easing.quad));         // las gotas se van volando
  const crema = lerp(t,[29.4,30.6],[0,1],eio);                               // pasa la crema
  const vuelven = lerp(t,[30.5,31.3],[0,1],eo);
  const gotas = PIEL_GOTAS.map((g,i)=>({...g, vida: vuelan<1 ? (1-vuelan) * lerp(t,[S.piel+0.2+i*0.08,S.piel+0.6+i*0.08],[0,1]) : vuelven}));
  return <AbsoluteFill style={{opacity:v, transform:`scale(${pz})`, background:'#F0B98F'}}>
    <PielPlana t={t} gotas={gotas}/>
    {/* piel seca: tono grisáceo y grietas */}
    <AbsoluteFill style={{opacity:seca*0.55, background:'rgba(205,190,175,.75)', mixBlendMode:'saturation'}}/>
    <svg width={W} height={H} style={{position:'absolute', inset:0, opacity:seca*0.6}}>
      {Array.from({length:16}).map((_,i)=>{ let x=rnd(i,1)*W, y=900+rnd(i,2)*900; let d=`M ${x} ${y}`; for(let k=0;k<4;k++){ x+=(rnd(i,k+3)-0.5)*160; y+=(rnd(i,k+8)-0.5)*90; d+=` L ${x} ${y}`; }
        return <path key={i} d={d} stroke="#F4E6D8" strokeWidth={4} fill="none"/>; })}
    </svg>
    {/* gotas que salen volando (2D encima) */}
    {vuelan>0 && vuelan<1 && Array.from({length:10}).map((_,i)=> <div key={i} style={{position:'absolute', left:200+rnd(i,4)*680 + vuelan*(rnd(i,5)-0.5)*500, top:1200+rnd(i,6)*300 - vuelan*1100, opacity:1-vuelan}}><Gota s={46} color="#F2A93B"/></div>)}
    {/* capa de crema que barre la piel */}
    <div style={{position:'absolute', left:0, top:820, height:H-820, width:W*crema, opacity:lerp(t,[30.5,31.1],[1,0.35]), background:'linear-gradient(180deg, rgba(255,250,240,0), rgba(255,250,240,.32) 18%, rgba(255,250,240,.26))', borderRight:'0px'}}/>
    <div style={{position:'absolute', top:0, left:0, right:0, height:720, background:'linear-gradient(180deg, #2A1219, rgba(42,18,25,0))'}}/>
    {t<24.85 && <Chip t={t} a={23.15} x={540} y={600} txt="la grasita de la piel" />}
    {t>24.8 && t<29.4 && <div style={{position:'absolute', left:540, top:600, transform:'translate(-50%,-50%)'}}><Chip t={t} a={24.9} x={0} y={0} txt="piel seca = se va" fondo={C.rojo} color="#fff"/></div>}
    {t>29.3 && <div style={{position:'absolute', left:150, top:1350, transform:`scale(${sp(t,29.4,11)})`}}>
      <svg width="200" height="170" viewBox="0 0 200 170"><rect x="20" y="40" width="160" height="120" rx="26" fill="#FFFDF7" stroke={C.oro} strokeWidth="6"/><rect x="10" y="10" width="180" height="44" rx="16" fill={C.oro}/><path d="M60 110 q 40 -40 80 0" stroke={C.champ} strokeWidth="8" fill="none" strokeLinecap="round"/></svg></div>}
    <Chip t={t} a={29.5} x={540} y={760} txt="crema SIN olor, antes" fondo={C.vino} color={C.crema}/>
  </AbsoluteFill>;
};
// ---------- Escena 6: puntos de calor (perfil + brazo) ----------
const Calor: React.FC<{t:number}> = ({t}) => {
  const v = vis(t,S.calor,S.sangre); if (v<=0) return null; const pz = 1+0.035*lerp(t,[S.calor,S.sangre],[0,1]);
  const b = (a:number) => lerp(t,[a,a+0.4],[0,1]) * (0.85+0.15*Math.sin(t*5));
  return <AbsoluteFill style={{opacity:v, transform:`scale(${pz})`}}>
    <div style={{position:'absolute', left:lerp(sp(t,S.calor,13),[0,1],[-500,-60]), top:640}}><Perfil id="p1" w={560} cuello={b(34.4)} oreja={b(35.1)}/></div>
    <div style={{position:'absolute', left:lerp(sp(t,S.calor+0.2,13),[0,1],[1200,640]), top:560, transform:'rotate(8deg)'}}><Brazo id="k1" tono="clara" w={330} brillo={b(33.5)}/></div>
    {/* brillo dentro del codo (parte baja del brazo) */}
    {t>36.4 && <div style={{position:'absolute', left:820, top:1590, width:200, height:200, transform:'translate(-50%,-50%)', borderRadius:'50%', background:'radial-gradient(circle, rgba(255,246,216,.95), rgba(255,199,100,.6) 35%, rgba(255,154,46,0) 70%)', opacity:b(36.4), mixBlendMode:'screen'}}/>}
    <div style={{position:'absolute', left:70, top:470, display:'flex', alignItems:'center', gap:18, transform:`scale(${sp(t,32.1,11)})`, transformOrigin:'left'}}>
      <Termometro s={150} nivel={lerp(t,[32.2,33.2],[0.2,0.9],eo)}/><span style={{fontFamily:'Poppins', fontWeight:800, fontSize:58, color:C.champ}}>el calor ayuda</span></div>
    <Chip t={t} a={33.55} x={820} y={1390} txt="muñecas" fs={48}/>
    <Chip t={t} a={34.4} x={330} y={1300} txt="cuello" fs={48}/>
    <Chip t={t} a={35.15} x={320} y={880} txt="detrás de la oreja" fs={44}/>
    <Chip t={t} a={36.45} x={800} y={1780} txt="dentro del codo" fs={44}/>
  </AbsoluteFill>;
};
// ---------- Escena 7: la sangre pasa cerquita (corte de la piel) ----------
const Sangre: React.FC<{t:number}> = ({t}) => {
  const v = vis(t,S.sangre,S.ante); if (v<=0) return null; const pz = 1+0.035*lerp(t,[S.sangre,S.ante],[0,1]);
  const p = sp(t,S.sangre,14), sube = lerp(t,[39.7,41.5],[0,1]);
  return <AbsoluteFill style={{opacity:v, transform:`scale(${pz})`}}>
    <div style={{position:'absolute', left:60, right:60, top:lerp(p,[0,1],[1900,820]), height:860, borderRadius:50, overflow:'hidden', boxShadow:'0 30px 80px rgba(0,0,0,.5)'}}>
      <div style={{position:'absolute', inset:0, background:'linear-gradient(180deg, #F4CDA8 0%, #EDB894 18%, #E59B8A 19%, #D9877A 60%, #C9706A 100%)'}}/>
      <svg width={960} height={860} style={{position:'absolute', inset:0}}>
        <path d={`M0 30 ${Array.from({length:13}).map((_,i)=>`Q ${i*80+40} ${i%2?10:50} ${(i+1)*80} 30`).join(' ')} L 960 0 L 0 0 Z`} fill="#2A1219"/>
        {/* vaso de sangre que late */}
        <path d="M -20 520 C 200 440, 380 600, 560 500 S 860 440, 990 520" stroke="#B3262E" strokeWidth={70+8*Math.sin(t*7)} fill="none" strokeLinecap="round"/>
        <path d="M -20 510 C 200 430, 380 590, 560 490 S 860 430, 990 510" stroke="#E2545A" strokeWidth={22} fill="none" opacity=".6" strokeLinecap="round"/>
        {Array.from({length:7}).map((_,i)=>{ const f=((t*0.35+i/7)%1), x=f*1000-20; const y=520+Math.sin(f*6.3)*-45;
          return <ellipse key={i} cx={x} cy={y} rx={16} ry={10} fill="#FF8C8C" opacity=".8"/>; })}
        {/* calorcito subiendo */}
        {[160,400,640,820].map((x,i)=> <path key={i} d={`M ${x} ${420-((t*60+i*40)%140)} q 16 -24 0 -48 q -16 -24 0 -48`} stroke="#FFD49A" strokeWidth={6} fill="none" opacity=".75" strokeLinecap="round"/>)}
      </svg>
      <div style={{position:'absolute', left:30, top:220, fontFamily:'Poppins', fontWeight:800, fontSize:48, color:'#fff', background:'#7A1E2C', padding:'6px 24px', borderRadius:30}}>tu piel</div>
      <div style={{position:'absolute', right:40, top:620, fontFamily:'Poppins', fontWeight:800, fontSize:48, color:'#fff', background:'#2A1219', padding:'6px 24px', borderRadius:30}}>la sangre pasa cerquita</div>
    </div>
    {/* moléculas que salen poquito a poco */}
    {Array.from({length:9}).map((_,i)=>{ const d = 39.7+i*0.18; if (t<d) return null; const lt = Math.min(1,(t-d)/1.6);
      return <div key={i} style={{position:'absolute', left:140+i*95+Math.sin(t*2+i)*14, top:840-lt*300, opacity:Math.sin(lt*Math.PI)*0.95}}><Gota s={34} color="#F2A93B" brillo={.6}/></div>; })}
    <Chip t={t} a={40.5} x={540} y={520} txt="poquito a poco" fondo={C.oro} color={C.negro}/>
  </AbsoluteFill>;
};
// ---------- Escena 8: antebrazos que saludan ----------
const Ante: React.FC<{t:number}> = ({t}) => {
  const v = vis(t,S.ante,S.frotar); if (v<=0) return null; const pz = 1+0.035*lerp(t,[S.ante,S.frotar],[0,1]);
  const sal = lerp(t,[43.3,44.0],[0,1]) * lerp(t,[45.9,46.4],[1,0]);
  const giro = Math.sin((t-43.3)*7)*16*sal;
  const brillo = lerp(t,[42.1,42.6],[0,1]);
  const bx = 540 + Math.sin(giro*Math.PI/180)*560, by = 760 + (1-Math.cos(giro*Math.PI/180))*560;
  return <AbsoluteFill style={{opacity:v, transform:`scale(${pz})`}}>
    <div style={{position:'absolute', left:150, top:680, transform:`rotate(${-12+giro*0.4}deg)`, transformOrigin:'150px 1200px'}}><Brazo id="a1" tono="morena" w={320} dedos={0.6}/></div>
    <div style={{position:'absolute', left:560, top:620, transform:`rotate(${8+giro}deg)`, transformOrigin:'160px 1260px'}}><Brazo id="a2" tono="morena" w={320} dedos={1}/></div>
    {/* brillo a lo largo del antebrazo */}
    <div style={{position:'absolute', left:600, top:1180, width:240, height:520, borderRadius:120, background:'radial-gradient(ellipse, rgba(255,214,140,.7), rgba(255,180,80,0) 70%)', opacity:brillo*0.9, mixBlendMode:'screen', transform:`rotate(${8+giro}deg)`, transformOrigin:'120px 500px'}}/>
    {/* estela de olor al saludar */}
    {sal>0 && Array.from({length:24}).map((_,i)=>{ const tt = t-i*0.04; const g = Math.sin((tt-43.3)*7)*16*sal; const x = 720+Math.sin(g*Math.PI/180)*620, y = 860+(1-Math.cos(g*Math.PI/180))*620; const s=24-i*0.7;
      return <div key={i} style={{position:'absolute', left:x-s/2, top:y-s/2, width:s, height:s, borderRadius:'50%', background:C.champ, opacity:(1-i/24)*0.75*sal, boxShadow:`0 0 ${s}px ${C.oro}`}}/>; })}
    <Chip t={t} a={42.2} x={540} y={520} txt="antebrazos" fs={58}/>
    {t>44.4 && <div style={{position:'absolute', left:540, top:640, opacity:lerp(t,[46.0,46.3],[1,0]), transform:`translate(-50%,0) scale(${sp(t,44.5,10)})`, fontFamily:'Playfair', fontStyle:'italic', fontWeight:700, fontSize:62, color:C.champ, whiteSpace:'nowrap'}}>el perfume sale a pasear</div>}
    <Sal expr="emocionada" x={lerp(sp(t,43.0,11),[0,1],[1150,800])} y={1560} w={210} rot={-10}/>
    {void bx}{void by}
  </AbsoluteFill>;
};
// ---------- Escena 9: no te frotes ----------
const Frotar: React.FC<{t:number}> = ({t}) => {
  const v = vis(t,S.frotar,S.nariz); if (v<=0) return null; const pz = 1+0.035*lerp(t,[S.frotar,S.nariz],[0,1]);
  const fro = lerp(t,[47.3,47.6],[0,1]) * lerp(t,[48.3,48.6],[1,0]);
  const dx = Math.sin(t*22)*34*fro;
  const x = sp(t,48.1,8);
  const quema = lerp(t,[49.3,50.3],[0,1]);
  return <AbsoluteFill style={{opacity:v, transform:`scale(${pz})`}}>
    <div style={{position:'absolute', left:103, top:679+dx, transform:'rotate(30deg)', transformOrigin:'150px 1100px'}}><Brazo id="f1" tono="clara" w={300}/></div>
    <div style={{position:'absolute', left:677, top:679-dx, transform:'rotate(-30deg) scaleX(-1)', transformOrigin:'150px 1100px'}}><Brazo id="f2" tono="clara" w={300}/></div>
    {fro>0.1 && Array.from({length:12}).map((_,i)=>{ const a = rnd(i+Math.floor(t*10),1)*Math.PI*2, d = 40+rnd(i+Math.floor(t*10),2)*150;
      return <div key={i} style={{position:'absolute', left:540+Math.cos(a)*d, top:1300+Math.sin(a)*d, width:10, height:10, borderRadius:5, background:'#FFD27A', boxShadow:'0 0 14px #FF9A2E', opacity:fro}}/>; })}
    {t>48.1 && <svg width="380" height="380" viewBox="0 0 100 100" style={{position:'absolute', left:350, top:1170, transform:`scale(${x})`, opacity:.92}}><path d="M15 15 L85 85 M85 15 L15 85" stroke={C.rojo} strokeWidth="11" strokeLinecap="round"/></svg>}
    {/* las primeras notas se queman */}
    {t>48.7 && <div style={{position:'absolute', left:0, right:0, top:640, display:'flex', justifyContent:'center', gap:40}}>
      {[0,1,2].map(i => <div key={i} style={{transform:`scale(${sp(t,48.75+i*0.12,11)})`, filter:`grayscale(${quema}) brightness(${1-quema*0.5})`, opacity:1-quema*0.6}}><Limon s={120} color={i===1? '#F59A2E':'#F6C445'}/></div>)}</div>}
    {t>49.4 && <div style={{position:'absolute', left:0, right:0, top:800, textAlign:'center', fontFamily:'Poppins', fontWeight:800, fontSize:54, color:'#FFB3A8', opacity:lerp(t,[49.4,49.7],[0,1])}}>se queman las primeras notas</div>}
    <Chip t={t} a={46.7} x={540} y={520} txt="no te frotes" fondo={C.rojo} color="#fff" fs={60}/>
  </AbsoluteFill>;
};
// ---------- Escena 10: tu nariz se acostumbra ----------
const Nariz: React.FC<{t:number}> = ({t}) => {
  const v = vis(t,S.nariz,S.atom); if (v<=0) return null; const pz = 1+0.035*lerp(t,[S.nariz,S.atom],[0,1]);
  const acost = lerp(t,[53.5,54.5],[0,1]);
  const demas = sp(t,54.8,12);
  return <AbsoluteFill style={{opacity:v, transform:`scale(${pz})`}}>
    <div style={{position:'absolute', left:-40, top:780, transform:`scale(${lerp(demas,[0,1],[1,0.82])})`, transformOrigin:'0 0'}}><Perfil id="n1" w={500} tono="clara" pelo="#3A2016"/></div>
    <Olor t={t} x={250} y={1260} op={1-acost*0.0} n={3} alto={380}/>
    {/* medidor de "lo que tú hueles" */}
    <div style={{position:'absolute', left:90, top:640, width:400}}>
      <div style={{fontFamily:'Poppins', fontWeight:800, fontSize:42, color:C.crema}}>lo que hueles tú</div>
      <div style={{height:30, borderRadius:15, background:'rgba(250,240,222,.2)', marginTop:12, overflow:'hidden'}}><div style={{width:`${100-acost*92}%`, height:'100%', background:`linear-gradient(90deg, ${C.oro}, ${C.champ})`}}/></div>
    </div>
    {/* los demás sí te huelen */}
    {t>54.7 && [0,1].map(i => <div key={i} style={{position:'absolute', left:lerp(demas,[0,1],[1200,600+i*170]), top:900+i*330, transform:'scaleX(-1)'}}><Perfil id={'d'+i} w={i? 300:340} tono={i? 'morena':'canela'} nariz={0.6+0.3*Math.sin(t*4+i)} pelo={i? '#1A0E08':'#4A2A16'}/></div>)}
    {t>55.8 && <Chip t={t} a={55.85} x={780} y={820} txt="¡qué rico hueles!" fs={46} fondo={C.verde} color="#fff"/>}
    <Chip t={t} a={53.5} x={330} y={1680} txt="tu nariz se acostumbra" fs={40} fondo={C.vino} color={C.crema}/>
  </AbsoluteFill>;
};
// ---------- Escena 11: no le niegues atomizaciones ----------
const Atom: React.FC<{t:number}> = ({t}) => {
  const v = vis(t,S.atom,S.mandar); if (v<=0) return null; const pz = 1+0.035*lerp(t,[S.atom,S.mandar],[0,1]);
  const cinta = lerp(t,[57.0,57.4],[0,1],eo);
  const T0 = 58.0, paso = 0.36;
  const n = t<T0 ? 0 : Math.min(6, Math.floor((t-T0)/paso)+1);
  const prensa = (k:number) => { const tt = t-(T0+k*paso); return tt>0 && tt<0.18 ? 1 : 0; };
  const pres = [0,1,2,3,4,5].some(k=>prensa(k));
  return <AbsoluteFill style={{opacity:v, transform:`scale(${pz})`, background:`radial-gradient(circle at 50% 50%, #8E2A38 0%, ${C.vino} 40%, ${C.vino2} 100%)`}}>
    <Polvo t={t} n={20} color={C.champ}/>
    <div style={{position:'absolute', top:470, width:'100%', display:'flex', justifyContent:'center'}}>
      <div style={{position:'relative', transform:'rotate(-3deg)'}}>
        <div style={{position:'absolute', left:-34, right:-34, top:'12%', bottom:'6%', background:C.negro, transformOrigin:'left', transform:`scaleX(${cinta}) skewX(-12deg)`, borderRadius:8}}/>
        <div style={{position:'relative', fontFamily:'Playfair', fontWeight:900, fontSize:74, color:C.champ, opacity:cinta, padding:'0 10px', whiteSpace:'nowrap'}}>LO MÁS IMPORTANTE</div>
      </div></div>
    <div style={{position:'absolute', left:60, width:560, top:640, display:'flex', flexDirection:'column', alignItems:'center'}}>
      <div style={{fontFamily:'Playfair', fontWeight:900, fontSize:260, lineHeight:1, background:`linear-gradient(170deg, ${C.champ}, ${C.oro} 50%, ${C.oroOsc})`, WebkitBackgroundClip:'text', color:'transparent', transform:`scale(${1+0.12*[0,1,2,3,4,5].reduce((s,k)=>s+prensa(k),0)})`, opacity:n>0?1:0}}>×{Math.max(1,n)}</div>
      <div style={{display:'flex', gap:16, marginTop:10}}>{[0,1,2,3,4,5].map(k => <div key={k} style={{width:44, height:44, borderRadius:22, background: k<n? C.oro : 'rgba(250,240,222,.18)', boxShadow: k<n? `0 0 18px ${C.oro}`:'none', border: k>=3? `3px solid ${C.champ}`:'none'}}/>)}</div>
      <div style={{fontFamily:'Poppins', fontWeight:800, fontSize:54, color:C.crema, marginTop:24, opacity:lerp(t,[59.4,59.7],[0,1])}}>de 4 a 6</div>
      <div style={{fontFamily:'Poppins', fontWeight:600, fontSize:46, color:C.champ, marginTop:6, opacity:lerp(t,[60.6,60.9],[0,1])}}>bien repartidas</div>
    </div>
    <Sal expr={t<T0? 'pensativa' : 'celebrando'} x={660} y={lerp(sp(t,57.0,11),[0,1],[1950,1180])+(pres?18:0)} w={360} rot={-8}/>
    {[0,1,2,3,4,5].map(k => <Nube key={k} x={720} y={1250+(pres?18:0)} t={t} en0={T0+k*paso} n={12} escala={0.7}/>)}
  </AbsoluteFill>;
};
// ---------- Escena 12: mándaselo ----------
const Mandar: React.FC<{t:number}> = ({t}) => {
  const v = vis(t,S.mandar,S.cierre); if (v<=0) return null; const pz = 1+0.035*lerp(t,[S.mandar,S.cierre],[0,1]);
  const vuela = lerp(t,[63.4,64.4],[0,1],Easing.in(Easing.quad));
  return <AbsoluteFill style={{opacity:v, transform:`scale(${pz})`, background:`radial-gradient(circle at 50% 50%, #8E2A38 0%, ${C.vino} 40%, ${C.vino2} 100%)`}}>
    <Polvo t={t} n={20} color={C.champ}/>
    <Sal expr="guiño" x={300} y={760} w={480} rot={Math.sin(t*6)*3}/>
    <div style={{position:'absolute', left:0, right:0, top:1440, display:'flex', justifyContent:'center', transform:`scale(${sp(t,62.15,10)}) translate(${vuela*700}px, ${-vuela*500}px) rotate(${-vuela*20}deg)`}}>
      <div style={{display:'flex', alignItems:'center', gap:20, background:C.crema, borderRadius:50, padding:'18px 44px', fontFamily:'Poppins', fontWeight:800, fontSize:56, color:C.vino}}>
        <svg width="60" height="60" viewBox="0 0 24 24"><path d="M2 21 L23 12 L2 3 L2 10 L17 12 L2 14 Z" fill={C.vino}/></svg>mándaselo</div></div>
    <div style={{position:'absolute', left:0, right:0, top:1600, textAlign:'center', fontFamily:'Poppins', fontWeight:600, fontSize:52, color:C.champ, opacity:lerp(t,[62.7,63.0],[0,1])*(1-vuela)}}>al que dice que no le dura</div>
  </AbsoluteFill>;
};
// ---------- Cierre ----------
const Cierre: React.FC<{t:number}> = ({t}) => {
  if (t < S.cierre-0.2) return null;
  const lt = t-S.cierre, p = sp(t,S.cierre+0.1,12);
  const linea = (txt:string, d:number, st:React.CSSProperties) => <div style={{opacity:lerp(lt,[d,d+0.4],[0,1]), transform:`translateY(${lerp(lt,[d,d+0.4],[30,0],eo)}px)`, ...st}}>{txt}</div>;
  return <AbsoluteFill style={{opacity:lerp(lt,[-0.2,0.25],[0,1]), background:`radial-gradient(circle at 50% 38%, #2b1a10 0%, ${C.negro} 72%)`}}>
    <Polvo t={t} n={40}/>
    <AbsoluteFill style={{alignItems:'center', top:520}}>
      <Img src={staticFile('logo.png')} style={{width:330, transform:`scale(${p})`, mixBlendMode:'screen'}}/>
      {linea('Salma Perfum', 0.5, {fontFamily:'Playfair', fontWeight:900, fontSize:118, color:C.oro, marginTop:-10})}
      {linea('Galería Popular · Valledupar', 1.5, {fontFamily:'Poppins', fontWeight:600, fontSize:56, color:C.crema, marginTop:18})}
      {linea('Locales G135 y G136', 1.8, {fontFamily:'Poppins', fontWeight:400, fontSize:50, color:C.champ, marginTop:6})}
      {linea('WhatsApp 315 835 5822', 2.9, {fontFamily:'Poppins', fontWeight:800, fontSize:62, color:'#fff', marginTop:40, background:C.verde, padding:'14px 44px', borderRadius:50})}
    </AbsoluteFill>
    <div style={{position:'absolute', left:0, right:0, top:1420, textAlign:'center', opacity:lerp(lt,[4.2,4.6],[0,1]), fontFamily:'Playfair', fontStyle:'italic', fontWeight:700, fontSize:68, color:C.champ}}>…y que te dure todo el día</div>
    <Sal expr="feliz" x={lerp(sp(t,S.cierre+3.6,11),[0,1],[1150,860])} y={1560} w={170} rot={-10}/>
  </AbsoluteFill>;
};

// Barrido de luz dorada en cada cambio de escena
const CORTES = [S.ciencia,S.mezcla,S.notas,S.piel,S.calor,S.sangre,S.ante,S.frotar,S.nariz,S.atom,S.mandar,S.cierre];
const Barrido: React.FC<{t:number}> = ({t}) => { const c = CORTES.find(c => t>c-0.35 && t<c+0.25); if (c===undefined) return null;
  const f = lerp(t,[c-0.35,c+0.25],[0,1],eio);
  return <div style={{position:'absolute', left:-700+f*2500, top:-300, width:360, height:2600, transform:'rotate(18deg)', background:'linear-gradient(90deg, rgba(243,214,160,0), rgba(243,214,160,.35), rgba(255,248,230,.55), rgba(243,214,160,.35), rgba(243,214,160,0))', mixBlendMode:'screen', pointerEvents:'none'}}/>; };
// ---------- Subtítulos (palabra activa en píldora) ----------
const ARREGLOS: Record<string,string> = {'galería':'Galería', 'popular':'Popular'};
type Wd = {t:string; s:number; e:number};
const grupos: Wd[][] = (() => { const out: Wd[][] = []; let g: Wd[] = [];
  (WORDS as Wd[]).forEach(w => { g.push({...w, t: ARREGLOS[w.t] ?? w.t}); if ((/[.?!,:]$/.test(w.t) && g.length>=2) || g.length>=4) { out.push(g); g=[]; } });
  if (g.length) out.push(g); return out; })();
const Subtitulos: React.FC<{t:number}> = ({t}) => {
  const i = grupos.findIndex((g,k) => t >= g[0].s-0.08 && (k===grupos.length-1 || t < grupos[k+1][0].s-0.08));
  if (i < 0 || t > S.cierre-0.1) return null;
  const g = grupos[i], claro = en(t,S.piel,S.calor);
  return <div style={{position:'absolute', top:190, left:50, right:50, textAlign:'center', fontFamily:'Poppins', fontWeight:800, fontSize:76, lineHeight:1.3, color: claro? '#3A1A10' : C.crema, textShadow: claro? 'none' : '0 4px 24px rgba(0,0,0,.7)'}}>
    {g.map((w,k) => { const on = t >= w.s-0.05, act = on && (k===g.length-1 || t < g[k+1].s);
      return <span key={k} style={{display:'inline-block', margin:'0 7px', opacity:on?1:(claro?0.4:0.25), transform:`translateY(${on?0:12}px) scale(${act?1.06:1})`, padding:'0 14px', borderRadius:40,
        background: act? `linear-gradient(180deg, ${C.champ}, ${C.oro})` : 'transparent', color: act? C.negro : undefined, textShadow: act? 'none':undefined}}>{w.t}</span>; })}
    {void claro}
  </div>;
};

export const CienciaPerfume: React.FC = () => {
  const f = useCurrentFrame(), ta = f/FPS;
  // los tiempos de las escenas están en la voz de Federico; se convierten a la voz de Alex
  const W2 = WARP as {f:number[]; a:number[]}, ult = W2.a[W2.a.length-1];
  const t = ta >= ult ? W2.f[W2.f.length-1] + (ta-ult) : interpolate(ta, W2.a, W2.f);
  return <AbsoluteFill style={{background:C.negro}}>
    <style>{fontCss}</style>
    <Bokeh t={t}/>
    <Gancho t={t}/>
    <Ciencia t={t}/>
    <Mezcla t={t}/>
    <Notas t={t}/>
    <Piel t={t}/>
    <Calor t={t}/>
    <Sangre t={t}/>
    <Ante t={t}/>
    <Frotar t={t}/>
    <Nariz t={t}/>
    <Atom t={t}/>
    <Mandar t={t}/>
    <Cierre t={t}/>
    <Barrido t={t}/>
    <Subtitulos t={t}/>
    <div style={{position:'absolute', bottom:60, width:'100%', textAlign:'center', fontFamily:'Poppins', fontWeight:600, fontSize:30, color:'rgba(250,240,222,.55)'}}>@perfum.salma</div>
    <Audio src={staticFile('voz-alex.mp3')}/>
  </AbsoluteFill>;
};
