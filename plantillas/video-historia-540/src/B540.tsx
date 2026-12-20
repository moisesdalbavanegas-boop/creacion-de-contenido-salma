import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring, Audio, Img, staticFile, Easing} from 'remotion';
import WORDS from './words.json';
import salmita from '../../../mascota/video/fuente/salmita.js';

const FPS = 30;
const C = {crema:'#FAF0DE', champ:'#F3D6A0', oro:'#D9A35E', oroOsc:'#B9803F', negro:'#0B0806', vino:'#7A1E2C', rojo:'#C8102E', rojo2:'#E53945'};
const cl = {extrapolateLeft:'clamp', extrapolateRight:'clamp'} as const;
const lerp = (t:number, a:number[], b:number[], e?:(x:number)=>number) => interpolate(t, a, b, {...cl, easing:e});
const eo = Easing.out(Easing.cubic);
const fontCss = `
@font-face{font-family:Poppins;font-weight:400;src:url(${staticFile('poppins-latin-400-normal.woff2')})}
@font-face{font-family:Poppins;font-weight:600;src:url(${staticFile('poppins-latin-600-normal.woff2')})}
@font-face{font-family:Poppins;font-weight:800;src:url(${staticFile('poppins-latin-800-normal.woff2')})}
@font-face{font-family:Playfair;font-weight:700;src:url(${staticFile('playfair-display-latin-700-normal.woff2')})}
@font-face{font-family:Playfair;font-weight:900;src:url(${staticFile('playfair-display-latin-900-normal.woff2')})}
@font-face{font-family:Playfair;font-style:italic;font-weight:700;src:url(${staticFile('playfair-display-latin-700-italic.woff2')})}`;

// Escenas: [inicio, fin, oscuro?]
const S = {
  gancho:[0,3.6,false], taller:[3.6,6.6,true], historia:[6.6,11.1,true], anos:[11.1,14.3,true],
  copa:[14.3,19.4,false], horno:[19.4,24.7,true], frascos:[24.7,29.4,false], notas:[29.4,34.9,false],
  tiktok:[34.9,38.9,true], precio:[38.9,42.1,false], salmita:[42.1,46.5,false], cierre:[46.5,53,true],
} as const;
type Key = keyof typeof S;
const oscuroEn = (t:number) => { for (const k of Object.keys(S) as Key[]) { const [a,b,d]=S[k]; if (t>=a && t<b) return d; } return true; };

// Envoltura de escena: entra acercándose, sale haciendo zoom (sensación de una sola cámara que viaja)
const Escena: React.FC<{k:Key; t:number; children:(lt:number)=>React.ReactNode}> = ({k,t,children}) => {
  const [a,b] = S[k];
  if (t < a-0.4 || t > b+0.4) return null;
  const op = Math.min(lerp(t,[a-0.25,a+0.15],[0,1]), lerp(t,[b-0.15,b+0.25],[1,0]));
  const sc = lerp(t,[a-0.25,a+0.6],[0.9,1],eo) * lerp(t,[b-0.3,b+0.25],[1,1.35]);
  return <AbsoluteFill style={{opacity:op, transform:`scale(${sc})`}}>{children(t-a)}</AbsoluteFill>;
};

