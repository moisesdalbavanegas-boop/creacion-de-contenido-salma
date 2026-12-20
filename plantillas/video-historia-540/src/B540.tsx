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
  gancho:[0,3.6,false], taller:[3.6,6.9,true], historia:[6.9,11.3,true], anos:[11.3,14.5,false],
  copa:[14.5,19.5,false], horno:[19.5,25.0,true], frascos:[25.0,29.8,false], notas:[29.8,35.5,false],
  tiktok:[35.5,39.6,true], precio:[39.6,42.2,false], salmita:[42.2,46.6,false], cierre:[46.6,53.5,true],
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
const FrascoBase: React.FC<{w:number; liquido?:string; brillo?:number}> = ({w, liquido='#E0503F', brillo=0}) => (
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
    <path d="M300 205 L330 205 L330 480 L300 500 Z" fill="#fff" opacity=".18"/>
    <path d="M58 210 L58 490" stroke="#fff" strokeWidth="3" opacity=".6"/>
    <rect x="150" y="300" width="100" height="1.5" fill="#fff" opacity=".7"/>
    <text x="200" y="420" textAnchor="middle" fontFamily="Poppins" fontWeight={600} fontSize="17" letterSpacing="5" fill="#fff" opacity=".85">INSPIRADO</text>
    <rect x="40" y="175" width="320" height="350" fill="#fff" opacity={brillo}/>
  </svg>
);
// Frasco "de estudio": sombra suave y reflejo en el piso, como foto de producto
const Frasco: React.FC<{w:number; liquido?:string; brillo?:number; reflejo?:boolean}> = ({w, liquido, brillo, reflejo=true}) => (
  <div style={{position:'relative', width:w, height:w*1.35}}>
    <div style={{position:'absolute', left:'8%', right:'8%', bottom:-w*0.04, height:w*0.09, borderRadius:'50%', background:'radial-gradient(ellipse, rgba(60,10,15,.35), rgba(60,10,15,0) 70%)'}}/>
    <FrascoBase w={w} liquido={liquido} brillo={brillo}/>
    {reflejo && <div style={{position:'absolute', top:w*1.35, left:0, transform:'scaleY(-1)', opacity:.22, WebkitMaskImage:'linear-gradient(to top, rgba(0,0,0,.9), rgba(0,0,0,0) 45%)', maskImage:'linear-gradient(to top, rgba(0,0,0,.9), rgba(0,0,0,0) 45%)'}}><FrascoBase w={w} liquido={liquido}/></div>}
  </div>
);
// Ondas que salen del frasco cuando la voz dice algo importante
const Ondas: React.FC<{t:number; en:number[]; color?:string; x?:number; y?:number}> = ({t,en,color=C.rojo,x=540,y=1000}) => <>
  {en.map((a,i) => { const lt=t-a; if (lt<0||lt>1.4) return null; const r=lerp(lt,[0,1.4],[120,620],eo);
    return <div key={i} style={{position:'absolute', left:x-r, top:y-r, width:r*2, height:r*2, borderRadius:'50%', border:`5px solid ${color}`, opacity:lerp(lt,[0,1.4],[0.5,0])}}/>; })}
</>;
// Íconos que giran alrededor del frasco (cada uno entra con un "pop")
const Orbita: React.FC<{t:number; items:{ic:React.ReactNode; en:number}[]; cx?:number; cy?:number; rx?:number; ry?:number}> = ({t,items,cx=540,cy=1010,rx=400,ry=330}) => <>
  {items.map((it,i) => { const p=spring({frame:(t-it.en)*FPS, fps:FPS, config:{damping:10, stiffness:180}}); if (t<it.en) return null;
    const a = (i/items.length)*Math.PI*2 - Math.PI/2 + t*0.25; const x=cx+Math.cos(a)*rx, y=cy+Math.sin(a)*ry;
    return <div key={i} style={{position:'absolute', left:x-75, top:y-75, width:150, height:150, borderRadius:75, background:'#fff', boxShadow:'0 12px 30px rgba(80,20,20,.18)', display:'flex', alignItems:'center', justifyContent:'center', transform:`scale(${p})`}}>{it.ic}</div>; })}