// ---------- Dibujos ----------
const Frasco: React.FC<{w:number; liquido?:string; brillo?:number}> = ({w, liquido='#E0503F', brillo=0}) => (
  <svg width={w} height={w*1.35} viewBox="0 0 400 540">
    <defs>
      <linearGradient id="cr" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity=".85"/><stop offset=".25" stopColor="#fff" stopOpacity=".25"/><stop offset=".75" stopColor="#fff" stopOpacity=".15"/><stop offset="1" stopColor="#fff" stopOpacity=".7"/></linearGradient>
      <linearGradient id="liq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={liquido} stopOpacity=".75"/><stop offset="1" stopColor="#8E0E1C" stopOpacity=".95"/></linearGradient>
      <linearGradient id="tapa" x1="0" x2="1"><stop offset="0" stopColor="#F3D6A0"/><stop offset=".5" stopColor="#D9A35E"/><stop offset="1" stopColor="#9C6A2E"/></linearGradient>
    </defs>
    <rect x="135" y="20" width="130" height="110" rx="10" fill="url(#tapa)"/>
    <rect x="160" y="128" width="80" height="34" fill="#C9A06A"/>
    <path d="M70 175 L330 175 L360 205 L360 495 L330 525 L70 525 L40 495 L40 205 Z" fill="url(#liq)"/>
    <path d="M70 175 L330 175 L360 205 L360 495 L330 525 L70 525 L40 495 L40 205 Z" fill="url(#cr)" stroke="#fff" strokeOpacity=".9" strokeWidth="5"/>
    <path d="M70 200 L95 200 L95 500 L70 500 Z" fill="#fff" opacity=".35"/>
    <text x="200" y="380" textAnchor="middle" fontFamily="Playfair" fontWeight={900} fontSize="74" fill="#fff" opacity=".9">540</text>
    <rect x="40" y="175" width="320" height="350" fill="#fff" opacity={brillo}/>
  </svg>
);

const Particulas: React.FC<{t:number; n?:number; color?:string; seed?:number}> = ({t,n=40,color=C.oro,seed=1}) => (
  <AbsoluteFill>
    {Array.from({length:n}).map((_,i) => {
      const r = (k:number) => { const x = Math.sin(i*12.9898*seed+k*78.233)*43758.5453; return x-Math.floor(x); };
      const x = r(1)*1080, sp = 30+r(2)*70, y = (1920 - ((t*sp + r(3)*1920) % 2100)) ;
      const s = 4+r(4)*10, tw = 0.4+0.6*Math.abs(Math.sin(t*2+i));
      return <div key={i} style={{position:'absolute', left:x, top:y, width:s, height:s, borderRadius:'50%', background:color, opacity:tw*0.7, boxShadow:`0 0 ${s*2}px ${color}`}}/>;
    })}
  </AbsoluteFill>
);

const Chip: React.FC<{texto:string; aparece:number; t:number; color?:string; x:number; y:number; icono?:React.ReactNode}> = ({texto,aparece,t,color=C.vino,x,y,icono}) => {
  const p = spring({frame:(t-aparece)*FPS, fps:FPS, config:{damping:12}});
  if (t < aparece) return null;
  return <div style={{position:'absolute', left:x, top:y, transform:`translate(-50%,-50%) scale(${p})`, display:'flex', alignItems:'center', gap:18, background:'#fff', borderRadius:60, padding:'18px 36px 18px 22px', boxShadow:'0 14px 40px rgba(0,0,0,.18)', fontFamily:'Poppins', fontWeight:800, fontSize:52, color}}>
    {icono}{texto}</div>;
};

// ---------- Subtítulos palabra por palabra (arriba) ----------
const ARREGLOS: Record<string,string> = {'Perfume,':'Perfum,', 'galería':'Galería', 'popular,':'Popular,'};
type W = {t:string; s:number; e:number};
const grupos: W[][] = (() => {
  const out: W[][] = []; let g: W[] = [];
  (WORDS as W[]).forEach((w) => { g.push({...w, t: ARREGLOS[w.t] ?? w.t}); if (/[.?!,]$/.test(w.t) && g.length>=2 || g.length>=5) { out.push(g); g=[]; } });
  if (g.length) out.push(g); return out;
})();
const Subtitulos: React.FC<{t:number}> = ({t}) => {
  const i = grupos.findIndex((g,k) => t >= g[0].s-0.08 && (k===grupos.length-1 || t < grupos[k+1][0].s-0.08));
  if (i < 0) return null;
  const g = grupos[i], dark = oscuroEn(t);
  return <div style={{position:'absolute', top:210, left:70, right:70, textAlign:'center', fontFamily:'Poppins', fontWeight:800, fontSize:76, lineHeight:1.28, color: dark? C.crema : C.negro, textShadow: dark? '0 4px 20px rgba(0,0,0,.6)':'0 2px 12px rgba(255,255,255,.6)'}}>
    {g.map((w,k) => {
      const on = t >= w.s - 0.05, activo = on && (k===g.length-1 || t < g[k+1].s);
      return <span key={k} style={{display:'inline-block', margin:'0 8px', opacity: on?1:0.25, transform:`translateY(${on?0:10}px)`,
        padding:'0 12px', borderRadius:14, background: activo? C.rojo : 'transparent', color: activo? '#fff': undefined}}>{w.t}</span>;
    })}
  </div>;
};

// ---------- Escenas ----------
const Gancho = (lt:number) => {
  const caida = spring({frame:lt*FPS, fps:FPS, config:{damping:9, mass:0.8}});
  const y = interpolate(caida,[0,1],[-900,0]);
  return <AbsoluteFill style={{background:`radial-gradient(circle at 50% 55%, #fff 0%, ${C.crema} 45%, ${C.champ} 100%)`}}>
    <AbsoluteFill style={{alignItems:'center', justifyContent:'center', top:220}}>
      <div style={{opacity:lerp(lt,[0.6,1.4],[0,1]), transform:`scale(${lerp(lt,[0.6,1.6],[0.8,1],eo)})`}}><Frasco w={560}/></div>
    </AbsoluteFill>
    <AbsoluteFill style={{alignItems:'center', justifyContent:'center', top:-40}}>
      <div style={{transform:`translateY(${y}px) rotate(${lerp(lt,[0,0.8],[-8,0])}deg)`, fontFamily:'Playfair', fontWeight:900, fontSize:380, lineHeight:1,
        background:`linear-gradient(160deg, ${C.rojo2} 0%, ${C.rojo} 40%, #6E0613 70%, ${C.rojo2} 100%)`, WebkitBackgroundClip:'text', color:'transparent',
        filter:'drop-shadow(0 18px 30px rgba(140,10,25,.45))'}}>540</div>
    </AbsoluteFill>
    <Particulas t={lt} n={30} color={C.oro}/>
  </AbsoluteFill>;
};

const Horno: React.FC<{lt:number; intensidad?:number}> = ({lt,intensidad=1}) => {
  const fl = 0.85 + 0.15*Math.sin(lt*9) + 0.08*Math.sin(lt*23);
  return <AbsoluteFill style={{background:`radial-gradient(ellipse at 50% 78%, rgba(255,140,40,${0.55*fl*intensidad}) 0%, rgba(122,30,44,.5) 35%, ${C.negro} 75%)`}}>
    <svg width="1080" height="1920" style={{position:'absolute'}}>
      <path d="M260 1720 L260 1240 Q540 1020 820 1240 L820 1720 Z" fill="#1d1210" stroke={C.oroOsc} strokeWidth="6"/>
      <path d="M340 1720 L340 1300 Q540 1150 740 1300 L740 1720 Z" fill={`rgba(255,${120+40*fl},30,${0.9*fl})`}/>
      {Array.from({length:7}).map((_,i)=><ellipse key={i} cx={400+i*45} cy={1700-((lt*160+i*70)%380)} rx={16} ry={30} fill="#FFD27A" opacity={0.7}/>)}
    </svg>
  </AbsoluteFill>;
};

const Taller = (lt:number) => <AbsoluteFill><Horno lt={lt}/><Particulas t={lt} n={45} color="#FFB347" seed={3}/>
  <AbsoluteFill style={{alignItems:'center', top:720}}>
    <div style={{fontFamily:'Playfair', fontStyle:'italic', fontWeight:700, fontSize:96, color:C.champ, opacity:lerp(lt,[0.8,1.6],[0,1]), transform:`translateY(${lerp(lt,[0.8,1.6],[40,0],eo)}px)`}}>una fábrica de cristal</div>
  </AbsoluteFill></AbsoluteFill>;

const Copa: React.FC<{w:number; rojo:number; brillo?:number}> = ({w,rojo,brillo=1}) => {
  const col = `rgba(${200+20*rojo},${255-235*rojo},${255-225*rojo},${0.25+0.6*rojo})`;
  return <svg width={w} height={w*1.5} viewBox="0 0 300 450">
    <path d="M40 20 Q40 220 150 250 Q260 220 260 20 Z" fill={col} stroke="#fff" strokeWidth="5" strokeOpacity=".9"/>
    <path d="M65 40 Q68 170 120 215" stroke="#fff" strokeWidth="10" fill="none" opacity={0.55*brillo} strokeLinecap="round"/>
    <rect x="142" y="248" width="16" height="140" fill={col} stroke="#fff" strokeWidth="3" strokeOpacity=".8"/>
    <ellipse cx="150" cy="400" rx="90" ry="22" fill={col} stroke="#fff" strokeWidth="4" strokeOpacity=".8"/>
  </svg>;
};