</>;
// Título con cinta inclinada detrás (entra barriendo de izquierda a derecha)
const Cinta: React.FC<{t:number; en:number; texto:string; color?:string; y?:number; tinta?:string}> = ({t,en,texto,color=C.rojo,y=440,tinta='#fff'}) => {
  if (t<en) return null; const p=lerp(t,[en,en+0.35],[0,1],eo);
  return <div style={{position:'absolute', top:y, width:'100%', display:'flex', justifyContent:'center'}}>
    <div style={{position:'relative', transform:'rotate(-3deg)'}}>
      <div style={{position:'absolute', left:-30, right:-30, top:'18%', bottom:'8%', background:color, transformOrigin:'left', transform:`scaleX(${p}) skewX(-12deg)`, borderRadius:8}}/>
      <div style={{position:'relative', fontFamily:'Playfair', fontWeight:900, fontSize:84, color:tinta, opacity:lerp(t,[en+0.1,en+0.35],[0,1]), letterSpacing:2, padding:'0 10px', whiteSpace:'nowrap'}}>{texto}</div>
    </div></div>;
};
// Medidor de intensidad hecho de gotitas
const Intensidad: React.FC<{t:number; en:number; nivel:number}> = ({t,en,nivel}) => t<en? null : (
  <div style={{position:'absolute', top:1830-60, left:0, right:0, display:'flex', flexDirection:'column', alignItems:'center', gap:10}}>
    <div style={{fontFamily:'Poppins', fontWeight:600, fontSize:30, letterSpacing:8, color:C.vino, opacity:lerp(t,[en,en+0.3],[0,1])}}>INTENSIDAD</div>
    <div style={{display:'flex', gap:18}}>{[0,1,2,3,4].map(i=>{ const on=lerp(t,[en+0.15+i*0.12,en+0.3+i*0.12],[0,1]); return <svg key={i} width="34" height="46" viewBox="0 0 34 46"><path d="M17 2 C 8 18 3 25 3 31 a14 14 0 0 0 28 0 C 31 25 26 18 17 2Z" fill={i<nivel? C.rojo : '#E8D6CF'} opacity={0.3+0.7*on} transform={`scale(${0.7+0.3*on})`} style={{transformOrigin:'17px 30px'}}/></svg>;})}</div>
  </div>);