const Historia = (lt:number) => {
  const sello = spring({frame:(lt-0.4)*FPS, fps:FPS, config:{damping:10}});
  return <AbsoluteFill><Horno lt={lt+3} intensidad={0.6}/>
    <AbsoluteFill style={{alignItems:'center', justifyContent:'center', flexDirection:'row', gap:40, top:350}}>
      {[0,1,2].map(i => <div key={i} style={{transform:`translateY(${lerp(lt,[0.2+i*0.25,1+i*0.25],[300,0],eo)}px)`, opacity:lerp(lt,[0.2+i*0.25,0.8+i*0.25],[0,1])}}><Copa w={i===1?300:230} rojo={i===1?0.15:0} brillo={0.6+0.4*Math.sin(lt*3+i)}/></div>)}
    </AbsoluteFill>
    <AbsoluteFill style={{alignItems:'center', top:640}}>
      <div style={{transform:`scale(${interpolate(sello,[0,1],[3,1])}) rotate(-6deg)`, opacity:sello, border:`8px solid ${C.oro}`, borderRadius:30, padding:'10px 50px', fontFamily:'Playfair', fontWeight:900, fontSize:150, color:C.oro, background:'rgba(11,8,6,.6)'}}>1764</div>
      <div style={{marginTop:24, fontFamily:'Poppins', fontWeight:600, fontSize:54, letterSpacing:8, color:C.crema, opacity:lerp(lt,[1.2,1.8],[0,1])}}>FRANCIA</div>
    </AbsoluteFill></AbsoluteFill>;
};

const Anos = (lt:number) => {
  const n = Math.round(lerp(lt,[0.4,1.7],[0,250],eo));
  return <AbsoluteFill style={{background:`radial-gradient(circle at 50% 50%, #3a0d16 0%, ${C.negro} 70%)`}}>
    <Particulas t={lt} n={70} color={C.oro} seed={5}/>
    <AbsoluteFill style={{alignItems:'center', justifyContent:'center'}}>
      <div style={{fontFamily:'Playfair', fontWeight:900, fontSize:330, color:C.oro, textShadow:`0 0 60px ${C.oro}`}}>{n}</div>
      <div style={{fontFamily:'Poppins', fontWeight:800, fontSize:90, color:C.crema, letterSpacing:14}}>AÑOS</div>
      <div style={{marginTop:60, opacity:lerp(lt,[1.9,2.5],[0,1]), transform:`scale(${lerp(lt,[1.9,2.5],[0.6,1],eo)})`}}><Frasco w={260}/></div>
    </AbsoluteFill></AbsoluteFill>;
};

const CopaEsc = (lt:number) => {
  // 14.3: cristal rojo / 16.86 ¿con qué lo pintan? / 18.34 ¡Con oro!
  const rojo = lerp(lt,[4.0,4.9],[0.12,1]);
  const polvo = lt > 2.6 && lt < 5;
  return <AbsoluteFill style={{background:`radial-gradient(circle at 50% 55%, #fff 0%, ${C.crema} 60%, ${C.champ} 100%)`}}>
    <AbsoluteFill style={{alignItems:'center', justifyContent:'center', top:260}}>
      <div style={{transform:`scale(${1+0.04*Math.sin(lt*2)})`}}><Copa w={480} rojo={rojo}/></div>
    </AbsoluteFill>
    {polvo && Array.from({length:60}).map((_,i)=>{ const r=(k:number)=>{const x=Math.sin(i*91.3+k*17.7)*9999; return x-Math.floor(x)}; const y = lerp(lt,[2.6+r(1)*1.2, 3.6+r(1)*1.2],[520,1080]); const op = lerp(lt,[2.6+r(1)*1.2,2.8+r(1)*1.2],[0,1])*lerp(lt,[4.6,5],[1,0]);
      return <div key={i} style={{position:'absolute', left:420+r(2)*240, top:y, width:10, height:10, borderRadius:5, background:C.oro, boxShadow:`0 0 14px ${C.oro}`, opacity:op}}/>;})}
    <Chip t={lt} aparece={4.05} texto="ORO" x={540} y={1650} color={C.oroOsc} icono={<div style={{width:46,height:46,borderRadius:23,background:`radial-gradient(circle at 35% 35%, #FFE9B0, ${C.oro} 60%, ${C.oroOsc})`}}/>}/>
  </AbsoluteFill>;
};

const HornoEsc = (lt:number) => {
  // 19.42 Dicen que el 540... / 22.36 Ahí el oro vuelve rojo el cristal
  const sube = lerp(lt,[0.3,2.2],[0,1],eo);
  const grados = Math.round(540*sube);
  const rojo = lerp(lt,[2.9,4.4],[0.1,1]);
  return <AbsoluteFill><Horno lt={lt} intensidad={0.5+0.7*sube}/>
    <svg width="1080" height="1920" style={{position:'absolute'}}>
      <rect x="150" y="620" width="90" height="760" rx="45" fill="#2a1a16" stroke={C.crema} strokeWidth="6"/>
      <rect x="170" y={1360-720*sube} width="50" height={720*sube} rx="25" fill={C.rojo}/>
      <circle cx="195" cy="1420" r="80" fill={C.rojo} stroke={C.crema} strokeWidth="6"/>
    </svg>
    <div style={{position:'absolute', left:300, top:620, fontFamily:'Playfair', fontWeight:900, fontSize:230, color:C.champ, textShadow:'0 0 40px rgba(255,150,40,.7)'}}>{grados}°</div>
    <div style={{position:'absolute', left:430, top:980}}><Copa w={420} rojo={rojo}/></div>
  </AbsoluteFill>;
};

const Frascos = (lt:number) => {
  // 24.78 Primero hicieron solo 250 / 27.74 y se acabaron enseguida
  const sello = spring({frame:(lt-3.3)*FPS, fps:FPS, config:{damping:9}});
  return <AbsoluteFill style={{background:`linear-gradient(180deg, ${C.crema}, ${C.champ})`}}>
    <div style={{position:'absolute', top:560, left:90, right:90, display:'grid', gridTemplateColumns:'repeat(10, 1fr)', rowGap:24}}>
      {Array.from({length:50}).map((_,i)=>{ const r=Math.abs(Math.sin(i*37.1))%1; const entra=lerp(lt,[0.2+i*0.025,0.5+i*0.025],[0,1]); const sale=lerp(lt,[3.0+r*0.6,3.25+r*0.6],[1,0]);
        return <div key={i} style={{opacity:entra*Math.max(sale,0.12), transform:`scale(${entra})`, filter: sale<0.5?'grayscale(1)':'none'}}><Frasco w={80}/></div>;})}
    </div>
    <div style={{position:'absolute', top:1420, width:'100%', textAlign:'center', fontFamily:'Poppins', fontWeight:800, fontSize:96, color:C.vino}}>
      solo <span style={{color:C.rojo}}>{Math.round(lerp(lt,[0.3,1.8],[0,250]))}</span> frascos</div>
    {lt>3.2 && <div style={{position:'absolute', top:820, width:'100%', textAlign:'center'}}>
      <span style={{display:'inline-block', transform:`scale(${interpolate(sello,[0,1],[2.6,1])}) rotate(-12deg)`, opacity:sello, border:`12px solid ${C.rojo}`, color:C.rojo, fontFamily:'Poppins', fontWeight:800, fontSize:150, padding:'0 40px', borderRadius:24, background:'rgba(250,240,222,.85)'}}>AGOTADO</span></div>}
  </AbsoluteFill>;
};