// Iconos sencillos
const Ic = {
  copa:<svg width="64" height="64" viewBox="0 0 64 64"><path d="M16 6 Q16 34 32 38 Q48 34 48 6Z" fill="#FBE3E3" stroke={C.rojo} strokeWidth="4"/><path d="M32 38 V54 M20 58 H44" stroke={C.rojo} strokeWidth="4" strokeLinecap="round"/></svg>,
  diamante:<svg width="64" height="64" viewBox="0 0 64 64"><path d="M12 24 L22 10 H42 L52 24 L32 54Z" fill="#FDECEC" stroke={C.rojo} strokeWidth="4" strokeLinejoin="round"/><path d="M12 24 H52 M22 10 L32 54 L42 10" stroke={C.rojo} strokeWidth="3" fill="none"/></svg>,
  corona:<svg width="64" height="64" viewBox="0 0 64 64"><path d="M8 46 L12 18 L24 32 L32 12 L40 32 L52 18 L56 46Z" fill="#FFF1D6" stroke={C.oroOsc} strokeWidth="4" strokeLinejoin="round"/><rect x="8" y="48" width="48" height="7" rx="3" fill={C.oro}/></svg>,
  llama:<svg width="64" height="64" viewBox="0 0 64 64"><path d="M32 6 C 40 20 50 26 50 40 a18 18 0 0 1 -36 0 C 14 30 22 26 24 16 C 28 24 32 24 32 6Z" fill="#FF9A3C"/><path d="M32 30 C 36 38 40 40 40 46 a8 8 0 0 1 -16 0 C 24 42 30 38 32 30Z" fill="#FFE08A"/></svg>,
  brillo:<svg width="64" height="64" viewBox="0 0 64 64"><path d="M32 6 L37 27 L58 32 L37 37 L32 58 L27 37 L6 32 L27 27Z" fill={C.oro}/></svg>,
  corazon:<svg width="64" height="64" viewBox="0 0 64 64"><path d="M32 54 C 8 38 6 22 16 15 C 24 10 30 15 32 20 C 34 15 40 10 48 15 C 58 22 56 38 32 54Z" fill={C.rojo2}/></svg>,
  nube:<svg width="64" height="64" viewBox="0 0 64 64"><circle cx="22" cy="34" r="12" fill="#FFB6CD"/><circle cx="36" cy="26" r="15" fill="#FFC9DA"/><circle cx="46" cy="38" r="11" fill="#FFB6CD"/><path d="M32 44 V60" stroke="#C9A06A" strokeWidth="4"/></svg>,
  comentario:<svg width="64" height="64" viewBox="0 0 64 64"><path d="M8 12 H56 V44 H26 L14 54 V44 H8Z" fill="#25D366"/><circle cx="22" cy="28" r="3.5" fill="#fff"/><circle cx="32" cy="28" r="3.5" fill="#fff"/><circle cx="42" cy="28" r="3.5" fill="#fff"/></svg>,
};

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
  return <AbsoluteFill style={{background:`radial-gradient(circle at 50% 52%, #FFE3E3 0%, #FBF3EC 38%, #EFE4DA 100%)`}}>
    <AbsoluteFill style={{alignItems:'center', justifyContent:'center', top:220}}>
      <div style={{opacity:lerp(lt,[0.6,1.4],[0,1]), transform:`scale(${lerp(lt,[0.6,1.6],[0.8,1],eo)})`}}><Frasco w={560}/></div>
    </AbsoluteFill>
    <AbsoluteFill style={{alignItems:'center', justifyContent:'center', top:-40}}>
      <div style={{transform:`translateY(${y}px) rotate(${lerp(lt,[0,0.8],[-8,0])}deg)`, fontFamily:'Playfair', fontWeight:900, fontSize:380, lineHeight:1,
        background:`linear-gradient(160deg, ${C.rojo2} 0%, ${C.rojo} 40%, #6E0613 70%, ${C.rojo2} 100%)`, WebkitBackgroundClip:'text', color:'transparent',
        filter:'drop-shadow(0 18px 30px rgba(140,10,25,.45))'}}>540</div>
    </AbsoluteFill>
    <Ondas t={lt} en={[0.45]} x={540} y={900}/>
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
      <div style={{marginTop:24, display:'flex', alignItems:'center', gap:14, fontFamily:'Poppins', fontWeight:600, fontSize:54, letterSpacing:8, color:C.crema, opacity:lerp(lt,[1.2,1.8],[0,1])}}><svg width="44" height="56" viewBox="0 0 44 56"><path d="M22 54 C 8 34 2 26 2 18 a20 20 0 0 1 40 0 C 42 26 36 34 22 54Z" fill={C.rojo2}/><circle cx="22" cy="18" r="7" fill="#fff"/></svg>FRANCIA</div>
    </AbsoluteFill></AbsoluteFill>;
};

const Anos = (lt:number) => {
  const n = Math.round(lerp(lt,[0.4,1.7],[0,250],eo));
  return <AbsoluteFill style={{background:`radial-gradient(circle at 50% 50%, #FFF4DC 0%, #F6EADB 55%, #EADCC9 100%)`}}>
    <Particulas t={lt} n={50} color={C.oro} seed={5}/>
    <Orbita t={lt} cy={980} rx={410} ry={360} items={[{ic:Ic.corona,en:0.5},{ic:Ic.brillo,en:0.7},{ic:Ic.copa,en:0.9},{ic:Ic.diamante,en:1.1}]}/>
    <AbsoluteFill style={{alignItems:'center', justifyContent:'center'}}>
      <div style={{fontFamily:'Playfair', fontWeight:900, fontSize:330, color:C.oroOsc, textShadow:`0 10px 40px rgba(217,163,94,.55)`}}>{n}</div>
      <div style={{fontFamily:'Poppins', fontWeight:800, fontSize:90, color:C.vino, letterSpacing:14, marginTop:-30}}>AÑOS</div>
    </AbsoluteFill>
    <Ondas t={lt} en={[1.7]} color={C.oro} y={960}/>
    <Cinta t={lt} en={1.9} texto="ANIVERSARIO" color={C.oro} y={1480} tinta={C.negro}/>
  </AbsoluteFill>;
};