const Azafran = () => <svg width="50" height="50" viewBox="0 0 50 50">{[0,1,2].map(i=><path key={i} d={`M${12+i*10} 45 Q${8+i*12} 25 ${16+i*9} 5`} stroke="#B3261E" strokeWidth="5" fill="none" strokeLinecap="round"/>)}</svg>;
const Ambar = () => <svg width="50" height="50" viewBox="0 0 50 50"><polygon points="25,3 46,18 38,46 12,46 4,18" fill="#E89A2C" stroke="#A85D0B" strokeWidth="3"/></svg>;
const Madera = () => <svg width="54" height="50" viewBox="0 0 54 50"><rect x="3" y="12" width="40" height="26" rx="6" fill="#8B5A2B"/><ellipse cx="43" cy="25" rx="9" ry="13" fill="#C9935A"/><ellipse cx="43" cy="25" rx="4" ry="6" fill="#8B5A2B"/></svg>;

const Notas = (lt:number) => {
  // 29.52 Huele... azafrán 29.82, ámbar 30.86, madera 31.48, algodón 32.56, elegante 34.02
  const nube = lerp(lt,[3.1,3.6],[0,1],eo) * lerp(lt,[4.4,4.9],[1,0.35]);
  return <AbsoluteFill style={{background:`radial-gradient(circle at 50% 45%, #fff 0%, ${C.crema} 50%, #F6D9D2 100%)`}}>
    <AbsoluteFill style={{alignItems:'center', justifyContent:'center', top:120}}>
      <div style={{transform:`rotate(${2*Math.sin(lt*1.5)}deg)`}}><Frasco w={460} brillo={0.15*Math.max(0,Math.sin(lt*3))}/></div>
    </AbsoluteFill>
    {Array.from({length:9}).map((_,i)=><div key={i} style={{position:'absolute', left:540+Math.cos(i*0.7)*330-110, top:900+Math.sin(i*1.3)*260-110, width:220+i*8, height:220+i*8, borderRadius:'50%', background:'radial-gradient(circle, rgba(255,182,205,.85), rgba(255,182,205,0) 70%)', opacity:nube, transform:`scale(${0.6+0.5*nube})`}}/>)}
    <Chip t={lt} aparece={0.3} texto="Azafrán" x={300} y={1500} icono={<Azafran/>}/>
    <Chip t={lt} aparece={1.35} texto="Ámbar" x={780} y={1500} icono={<Ambar/>}/>
    <Chip t={lt} aparece={2.0} texto="Madera dulce" x={540} y={1650} icono={<Madera/>}/>
    {lt>4.5 && <div style={{position:'absolute', top:600, width:'100%', textAlign:'center', fontFamily:'Playfair', fontStyle:'italic', fontWeight:700, fontSize:110, color:C.vino, opacity:lerp(lt,[4.6,5],[0,1])}}>elegante</div>}
  </AbsoluteFill>;
};

const TikTok = (lt:number) => {
  const n = Math.round(lerp(lt,[0.4,3.4],[0,1000000], Easing.in(Easing.quad)));
  return <AbsoluteFill style={{background:`radial-gradient(circle at 50% 50%, #2b0a12 0%, ${C.negro} 75%)`}}>
    {[-1,0,1].map(i=>{ const p=spring({frame:(lt-0.3-Math.abs(i)*0.35)*FPS, fps:FPS, config:{damping:12}}); return <div key={i} style={{position:'absolute', left:540+i*330-150, top:700+Math.abs(i)*80, width:300, height:600, borderRadius:44, background:'#111', border:'8px solid #333', transform:`scale(${p}) rotate(${i*8}deg)`, overflow:'hidden', display:'flex', alignItems:'center', justifyContent:'center'}}>
      <div style={{position:'absolute', inset:0, background:`linear-gradient(180deg, ${C.vino}, #1a0508)`}}/><div style={{position:'relative'}}><Frasco w={170}/></div></div>;})}
    {Array.from({length:18}).map((_,i)=>{ const r=(k:number)=>{const x=Math.sin(i*55.1+k*3.3)*999; return x-Math.floor(x)}; const y=1500-((lt-r(1)*2)*420); return lt>r(1)*2 ? <div key={i} style={{position:'absolute', left:150+r(2)*780, top:y, fontSize:60+r(3)*40, color:i%2?C.rojo2:'#FF6B8B', opacity:lerp(y,[500,900],[0,1])}}>♥</div>:null;})}
    <div style={{position:'absolute', top:1480, width:'100%', textAlign:'center', fontFamily:'Poppins', fontWeight:800, fontSize:100, color:C.crema}}>{n.toLocaleString('es-CO')}<span style={{fontSize:56, color:C.oro}}> ♥</span></div>
  </AbsoluteFill>;
};