const CopaEsc = (lt:number) => {
  // 14.3: cristal rojo / 16.86 ¿con qué lo pintan? / 18.34 ¡Con oro!
  const rojo = lerp(lt,[3.95,4.8],[0.12,1]);
  const polvo = lt > 2.6 && lt < 5;
  return <AbsoluteFill style={{background:`radial-gradient(circle at 50% 55%, #fff 0%, ${C.crema} 60%, ${C.champ} 100%)`}}>
    <AbsoluteFill style={{alignItems:'center', justifyContent:'center', top:260}}>
      <div style={{transform:`scale(${1+0.04*Math.sin(lt*2)})`}}><Copa w={480} rojo={rojo}/></div>
    </AbsoluteFill>
    {polvo && Array.from({length:60}).map((_,i)=>{ const r=(k:number)=>{const x=Math.sin(i*91.3+k*17.7)*9999; return x-Math.floor(x)}; const y = lerp(lt,[2.6+r(1)*1.2, 3.6+r(1)*1.2],[520,1080]); const op = lerp(lt,[2.6+r(1)*1.2,2.8+r(1)*1.2],[0,1])*lerp(lt,[4.6,5],[1,0]);
      return <div key={i} style={{position:'absolute', left:420+r(2)*240, top:y, width:10, height:10, borderRadius:5, background:C.oro, boxShadow:`0 0 14px ${C.oro}`, opacity:op}}/>;})}
    <Ondas t={lt} en={[3.95]} color={C.oro} y={1060}/>
    <Cinta t={lt} en={0.1} texto="EL CRISTAL ROJO" color={C.rojo}/>
    <Chip t={lt} aparece={4.0} texto="ORO" x={540} y={1650} color={C.oroOsc} icono={<div style={{width:46,height:46,borderRadius:23,background:`radial-gradient(circle at 35% 35%, #FFE9B0, ${C.oro} 60%, ${C.oroOsc})`}}/>}/>
  </AbsoluteFill>;
};

const HornoEsc = (lt:number) => {
  // 19.42 Dicen que el 540... / 22.36 Ahí el oro vuelve rojo el cristal
  const sube = lerp(lt,[0.3,2.2],[0,1],eo);
  const grados = Math.round(540*sube);
  const rojo = lerp(lt,[3.1,4.6],[0.1,1]);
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
  const sello = spring({frame:(lt-3.15)*FPS, fps:FPS, config:{damping:9}});
  return <AbsoluteFill style={{background:`linear-gradient(180deg, ${C.crema}, ${C.champ})`}}>
    <div style={{position:'absolute', top:560, left:90, right:90, display:'grid', gridTemplateColumns:'repeat(10, 1fr)', rowGap:24}}>
      {Array.from({length:50}).map((_,i)=>{ const r=Math.abs(Math.sin(i*37.1))%1; const entra=lerp(lt,[0.2+i*0.025,0.5+i*0.025],[0,1]); const sale=lerp(lt,[3.0+r*0.6,3.25+r*0.6],[1,0]);
        return <div key={i} style={{opacity:entra*Math.max(sale,0.12), transform:`scale(${entra})`, filter: sale<0.5?'grayscale(1)':'none'}}><Frasco w={80}/></div>;})}
    </div>
    <div style={{position:'absolute', top:1420, width:'100%', textAlign:'center', fontFamily:'Poppins', fontWeight:800, fontSize:96, color:C.vino}}>
      solo <span style={{color:C.rojo}}>{Math.round(lerp(lt,[0.3,1.8],[0,250]))}</span> frascos</div>
    {lt>3.1 && <div style={{position:'absolute', top:820, width:'100%', textAlign:'center'}}>
      <span style={{display:'inline-block', transform:`scale(${interpolate(sello,[0,1],[2.6,1])}) rotate(-12deg)`, opacity:sello, border:`12px solid ${C.rojo}`, color:C.rojo, fontFamily:'Poppins', fontWeight:800, fontSize:150, padding:'0 40px', borderRadius:24, background:'rgba(250,240,222,.85)'}}>AGOTADO</span></div>}
  </AbsoluteFill>;
};