const Precio = (lt:number) => {
  const p = spring({frame:(lt-0.6)*FPS, fps:FPS, config:{damping:7}});
  const tiembla = lt>1.6 && lt<2.6 ? Math.sin(lt*70)*10 : 0;
  return <AbsoluteFill style={{background:C.crema, transform:`translateX(${tiembla}px)`}}>
    <div style={{position:'absolute', top:700, width:'100%', textAlign:'center', fontFamily:'Playfair', fontStyle:'italic', fontWeight:700, fontSize:84, color:C.vino, opacity:lerp(lt,[0.5,1],[0,1])}}>el original</div>
    <div style={{position:'absolute', top:850, left:0, right:0, display:'flex', justifyContent:'center'}}>
      <div style={{transform:`scale(${p}) rotate(-5deg)`, background:C.rojo, color:'#fff', fontFamily:'Poppins', fontWeight:800, fontSize:130, padding:'30px 60px 30px 110px', borderRadius:'30px 30px 30px 30px', position:'relative', boxShadow:'0 30px 60px rgba(200,16,46,.35)'}}>
        <div style={{position:'absolute', left:36, top:'50%', width:40, height:40, marginTop:-20, borderRadius:20, background:C.crema}}/>$1.000.000+</div>
    </div>
    <div style={{position:'absolute', top:1250, width:'100%', textAlign:'center', fontFamily:'Poppins', fontWeight:800, fontSize:120, color:C.negro, opacity:lerp(lt,[0,0.3],[0,1])*lerp(lt,[0.9,1.3],[1,0])}}>¡Eche!</div>
  </AbsoluteFill>;
};

const SalmitaEsc = (lt:number) => {
  // 42.2 ¿Tú ya lo oliste? / 43.4 Mándaselo a la amiga
  const expr = lt < 1.2 ? 'sorprendida' : 'feliz';
  const p = spring({frame:lt*FPS, fps:FPS, config:{damping:11}});
  const vuela = lerp(lt,[1.5,2.6],[0,1],eo);
  return <AbsoluteFill style={{background:`radial-gradient(circle at 50% 60%, #fff 0%, ${C.champ} 80%)`}}>
    <svg width="1080" height="1920" style={{position:'absolute'}}>
      <path d={`M120 ${1180+20*Math.sin(lt*3)} C 300 ${1000+40*Math.sin(lt*2)}, 520 ${1300}, 760 ${1120+30*Math.sin(lt*2.5)}`} stroke={C.rojo2} strokeWidth="26" fill="none" strokeLinecap="round" opacity=".55" strokeDasharray="1400" strokeDashoffset={lerp(lt,[0,1],[1400,0])}/>
    </svg>
    <div style={{position:'absolute', left:560, top:720, width:430, transform:`scale(${p})`}} dangerouslySetInnerHTML={{__html: salmita(expr)}}/>
    <div style={{position:'absolute', left:70, top:1180, opacity:lerp(lt,[1.2,1.6],[0,1])}}><Frasco w={300}/></div>
    {lt>1.3 && <div style={{position:'absolute', left:lerp(vuela,[0,1],[380,1100]), top:lerp(vuela,[0,1],[1500,500]), transform:`rotate(-25deg) scale(${1+vuela})`, opacity:1-vuela*0.6}}>
      <svg width="170" height="170" viewBox="0 0 24 24"><path d="M2 21 L23 12 L2 3 L2 10 L17 12 L2 14 Z" fill="#25D366"/></svg></div>}
    {lt>1.8 && <div style={{position:'absolute', top:1700, width:'100%', textAlign:'center', fontFamily:'Poppins', fontWeight:800, fontSize:64, color:C.vino, opacity:lerp(lt,[1.8,2.2],[0,1])}}>mándaselo a tu amiga</div>}
  </AbsoluteFill>;
};