const Azafran = () => <svg width="50" height="50" viewBox="0 0 50 50">{[0,1,2].map(i=><path key={i} d={`M${12+i*10} 45 Q${8+i*12} 25 ${16+i*9} 5`} stroke="#B3261E" strokeWidth="5" fill="none" strokeLinecap="round"/>)}</svg>;
const Ambar = () => <svg width="50" height="50" viewBox="0 0 50 50"><polygon points="25,3 46,18 38,46 12,46 4,18" fill="#E89A2C" stroke="#A85D0B" strokeWidth="3"/></svg>;
const Madera = () => <svg width="54" height="50" viewBox="0 0 54 50"><rect x="3" y="12" width="40" height="26" rx="6" fill="#8B5A2B"/><ellipse cx="43" cy="25" rx="9" ry="13" fill="#C9935A"/><ellipse cx="43" cy="25" rx="4" ry="6" fill="#8B5A2B"/></svg>;

const Notas = (lt:number) => {
  // azafrán 0.58, ámbar 1.6, madera 2.26, algodón 3.5, elegante 4.8
  const nube = lerp(lt,[3.4,3.9],[0,1],eo) * lerp(lt,[4.6,5.1],[1,0.3]);
  return <AbsoluteFill style={{background:`radial-gradient(circle at 50% 50%, #FFD9D9 0%, #FBF1EA 42%, #EFE4DA 100%)`}}>
    <Cinta t={lt} en={0.05} texto="ASÍ HUELE" color={C.rojo}/>
    <AbsoluteFill style={{alignItems:'center', justifyContent:'center', top:40}}>
      <div style={{transform:`rotate(${2*Math.sin(lt*1.5)}deg) scale(${lerp(lt,[0,0.6],[0.85,1],eo)})`}}><Frasco w={400} brillo={0.15*Math.max(0,Math.sin(lt*3))}/></div>
    </AbsoluteFill>
    {Array.from({length:9}).map((_,i)=><div key={i} style={{position:'absolute', left:540+Math.cos(i*0.7)*330-110, top:980+Math.sin(i*1.3)*260-110, width:220+i*8, height:220+i*8, borderRadius:'50%', background:'radial-gradient(circle, rgba(255,182,205,.8), rgba(255,182,205,0) 70%)', opacity:nube, transform:`scale(${0.6+0.5*nube})`}}/>)}
    <Orbita t={lt} cy={1000} rx={420} ry={340} items={[{ic:<Azafran/>,en:0.58},{ic:<Ambar/>,en:1.6},{ic:<Madera/>,en:2.26},{ic:Ic.nube,en:3.5}]}/>
    <Ondas t={lt} en={[0.58,1.6,2.26]} y={1000}/>
    <div style={{position:'absolute', top:1490, left:0, right:0, display:'flex', justifyContent:'center', gap:26}}>
      {[['Azafrán',0.58],['Ámbar',1.6],['Madera',2.26],['Algodón de azúcar',3.5]].map(([n,a],i)=>{ const p=spring({frame:(lt-(a as number))*FPS, fps:FPS, config:{damping:12}}); return lt<(a as number)? null :
        <div key={i} style={{transform:`translateY(${(1-p)*40}px)`, opacity:p, fontFamily:'Poppins', fontWeight:800, fontSize:36, color:C.vino, background:'#fff', borderRadius:40, padding:'10px 26px', boxShadow:'0 8px 20px rgba(0,0,0,.1)'}}>{n}</div>;})}
    </div>
    <Intensidad t={lt} en={2.6} nivel={4}/>
    {lt>4.75 && <div style={{position:'absolute', top:1320, width:'100%', textAlign:'center', fontFamily:'Playfair', fontStyle:'italic', fontWeight:700, fontSize:96, color:C.vino, opacity:lerp(lt,[4.75,5.1],[0,1])}}>elegante</div>}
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
  const p = spring({frame:(lt-0.8)*FPS, fps:FPS, config:{damping:7}});
  const tiembla = lt>1.3 && lt<2.0 ? Math.sin(lt*70)*8*lerp(lt,[1.3,2.0],[1,0]) : 0;
  return <AbsoluteFill style={{background:`radial-gradient(circle at 50% 45%, #FFE6E6, #F4EAE0 70%)`, transform:`translateX(${tiembla}px)`}}>
    <Cinta t={lt} en={0.15} texto="EL ORIGINAL" color={C.negro} y={640}/>
    <div style={{position:'absolute', top:1250, left:0, right:0, display:'flex', justifyContent:'center', opacity:lerp(lt,[1.4,1.8],[0,1])}}><Frasco w={260}/></div>
    <div style={{position:'absolute', top:850, left:0, right:0, display:'flex', justifyContent:'center'}}>
      <div style={{transform:`scale(${p}) rotate(-5deg)`, background:C.rojo, color:'#fff', fontFamily:'Poppins', fontWeight:800, fontSize:130, padding:'30px 60px 30px 110px', borderRadius:'30px 30px 30px 30px', position:'relative', boxShadow:'0 30px 60px rgba(200,16,46,.35)'}}>
        <div style={{position:'absolute', left:36, top:'50%', width:40, height:40, marginTop:-20, borderRadius:20, background:C.crema}}/>$1.000.000+</div>
    </div>
  </AbsoluteFill>;
};

const SalmitaEsc = (lt:number) => {
  // 42.2 ¿Tú ya lo oliste? / 43.4 Mándaselo a la amiga
  const expr = lt < 1.1 ? 'sorprendida' : 'feliz';
  const p = spring({frame:lt*FPS, fps:FPS, config:{damping:11}});
  const vuela = lerp(lt,[1.3,2.4],[0,1],eo);
  return <AbsoluteFill style={{background:`radial-gradient(circle at 50% 60%, #fff 0%, ${C.champ} 80%)`}}>
    <svg width="1080" height="1920" style={{position:'absolute'}}>
      <path d={`M120 ${1180+20*Math.sin(lt*3)} C 300 ${1000+40*Math.sin(lt*2)}, 520 ${1300}, 760 ${1120+30*Math.sin(lt*2.5)}`} stroke={C.rojo2} strokeWidth="26" fill="none" strokeLinecap="round" opacity=".55" strokeDasharray="1400" strokeDashoffset={lerp(lt,[0,1],[1400,0])}/>
    </svg>
    <div style={{position:'absolute', left:560, top:720, width:430, transform:`scale(${p})`}} dangerouslySetInnerHTML={{__html: salmita(expr)}}/>
    <div style={{position:'absolute', left:70, top:1180, opacity:lerp(lt,[1.2,1.6],[0,1])}}><Frasco w={300}/></div>
    {lt>1.3 && <div style={{position:'absolute', left:lerp(vuela,[0,1],[380,1100]), top:lerp(vuela,[0,1],[1500,500]), transform:`rotate(-25deg) scale(${1+vuela})`, opacity:1-vuela*0.6}}>
      <svg width="170" height="170" viewBox="0 0 24 24"><path d="M2 21 L23 12 L2 3 L2 10 L17 12 L2 14 Z" fill="#25D366"/></svg></div>}
    {lt>1.6 && <div style={{position:'absolute', top:1650, left:0, right:0, display:'flex', justifyContent:'center', alignItems:'center', gap:20, opacity:lerp(lt,[1.6,2.0],[0,1])}}>{Ic.comentario}<span style={{fontFamily:'Poppins', fontWeight:800, fontSize:58, color:C.vino}}>mándaselo a tu amiga</span></div>}
    <Cinta t={lt} en={0.05} texto="¿YA LO OLISTE?" color={C.rojo}/>
  </AbsoluteFill>;
};

const Cierre = (lt:number) => {
  const p = spring({frame:lt*FPS, fps:FPS, config:{damping:12}});
  const vuelve540 = spring({frame:(lt-4.8)*FPS, fps:FPS, config:{damping:9}});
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
    {lt>4.8 && <AbsoluteFill style={{alignItems:'center', justifyContent:'center', background:`rgba(250,240,222,${Math.min(1,1.2*vuelve540)})`}}>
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