const Cierre = (lt:number) => {
  const p = spring({frame:lt*FPS, fps:FPS, config:{damping:12}});
  const vuelve540 = spring({frame:(lt-4.2)*FPS, fps:FPS, config:{damping:9}});
  const linea = (txt:string, d:number, st:React.CSSProperties) => <div style={{opacity:lerp(lt,[d,d+0.4],[0,1]), transform:`translateY(${lerp(lt,[d,d+0.4],[30,0],eo)}px)`, ...st}}>{txt}</div>;
  return <AbsoluteFill style={{background:`radial-gradient(circle at 50% 40%, #2b1a10 0%, ${C.negro} 70%)`}}>
    <Particulas t={lt} n={40} color={C.oro} seed={9}/>
    <AbsoluteFill style={{alignItems:'center', top:560}}>
      <Img src={staticFile('logo.png')} style={{width:360, transform:`scale(${p})`, mixBlendMode:'screen'}}/>
      {linea('Salma Perfum', 0.3, {fontFamily:'Playfair', fontWeight:900, fontSize:120, color:C.oro, marginTop:-10})}
      {linea('Galería Popular · Valledupar', 0.8, {fontFamily:'Poppins', fontWeight:600, fontSize:58, color:C.crema, marginTop:20})}
      {linea('Locales G135 y G136', 1.1, {fontFamily:'Poppins', fontWeight:400, fontSize:52, color:C.champ, marginTop:6})}
      {linea('WhatsApp 315 835 5822', 1.4, {fontFamily:'Poppins', fontWeight:800, fontSize:64, color:'#fff', marginTop:40, background:'#1EA952', padding:'14px 44px', borderRadius:50})}
      {linea('Versión inspirada en el 540', 2.4, {fontFamily:'Playfair', fontStyle:'italic', fontWeight:700, fontSize:66, color:C.champ, marginTop:40, borderBottom:`4px solid ${C.rojo2}`, paddingBottom:8})}
    </AbsoluteFill>
    {lt>4.2 && <AbsoluteFill style={{alignItems:'center', justifyContent:'center', background:`rgba(250,240,222,${Math.min(1,1.2*vuelve540)})`}}>
      <div style={{transform:`scale(${vuelve540})`, fontFamily:'Playfair', fontWeight:900, fontSize:380, background:`linear-gradient(160deg, ${C.rojo2}, ${C.rojo} 40%, #6E0613 70%, ${C.rojo2})`, WebkitBackgroundClip:'text', color:'transparent'}}>540</div>
    </AbsoluteFill>}
  </AbsoluteFill>;
};

export const B540: React.FC = () => {
  const f = useCurrentFrame(), t = f/FPS;
  return <AbsoluteFill style={{background:C.negro}}>
    <style>{fontCss}</style>
    <Escena k="gancho" t={t}>{Gancho}</Escena>
    <Escena k="taller" t={t}>{Taller}</Escena>
    <Escena k="historia" t={t}>{Historia}</Escena>
    <Escena k="anos" t={t}>{Anos}</Escena>
    <Escena k="copa" t={t}>{CopaEsc}</Escena>
    <Escena k="horno" t={t}>{HornoEsc}</Escena>
    <Escena k="frascos" t={t}>{Frascos}</Escena>
    <Escena k="notas" t={t}>{Notas}</Escena>
    <Escena k="tiktok" t={t}>{TikTok}</Escena>
    <Escena k="precio" t={t}>{Precio}</Escena>
    <Escena k="salmita" t={t}>{SalmitaEsc}</Escena>
    <Escena k="cierre" t={t}>{Cierre}</Escena>
    <Subtitulos t={t}/>
    <div style={{position:'absolute', bottom:70, width:'100%', textAlign:'center', fontFamily:'Poppins', fontWeight:600, fontSize:34, color: oroscuro(t)}}>@perfum.salma</div>
  </AbsoluteFill>;
};
const oroscuro = (t:number) => oscuroEn(t) ? 'rgba(250,240,222,.6)' : 'rgba(11,8,6,.45)';
