// Video "¿Dónde ponerse el perfume pa' que dure?" · Salma Perfum
// Motor: Three.js (3D de verdad) dentro de Remotion + capas 2D encima (subtítulos, chips, Salmita).
import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring, Audio, Img, staticFile, Easing} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import WORDS from './words.json';
import salmita from '../../../mascota/video/fuente/salmita.js';

export const FPS = 30;
export const DURACION = 48.5;
const W = 1080, H = 1920;
const C = {crema:'#FAF0DE', champ:'#F3D6A0', oro:'#D9A35E', oroOsc:'#B9803F', negro:'#0B0806', vino:'#7A1E2C', vino2:'#3A0E16', rojo:'#E53945', verde:'#1EA952'};
const cl = {extrapolateLeft:'clamp', extrapolateRight:'clamp'} as const;
const lerp = (t:number, a:number[], b:number[], e?:(x:number)=>number) => interpolate(t, a, b, {...cl, easing:e});
const eo = Easing.out(Easing.cubic), eio = Easing.inOut(Easing.cubic);
const sp = (t:number, en:number, d=12) => spring({frame:(t-en)*FPS, fps:FPS, config:{damping:d}});
const rnd = (i:number, k:number) => { const x = Math.sin(i*12.9898+k*78.233)*43758.5453; return x-Math.floor(x); };
const fontCss = `
@font-face{font-family:Poppins;font-weight:400;src:url(${staticFile('poppins-latin-400-normal.woff2')})}
@font-face{font-family:Poppins;font-weight:600;src:url(${staticFile('poppins-latin-600-normal.woff2')})}
@font-face{font-family:Poppins;font-weight:800;src:url(${staticFile('poppins-latin-800-normal.woff2')})}
@font-face{font-family:Playfair;font-weight:900;src:url(${staticFile('playfair-display-latin-900-normal.woff2')})}
@font-face{font-family:Playfair;font-style:italic;font-weight:700;src:url(${staticFile('playfair-display-latin-700-italic.woff2')})}`;

// ---------- Tiempos (segundos de la voz de Alejandro) ----------
const T = {gancho:0, donde:2.15, puntos:6.65, ante:15.3, frotar:21.5, crema:26.1, atom:30.8, gotica:38.2, cierre:41.7};
const en = (t:number, a:number, b:number) => t>=a && t<b;

// ---------- Pose del maniquí (la usan el 3D y las etiquetas 2D) ----------
type Pose = {rotY:number; rS:number; rE:number; rEy:number; lS:number; lE:number};
const pose = (t:number): Pose => {
  // entra girando, luego queda casi de frente (un poquito de lado pa' que se vea la oreja)
  const rotY = lerp(t,[T.donde,T.donde+1.6],[Math.PI*1.15,0.32],eo) + 0.06*Math.sin(t*0.7);
  let rS = 0.32, rE = 0.12;
  // "Cada vez que saludas": levanta el brazo derecho y saluda
  const sube = lerp(t,[18.7,19.3],[0,1],eio) * lerp(t,[20.9,21.4],[1,0],eio);
  rS = rS + sube*1.95; rE = rE + sube*(0.55 + 0.45*Math.sin((t-18.7)*11));
  return {rotY, rS, rE, rEy:0, lS:-0.32, lE:-0.12};
};
// Construye el mismo esqueleto en memoria para saber dónde cae cada punto en pantalla
const SH = 0.62, UP = 0.74, FO = 0.68;
const rig = (p:Pose) => {
  const root = new THREE.Object3D(); root.rotation.y = p.rotY;
  const mk = (lado:1|-1, s:number, e:number) => {
    const sh = new THREE.Object3D(); sh.position.set(lado*SH, 2.3, 0); sh.rotation.z = s; root.add(sh);
    const el = new THREE.Object3D(); el.position.set(0,-UP,0); el.rotation.z = e; sh.add(el);
    const pts = {codo:new THREE.Object3D(), muneca:new THREE.Object3D(), ante:new THREE.Object3D()};
    pts.codo.position.set(0,-0.02,0.14); pts.muneca.position.set(0,-FO+0.06,0.12); pts.ante.position.set(0,-FO*0.45,0.15);
    Object.values(pts).forEach(o=>el.add(o));
    return pts;
  };
  const R = mk(1,p.rS,p.rE), L = mk(-1,p.lS,p.lE);
  const fijo = (x:number,y:number,z:number) => { const o = new THREE.Object3D(); o.position.set(x,y,z); root.add(o); return o; };
  const pts = {
    munecaD:R.muneca, munecaI:L.muneca, codoD:R.codo, codoI:L.codo, anteD:R.ante, anteI:L.ante,
    cuelloD:fijo(0.13,2.55,0.1), cuelloI:fijo(-0.13,2.55,0.1), orejaD:fijo(0.3,2.9,-0.06), orejaI:fijo(-0.3,2.9,-0.06),
  };
  root.updateMatrixWorld(true);
  return pts;
};
type PKey = keyof ReturnType<typeof rig>;

// ---------- Cámara ----------
type Cam = {p:[number,number,number]; o:[number,number,number]};
const camKeys: [number, Cam][] = [
  [T.donde,      {p:[0,1.9,10.5], o:[0,1.75,0]}],
  [T.puntos,     {p:[0,1.95,9.6], o:[0,1.75,0]}],
  [T.puntos+5.5, {p:[0.2,2.1,8.6], o:[0.05,1.85,0]}],
  [T.ante+0.2,   {p:[0.3,2.0,9.0], o:[0.1,1.8,0]}],
  [T.ante+1.8,   {p:[2.3,1.8,6.9], o:[0.7,1.6,0]}],
  [18.6,         {p:[1.4,2.1,6.6], o:[0.55,2.05,0]}],
  [T.frotar,     {p:[0,1.9,8.0], o:[0,1.8,0]}],
  [T.atom-0.2,   {p:[0,1.9,8.0], o:[0,1.8,0]}],
  [T.atom,       {p:[0,1.9,10.5], o:[0.9,1.65,0]}],
  [35.5,         {p:[0,1.9,9.8], o:[0.95,1.65,0]}],
];
const cam = (t:number): Cam => {
  let i = 0; while (i < camKeys.length-1 && t >= camKeys[i+1][0]) i++;
  if (i === camKeys.length-1) return camKeys[i][1];
  const [ta,a] = camKeys[i], [tb,b] = camKeys[i+1];
  const k = eio(Math.min(1, Math.max(0,(t-ta)/Math.min(1.4, tb-ta))));
  const mix = (u:number[],v:number[]) => u.map((x,j)=>x+(v[j]-x)*k) as [number,number,number];
  return {p:mix(a.p,b.p), o:mix(a.o,b.o)};
};
const FOV = 34;
const proyectar = (t:number, k:PKey) => {
  const c = cam(t), camara = new THREE.PerspectiveCamera(FOV, W/H, 0.1, 100);
  camara.position.set(...c.p); camara.lookAt(...c.o); camara.updateMatrixWorld(true);
  const v = new THREE.Vector3(); rig(pose(t))[k].getWorldPosition(v); v.project(camara);
  return {x:(v.x+1)/2*W, y:(1-v.y)/2*H};
};
const CamRig: React.FC<{t:number}> = ({t}) => {
  const {camera} = useThree(); const c = cam(t);
  camera.position.set(...c.p); camera.lookAt(...c.o); (camera as THREE.PerspectiveCamera).fov = FOV; camera.updateProjectionMatrix();
  return null;
};

// ---------- Piezas 3D ----------
const oro = <meshStandardMaterial color="#D9A35E" metalness={0.75} roughness={0.28}/>;
const Cap: React.FC<{r:number; l:number; pos?:[number,number,number]; rot?:[number,number,number]; sc?:[number,number,number]}> = ({r,l,pos=[0,0,0],rot=[0,0,0],sc=[1,1,1]}) =>
  <mesh position={pos} rotation={rot} scale={sc}><capsuleGeometry args={[r,l,8,24]}/>{oro}</mesh>;
const Brazo: React.FC<{lado:1|-1; s:number; e:number}> = ({lado,s,e}) => (
  <group position={[lado*SH,2.3,0]} rotation={[0,0,s]}>
    <mesh><sphereGeometry args={[0.16,24,24]}/>{oro}</mesh>
    <Cap r={0.13} l={UP-0.1} pos={[0,-UP/2,0]}/>
    <group position={[0,-UP,0]} rotation={[0,0,e]}>
      <mesh><sphereGeometry args={[0.125,24,24]}/>{oro}</mesh>
      <Cap r={0.11} l={FO-0.1} pos={[0,-FO/2,0]}/>
      <mesh position={[0,-FO-0.1,0.02]} scale={[0.75,1.25,0.45]}><sphereGeometry args={[0.13,24,24]}/>{oro}</mesh>
    </group>
  </group>
);
const Brillo3D: React.FC<{p:[number,number,number]; on:number; t:number}> = ({p,on,t}) => on<=0.01 ? null : (
  <group position={p}>
    <mesh scale={on}><sphereGeometry args={[0.055,16,16]}/><meshBasicMaterial color="#FFF3D1"/></mesh>
    <mesh scale={on*(1+0.15*Math.sin(t*6))}><sphereGeometry args={[0.17,16,16]}/><meshBasicMaterial color="#FFC76B" transparent opacity={0.55} depthWrite={false} blending={THREE.AdditiveBlending}/></mesh>
    <pointLight color="#FFB648" intensity={2.2*on} distance={1.3}/>
  </group>
);
const Maniqui: React.FC<{t:number; prendidos:Partial<Record<PKey,number>>}> = ({t,prendidos}) => {
  const p = pose(t), pts = rig(p);
  const local = (k:PKey) => { const v = new THREE.Vector3(); pts[k].getWorldPosition(v); v.applyAxisAngle(new THREE.Vector3(0,1,0), -p.rotY); return [v.x,v.y,v.z] as [number,number,number]; };
  return <group rotation={[0,p.rotY,0]}>
    <mesh position={[0,2.98,0]} scale={[0.9,1.08,0.95]}><sphereGeometry args={[0.32,40,40]}/>{oro}</mesh>
    <Cap r={0.12} l={0.28} pos={[0,2.58,0]}/>
    <mesh position={[0,1.85,0]} scale={[1,1,0.6]}><capsuleGeometry args={[0.5,0.85,8,32]}/>{oro}</mesh>
    <mesh position={[0,1.1,0]} scale={[1,0.65,0.65]}><sphereGeometry args={[0.5,32,32]}/>{oro}</mesh>
    <Cap r={0.18} l={1.0} pos={[0.24,0.35,0]}/><Cap r={0.18} l={1.0} pos={[-0.24,0.35,0]}/>
    <Brazo lado={1} s={p.rS} e={p.rE}/><Brazo lado={-1} s={p.lS} e={p.lE}/>
    {(Object.keys(prendidos) as PKey[]).map(k => <Brillo3D key={k} p={local(k)} on={prendidos[k]!} t={t}/>)}
  </group>;
};
// Dos antebrazos que se frotan (escena 3)
const Antebrazos: React.FC<{t:number}> = ({t}) => {
  const lt = t - T.frotar;
  const frota = lerp(lt,[0.7,0.9],[0,1]) * lerp(lt,[2.2,2.4],[1,0]);
  const dx = 0.32*Math.sin(lt*26)*frota;
  const sep = lerp(lt,[2.3,2.8],[0,0.55],eio);
  return <group position={[0,1.75,0]} scale={0.72}>
    <group position={[dx, 0.12+sep, 0]} rotation={[0,0,0.18]}><Cap r={0.22} l={2.4} rot={[0,0,Math.PI/2]}/></group>
    <group position={[-dx, -0.12-sep, 0.05]} rotation={[0,0,-0.18]}><Cap r={0.22} l={2.4} rot={[0,0,Math.PI/2]}/></group>
  </group>;
};
// Tarro de crema (escena 4)
const Tarro: React.FC<{t:number}> = ({t}) => {
  const lt = t - T.crema, abre = lerp(lt,[0.75,1.3],[0,1],eo);
  return <group position={[lerp(lt,[2.3,2.9],[0,0.9],eio),lerp(lt,[2.3,2.9],[1.75,2.35],eio),0]} rotation={[0.35,lt*0.6,0]} scale={0.72*lerp(lt,[0,0.5],[0.6,1],eo)*lerp(lt,[2.3,2.9],[1,0.42],eio)}>
    <mesh><cylinderGeometry args={[0.95,0.95,0.85,64]}/><meshStandardMaterial color="#FAF0DE" roughness={0.35} metalness={0.05}/></mesh>
    <mesh position={[0,0.43,0]}><cylinderGeometry args={[0.85,0.85,0.04,64]}/><meshStandardMaterial color="#FFFFFF" roughness={0.6}/></mesh>
    <group position={[0.9*abre,0.55+0.6*abre,0]} rotation={[0,0,-0.7*abre]}>
      <mesh><cylinderGeometry args={[1.0,1.0,0.26,64]}/><meshStandardMaterial color="#D9A35E" metalness={0.6} roughness={0.45}/></mesh>
    </group>
  </group>;
};
const Escena3D: React.FC<{t:number}> = ({t}) => {
  const verManiqui = en(t,T.donde,T.frotar+0.05) || en(t,T.atom,T.gotica+0.05);
  const pr: Partial<Record<PKey,number>> = {};
  if (en(t,T.puntos,T.ante+1.2)) {
    const a = (k:PKey, s:number) => { pr[k] = sp(t,s,10) * lerp(t,[T.ante+0.6,T.ante+1.2],[1,0]); };
    a('munecaD',8.72); a('munecaI',8.85); a('cuelloD',9.46); a('cuelloI',9.55); a('orejaD',10.58); a('orejaI',10.66); a('codoD',11.94); a('codoI',12.05);
  }
  if (en(t,T.ante+1.4,T.frotar)) pr.anteD = sp(t,17.78,10);
  if (en(t,T.atom,T.gotica+0.1)) {
    const orden: PKey[] = ['munecaD','munecaI','cuelloD','cuelloI','anteD','anteI'];
    orden.forEach((k,i) => { pr[k] = sp(t, 35.6+i*0.36, 10); });
  }
  return <>
    <CamRig t={t}/>
    <ambientLight intensity={0.35}/>
    <directionalLight position={[3,5,6]} intensity={2.1} color="#FFE7C2"/>
    <directionalLight position={[-4,2,3]} intensity={0.7} color="#F3D6A0"/>
    <pointLight position={[0,2.5,-3]} intensity={en(t,T.crema-0.1,T.atom)? 0 : 18} color="#C0394F" distance={9}/>
    {verManiqui && <Maniqui t={t} prendidos={pr}/>}
    {en(t,T.frotar-0.05,T.crema+0.05) && <Antebrazos t={t}/>}
    {en(t,T.crema-0.05,T.atom+0.05) && <Tarro t={t}/>}
  </>;
};

// ---------- Capas 2D ----------
const Fondo: React.FC<{t:number}> = ({t}) => {
  const claro = en(t,T.crema+2.3,T.atom);
  return <AbsoluteFill style={{background: claro
    ? `radial-gradient(circle at 50% 35%, #FFF8EC 0%, ${C.crema} 45%, #EAD9BF 100%)`
    : `radial-gradient(circle at 50% 46%, #3A1A14 0%, #1E0D0B 45%, ${C.negro} 100%)`}}>
    {!claro && <div style={{position:'absolute', left:0, right:0, bottom:0, height:520, background:'linear-gradient(0deg, rgba(122,30,44,.35), rgba(122,30,44,0))'}}/>}
  </AbsoluteFill>;
};
const Polvo: React.FC<{t:number; n?:number; color?:string}> = ({t,n=34,color=C.oro}) => <AbsoluteFill>
  {Array.from({length:n}).map((_,i) => { const x = rnd(i,1)*W, v = 25+rnd(i,2)*60, y = H-((t*v + rnd(i,3)*H) % (H+100)), s = 3+rnd(i,4)*7;
    return <div key={i} style={{position:'absolute', left:x, top:y, width:s, height:s, borderRadius:'50%', background:color, opacity:0.25+0.45*Math.abs(Math.sin(t*1.7+i)), boxShadow:`0 0 ${s*2.5}px ${color}`}}/>; })}
</AbsoluteFill>;
// Subtítulos: palabra activa en píldora dorada (distinto al rojo del 540)
const ARREGLOS: Record<string,string> = {'galería':'Galería', 'popular':'Popular', 'pa':"pa'"};
type Wd = {t:string; s:number; e:number};
const grupos: Wd[][] = (() => { const out: Wd[][] = []; let g: Wd[] = [];
  (WORDS as Wd[]).forEach(w => { g.push({...w, t: ARREGLOS[w.t] ?? w.t}); if ((/[.?!,:]$/.test(w.t) && g.length>=2) || g.length>=5) { out.push(g); g=[]; } });
  if (g.length) out.push(g); return out; })();
const Subtitulos: React.FC<{t:number}> = ({t}) => {
  const i = grupos.findIndex((g,k) => t >= g[0].s-0.08 && (k===grupos.length-1 || t < grupos[k+1][0].s-0.08));
  if (i < 0 || t > 47.6) return null;
  const g = grupos[i], claro = en(t,T.crema+2.3,T.atom);
  return <div style={{position:'absolute', top:190, left:60, right:60, textAlign:'center', fontFamily:'Poppins', fontWeight:800, fontSize:74, lineHeight:1.3, color: claro? C.negro : C.crema, textShadow: claro? 'none' : '0 4px 24px rgba(0,0,0,.7)'}}>
    {g.map((w,k) => { const on = t >= w.s-0.05, act = on && (k===g.length-1 || t < g[k+1].s);
      return <span key={k} style={{display:'inline-block', margin:'0 7px', opacity:on?1:0.22, transform:`translateY(${on?0:12}px) scale(${act?1.06:1})`, padding:'0 14px', borderRadius:40,
        background: act? `linear-gradient(180deg, ${C.champ}, ${C.oro})` : 'transparent', color: act? C.negro : undefined}}>{w.t}</span>; })}
  </div>;
};
const Numero: React.FC<{t:number}> = ({t}) => {
  const ns: [number,number,string][] = [[6.7,15.3,'1'],[15.36,21.5,'2'],[21.54,26.1,'3'],[26.18,30.8,'4']];
  const n = ns.find(([a,b]) => en(t,a,b)); if (!n) return null;
  const p = sp(t,n[0],9), sale = lerp(t,[n[1]-0.25,n[1]],[1,0]);
  const claro = en(t,T.crema+2.3,T.atom);
  return <div style={{position:'absolute', left:70, top:420, width:150, height:150, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center',
    background: claro? C.negro : `linear-gradient(160deg, ${C.champ}, ${C.oro} 55%, ${C.oroOsc})`, boxShadow:'0 12px 40px rgba(0,0,0,.35)', transform:`scale(${p*sale}) rotate(${(1-p)*-90}deg)`,
    fontFamily:'Playfair', fontWeight:900, fontSize:110, color: claro? C.oro : C.negro, lineHeight:1}}>{n[2]}</div>;
};
const Etiqueta: React.FC<{t:number; k:PKey; texto:string; aparece:number; hasta:number; dx?:number; dy?:number}> = ({t,k,texto,aparece,hasta,dx=0,dy=-90}) => {
  if (!en(t,aparece,hasta+0.3)) return null;
  const q = proyectar(t,k), p = sp(t,aparece,11) * lerp(t,[hasta,hasta+0.3],[1,0]);
  const lx = Math.min(W-60-texto.length*16, Math.max(60+texto.length*16, q.x+dx));
  return <>
    <svg width={W} height={H} style={{position:'absolute', inset:0}}><line x1={q.x} y1={q.y} x2={lx} y2={q.y+dy*0.7} stroke={C.champ} strokeWidth={4} opacity={p} strokeDasharray="8 8"/></svg>
    <div style={{position:'absolute', left:lx, top:q.y+dy, transform:`translate(-50%,-50%) scale(${p})`, background:C.crema, color:C.vino, fontFamily:'Poppins', fontWeight:800, fontSize:54, padding:'12px 32px', borderRadius:40, whiteSpace:'nowrap', boxShadow:'0 10px 30px rgba(0,0,0,.4)'}}>{texto}</div>
  </>;
};
const Calor: React.FC<{t:number}> = ({t}) => {
  if (!en(t,12.5,15.4)) return null;
  const ks: PKey[] = ['munecaD','munecaI','cuelloD','cuelloI','codoD','codoI'];
  const op = lerp(t,[12.5,12.9],[0,1]) * lerp(t,[15.0,15.4],[1,0]);
  return <svg width={W} height={H} style={{position:'absolute', inset:0, opacity:op}}>
    {ks.map((k,i) => { const q = proyectar(t,k); return [0,1,2].map(j => { const f = ((t*0.9 + j/3 + i*0.13) % 1);
      const y0 = q.y - f*260, x0 = q.x + (j-1)*16; const d = `M ${x0} ${y0} q 14 -22 0 -44 q -14 -22 0 -44`;
      return <path key={`${i}-${j}`} d={d} stroke={C.champ} strokeWidth={5} fill="none" strokeLinecap="round" opacity={(1-f)*0.8}/>; }); })}
  </svg>;
};
const Estela: React.FC<{t:number}> = ({t}) => {
  if (!en(t,19.1,21.5)) return null;
  return <AbsoluteFill>{Array.from({length:26}).map((_,i) => { const tt = t - i*0.035; if (tt < 19.1) return null;
    const q = proyectar(tt,'munecaD'); const s = 26-i*0.8;
    return <div key={i} style={{position:'absolute', left:q.x-s/2, top:q.y-s/2, width:s, height:s, borderRadius:'50%', background:C.champ, opacity:(1-i/26)*0.7*lerp(t,[21.1,21.5],[1,0]), boxShadow:`0 0 ${s}px ${C.oro}`}}/>; })}</AbsoluteFill>;
};
const Nube: React.FC<{x:number; y:number; t:number; en0:number; dir?:number; n?:number; escala?:number}> = ({x,y,t,en0,dir=-1,n=22,escala=1}) => {
  const lt = t-en0; if (lt < 0 || lt > 1.6) return null;
  return <AbsoluteFill>{Array.from({length:n}).map((_,i) => { const a = (rnd(i,5)-0.5)*1.1 + (dir<0? Math.PI : 0), v = (120+rnd(i,6)*260)*escala;
    const d = v*(1-Math.exp(-lt*3)); const s = (14+rnd(i,7)*30)*escala*(1+lt);
    return <div key={i} style={{position:'absolute', left:x+Math.cos(a)*d-s/2, top:y+Math.sin(a)*d*0.6-s/2-lt*40, width:s, height:s, borderRadius:'50%', background:'#FFF4DC', opacity:Math.max(0,0.55-lt*0.38), filter:'blur(3px)'}}/>; })}</AbsoluteFill>;
};
const Sal: React.FC<{expr:string; x:number; y:number; w:number; rot?:number; op?:number}> = ({expr,x,y,w,rot=0,op=1}) =>
  <div style={{position:'absolute', left:x, top:y, width:w, transform:`rotate(${rot}deg)`, opacity:op}} dangerouslySetInnerHTML={{__html: salmita(expr)}}/>;
const Reloj: React.FC<{x:number; y:number; r:number; giro:number; color?:string}> = ({x,y,r,giro,color=C.crema}) => (
  <svg width={r*2+20} height={r*2+20} style={{position:'absolute', left:x-r-10, top:y-r-10}}>
    <circle cx={r+10} cy={r+10} r={r} fill="rgba(11,8,6,.55)" stroke={color} strokeWidth={8}/>
    <line x1={r+10} y1={r+10} x2={r+10+Math.sin(giro)*r*0.75} y2={r+10-Math.cos(giro)*r*0.75} stroke={C.oro} strokeWidth={9} strokeLinecap="round"/>
    <line x1={r+10} y1={r+10} x2={r+10+Math.sin(giro/12)*r*0.5} y2={r+10-Math.cos(giro/12)*r*0.5} stroke={color} strokeWidth={11} strokeLinecap="round"/>
    <circle cx={r+10} cy={r+10} r={10} fill={C.oro}/>
  </svg>);

// Escena 0: gancho (Salmita atomiza y el olor se va volando)
const Gancho: React.FC<{t:number}> = ({t}) => {
  if (t > T.donde+0.3) return null;
  const op = lerp(t,[T.donde-0.15,T.donde+0.3],[1,0]);
  const entra = sp(t,0,10);
  const giro = lerp(t,[0.5,2.1],[0,Math.PI*2*5],Easing.in(Easing.quad));
  return <AbsoluteFill style={{opacity:op, background:`radial-gradient(circle at 50% 55%, #8E2A38 0%, ${C.vino} 35%, ${C.vino2} 100%)`}}>
    <Polvo t={t} n={24} color={C.champ}/>
    <Sal expr={t<1.0?'feliz':'sorprendida'} x={lerp(entra,[0,1],[1200,520])} y={880} w={560} rot={-14}/>
    <Nube x={600} y={1120} t={t} en0={0.15} n={30} escala={1.3}/>
    <div style={{position:'absolute', left:110, top:1000, opacity:lerp(t,[0.5,0.8],[0,1])}}><Reloj x={190} y={190} r={170} giro={giro}/></div>
    <div style={{position:'absolute', left:20, top:1430, width:600, whiteSpace:'nowrap', textAlign:'center', fontFamily:'Poppins', fontWeight:800, fontSize:68, color:C.crema, opacity:lerp(t,[1.2,1.5],[0,1])}}>
      {Math.max(1, Math.min(2, Math.floor(lerp(t,[0.6,1.9],[0,2.99]))))} {t<1.3?'hora':'horas'} y ya…</div>
  </AbsoluteFill>;
};
// Escena 1: ¿dónde? ¿cuánto?
const DondeCuanto: React.FC<{t:number}> = ({t}) => {
  if (!en(t,4.2,6.8)) return null;
  const s = (txt:string, a:number, x:number, rot:number) => { const p = sp(t,a,9)*lerp(t,[6.4,6.8],[1,0]);
    return <div style={{position:'absolute', left:x, top:1520, transform:`translate(-50%,0) scale(${p}) rotate(${rot}deg)`, fontFamily:'Playfair', fontWeight:900, fontSize:96, color:C.negro, background:`linear-gradient(160deg, ${C.champ}, ${C.oro})`, padding:'6px 40px', borderRadius:20, boxShadow:'0 14px 40px rgba(0,0,0,.45)'}}>{txt}</div>; };
  return <>{s('¿DÓNDE?',4.5,300,-5)}{s('¿CUÁNTO?',5.26,780,4)}</>;
};
// Escena 3: no frotar
const NoFrotar: React.FC<{t:number}> = ({t}) => {
  if (!en(t,T.frotar,T.crema)) return null;
  const lt = t-T.frotar, frota = lerp(lt,[0.7,0.9],[0,1])*lerp(lt,[2.2,2.4],[1,0]);
  const x = sp(t,22.7,8)*lerp(t,[23.8,24.1],[1,0]);
  const gotas = en(t,24.0,26.1);
  return <AbsoluteFill>
    {frota>0 && Array.from({length:18}).map((_,i) => { const f = ((lt*3+rnd(i,1)) % 1); const a = rnd(i,2)*Math.PI*2;
      return <div key={i} style={{position:'absolute', left:560+Math.cos(a)*f*300, top:1060+Math.sin(a)*f*200, width:10, height:10, borderRadius:5, background:i%2? C.rojo:'#FF9A3C', opacity:(1-f)*frota, boxShadow:`0 0 14px ${C.rojo}`}}/>; })}
    {x>0.01 && <svg width="420" height="420" viewBox="0 0 100 100" style={{position:'absolute', left:390, top:1220, opacity:0.85, transform:`scale(${x*0.75})`}}>
      <circle cx="50" cy="50" r="44" fill="rgba(229,57,69,.18)" stroke={C.rojo} strokeWidth="6"/><path d="M30 30 L70 70 M70 30 L30 70" stroke={C.rojo} strokeWidth="10" strokeLinecap="round"/></svg>}
    <Nube x={980} y={760} t={t} en0={23.95} dir={-1} n={26} escala={1.1}/>
    {gotas && Array.from({length:9}).map((_,i) => { const sec = lerp(t,[24.7+rnd(i,3)*0.4,25.9+rnd(i,4)*0.3],[1,0]);
      return <div key={i} style={{position:'absolute', left:300+rnd(i,5)*480, top:880+rnd(i,6)*150, width:26*sec+2, height:30*sec+2, borderRadius:'50% 50% 50% 50% / 60% 60% 40% 40%', background:'rgba(255,244,220,.85)', opacity:lerp(t,[24.1+i*0.05,24.3+i*0.05],[0,1])*sec, boxShadow:'0 0 12px #fff'}}/>; })}
    {en(t,25.4,26.1) && <div style={{position:'absolute', left:0, right:0, top:1250, textAlign:'center', transform:`scale(${sp(t,25.4,10)})`, fontFamily:'Poppins', fontWeight:800, fontSize:76, color:C.crema}}>
      <span style={{background:C.verde, padding:'10px 34px', borderRadius:40}}>✓ solito</span></div>}
  </AbsoluteFill>;
};
// Escena 4: piel seca vs piel con crema
const Pieles: React.FC<{t:number}> = ({t}) => {
  if (!en(t,T.crema+2.3,T.atom+0.1)) return null;
  const p = sp(t,T.crema+2.5,12) * lerp(t,[T.atom-0.4,T.atom-0.05],[1,0]);
  const panel = (lado:0|1) => { const hid = lado===1;
    return <div style={{position:'absolute', left: hid? 560 : 60, top:900, width:460, height:620, borderRadius:40, overflow:'hidden', transform:`translateY(${(1-p)*400}px)`, opacity:p,
      background: hid? 'linear-gradient(180deg, #F6D9B8, #E9BE93)' : 'linear-gradient(180deg, #D8B79A, #C49B7B)', boxShadow:'0 20px 50px rgba(80,40,20,.25)'}}>
      {!hid && <svg width="460" height="620" style={{position:'absolute'}}>{Array.from({length:9}).map((_,i)=> <path key={i} d={`M ${rnd(i,1)*460} ${rnd(i,2)*620} l ${30+rnd(i,3)*40} ${20} l ${-10} ${30+rnd(i,4)*30}`} stroke="#A77D5C" strokeWidth={4} fill="none"/>)}</svg>}
      {hid && <div style={{position:'absolute', inset:0, background:'linear-gradient(120deg, rgba(255,255,255,0) 30%, rgba(255,255,255,.45) 45%, rgba(255,255,255,0) 60%)', transform:`translateX(${lerp(t,[29.6,30.6],[-460,460])}px)`}}/>}
      {Array.from({length:6}).map((_,i) => { const a = 28.9+i*0.12; const lt = t-a; if (lt<0) return null;
        const cae = hid? 0 : Math.max(0,lt-0.3)*520; const vive = hid? 1 : lerp(lt,[0.6,1.4],[1,0]);
        return <div key={i} style={{position:'absolute', left:60+(i%3)*130, top:140+Math.floor(i/3)*170 + cae, width:54, height:64, borderRadius:'50% 50% 50% 50% / 60% 60% 40% 40%', background: hid? `radial-gradient(circle at 35% 30%, #fff, ${C.oro})` : 'rgba(255,240,215,.8)', opacity:vive*Math.min(1,lt*4), boxShadow: hid? `0 0 ${20+8*Math.sin(t*5+i)}px ${C.oro}` : 'none'}}/>; })}
      <div style={{position:'absolute', bottom:34, width:'100%', textAlign:'center', fontFamily:'Poppins', fontWeight:800, fontSize:58, color: hid? C.vino : '#5E4330'}}>{hid? 'Con crema ✓' : 'Piel seca ✗'}</div>
    </div>; };
  return <AbsoluteFill>{panel(0)}{panel(1)}</AbsoluteFill>;
};
// Escena 5: lo más importante, el contador de atomizaciones
const Contador: React.FC<{t:number}> = ({t}) => {
  if (!en(t,T.atom,T.gotica+0.2)) return null;
  const out = lerp(t,[T.gotica-0.2,T.gotica+0.2],[1,0]);
  const cinta = lerp(t,[31.3,31.7],[0,1],eo);
  const uno = en(t,34.1,35.55), n = Math.min(6, Math.floor(lerp(t,[35.6,35.6+6*0.36],[0,6])+(t>=35.6?1:0)));
  const prensa = (k:number) => { const tt = t-(35.6+k*0.36); return tt>0 && tt<0.18 ? 1 : 0; };
  const presionando = [0,1,2,3,4,5].some(prensa) || en(t,34.2,34.4);
  return <AbsoluteFill style={{opacity:out}}>
    <div style={{position:'absolute', top:430, width:'100%', display:'flex', justifyContent:'center', opacity:lerp(t,[33.9,34.2],[1,0.0])}}>
      <div style={{position:'relative', transform:'rotate(-3deg)'}}>
        <div style={{position:'absolute', left:-34, right:-34, top:'12%', bottom:'6%', background:C.rojo, transformOrigin:'left', transform:`scaleX(${cinta}) skewX(-12deg)`, borderRadius:8}}/>
        <div style={{position:'relative', fontFamily:'Playfair', fontWeight:900, fontSize:74, color:'#fff', opacity:cinta, padding:'0 10px', whiteSpace:'nowrap'}}>LO MÁS IMPORTANTE</div>
      </div></div>
    {/* Salmita es la que atomiza */}
    <Sal expr={t<35.6? 'pensativa' : (t<38? 'celebrando':'feliz')} x={700} y={lerp(sp(t,32.2,11),[0,1],[1950,1270])+(presionando?18:0)} w={330} rot={-8}/>
    {uno && <div style={{position:'absolute', left:520, width:520, top:560, textAlign:'center', transform:`scale(${sp(t,34.2,9)})`}}>
      <span style={{fontFamily:'Playfair', fontWeight:900, fontSize:220, color:C.crema, position:'relative'}}>×1
        <svg width="300" height="240" viewBox="0 0 100 80" style={{position:'absolute', left:-30, top:20}}><path d="M10 10 L90 70 M90 10 L10 70" stroke={C.rojo} strokeWidth="9" strokeLinecap="round" opacity={lerp(t,[34.84,35.0],[0,1])}/></svg></span>
      <div style={{fontFamily:'Poppins', fontWeight:800, fontSize:56, color:C.rojo, opacity:lerp(t,[34.84,35.0],[0,1])}}>no te dura</div></div>}
    {t>=35.6 && <div style={{position:'absolute', left:520, width:520, top:520, display:'flex', flexDirection:'column', alignItems:'center'}}>
      <div style={{fontFamily:'Playfair', fontWeight:900, fontSize:250, lineHeight:1, background:`linear-gradient(170deg, ${C.champ}, ${C.oro} 50%, ${C.oroOsc})`, WebkitBackgroundClip:'text', color:'transparent', transform:`scale(${1+0.12*[0,1,2,3,4,5].reduce((s,k)=>s+prensa(k),0)})`}}>×{n}</div>
      <div style={{display:'flex', gap:16, marginTop:10}}>{[0,1,2,3,4,5].map(k => <div key={k} style={{width:40, height:40, borderRadius:20, background: k<n? C.oro : 'rgba(250,240,222,.18)', boxShadow: k<n? `0 0 18px ${C.oro}`:'none'}}/>)}</div>
      <div style={{fontFamily:'Poppins', fontWeight:800, fontSize:52, color:C.crema, marginTop:22, opacity:lerp(t,[37.0,37.3],[0,1])}}>bien repartidas</div>
    </div>}
    {[0,1,2,3,4,5].map(k => <Nube key={k} x={760} y={1330+(presionando?18:0)} t={t} en0={35.6+k*0.36} n={12} escala={0.7}/>)}
    <Nube x={760} y={1330} t={t} en0={34.2} n={10} escala={0.6}/>
  </AbsoluteFill>;
};
// Escena 6: la gotica
const Gotica: React.FC<{t:number}> = ({t}) => {
  if (!en(t,T.gotica-0.2,T.cierre+0.3)) return null;
  const op = Math.min(lerp(t,[T.gotica-0.2,T.gotica+0.2],[0,1]), lerp(t,[T.cierre-0.1,T.cierre+0.3],[1,0]));
  const g = sp(t,39.36,8);
  return <AbsoluteFill style={{opacity:op, background:`radial-gradient(circle at 50% 50%, #8E2A38 0%, ${C.vino} 40%, ${C.vino2} 100%)`}}>
    <Polvo t={t} n={20} color={C.champ}/>
    <Sal expr={t<40.3? 'guiño' : 'celebrando'} x={300} y={820} w={480} rot={Math.sin(t*9)*3*lerp(t,[40.3,40.5],[0,1])}/>
    <div style={{position:'absolute', left:770, top:1060, transform:`scale(${g})`}}>
      <div style={{width:34, height:42, borderRadius:'50% 50% 50% 50% / 60% 60% 40% 40%', background:`radial-gradient(circle at 35% 30%, #fff, ${C.oro})`, boxShadow:`0 0 20px ${C.oro}`}}/>
      <div style={{fontFamily:'Poppins', fontWeight:600, fontSize:34, color:C.champ, marginLeft:-40, marginTop:8}}>una gotica</div></div>
    <div style={{position:'absolute', left:0, right:0, top:1500, display:'flex', justifyContent:'center', transform:`scale(${sp(t,38.3,10)})`}}>
      <div style={{display:'flex', alignItems:'center', gap:20, background:C.crema, borderRadius:50, padding:'16px 40px', fontFamily:'Poppins', fontWeight:800, fontSize:52, color:C.vino}}>
        <svg width="56" height="56" viewBox="0 0 24 24"><path d="M2 21 L23 12 L2 3 L2 10 L17 12 L2 14 Z" fill={C.vino}/></svg>mándaselo</div></div>
  </AbsoluteFill>;
};
// Escena 7: cierre
const Cierre: React.FC<{t:number}> = ({t}) => {
  if (t < T.cierre-0.1) return null;
  const lt = t-T.cierre, p = sp(t,T.cierre+0.1,12);
  const linea = (txt:string, d:number, st:React.CSSProperties) => <div style={{opacity:lerp(lt,[d,d+0.4],[0,1]), transform:`translateY(${lerp(lt,[d,d+0.4],[30,0],eo)}px)`, ...st}}>{txt}</div>;
  return <AbsoluteFill style={{opacity:lerp(lt,[-0.1,0.3],[0,1]), background:`radial-gradient(circle at 50% 38%, #2b1a10 0%, ${C.negro} 72%)`}}>
    <Polvo t={t} n={40}/>
    <AbsoluteFill style={{alignItems:'center', top:520}}>
      <Img src={staticFile('logo.png')} style={{width:330, transform:`scale(${p})`, mixBlendMode:'screen'}}/>
      {linea('Salma Perfum', 0.3, {fontFamily:'Playfair', fontWeight:900, fontSize:118, color:C.oro, marginTop:-10})}
      {linea('Galería Popular · Valledupar', 1.3, {fontFamily:'Poppins', fontWeight:600, fontSize:56, color:C.crema, marginTop:18})}
      {linea('Locales G135 y G136', 1.6, {fontFamily:'Poppins', fontWeight:400, fontSize:50, color:C.champ, marginTop:6})}
      {linea('WhatsApp 315 835 5822', 2.9, {fontFamily:'Poppins', fontWeight:800, fontSize:62, color:'#fff', marginTop:40, background:C.verde, padding:'14px 44px', borderRadius:50})}
    </AbsoluteFill>
    <div style={{position:'absolute', left:0, right:0, top:1420, display:'flex', justifyContent:'center', alignItems:'center', gap:26, opacity:lerp(lt,[4.6,5.0],[0,1])}}>
      <div style={{position:'relative', width:120, height:120}}><Reloj x={60} y={60} r={50} giro={lerp(t,[46.4,48.2],[0,Math.PI*2*3],eo)} color={C.champ}/></div>
      <span style={{fontFamily:'Playfair', fontStyle:'italic', fontWeight:700, fontSize:72, color:C.champ}}>…y te dura todo el día</span>
    </div>
    <Sal expr="guiño" x={lerp(sp(t,T.cierre+3.4,11),[0,1],[1150,860])} y={1560} w={170} rot={-10}/>
  </AbsoluteFill>;
};

export const Donde: React.FC = () => {
  const f = useCurrentFrame(), t = f/FPS;
  const ver3D = en(t,T.donde-0.3,T.gotica+0.25);
  return <AbsoluteFill style={{background:C.negro}}>
    <style>{fontCss}</style>
    <Fondo t={t}/>
    {ver3D && !en(t,T.crema+2.3,T.atom) && <Polvo t={t} n={22}/>}
    {ver3D && <AbsoluteFill style={{opacity: Math.min(lerp(t,[T.donde-0.3,T.donde+0.3],[0,1]), lerp(t,[T.gotica-0.2,T.gotica+0.25],[1,0]))}}>
      <ThreeCanvas width={W} height={H} camera={{fov:FOV, position:[0,1.9,10], near:0.1, far:100}}><Escena3D t={t}/></ThreeCanvas>
    </AbsoluteFill>}
    <DondeCuanto t={t}/>
    <Calor t={t}/>
    <Etiqueta t={t} k="munecaI" texto="Muñecas" aparece={8.72} hasta={15.2} dx={-90} dy={110}/>
    <Etiqueta t={t} k="cuelloI" texto="Cuello" aparece={9.46} hasta={15.2} dx={-230} dy={-30}/>
    <Etiqueta t={t} k="orejaD" texto="Detrás de la oreja" aparece={10.58} hasta={15.2} dx={170} dy={-150}/>
    <Etiqueta t={t} k="codoD" texto="Dentro del codo" aparece={11.94} hasta={15.2} dx={140} dy={-40}/>
    <Etiqueta t={t} k="anteD" texto="Antebrazos" aparece={17.78} hasta={18.7} dx={-60} dy={-160}/>
    <Estela t={t}/>
    <NoFrotar t={t}/>
    <Pieles t={t}/>
    <Contador t={t}/>
    <Gancho t={t}/>
    <Gotica t={t}/>
    <Cierre t={t}/>
    <Numero t={t}/>
    <Subtitulos t={t}/>
    <div style={{position:'absolute', bottom:60, width:'100%', textAlign:'center', fontFamily:'Poppins', fontWeight:600, fontSize:30, color:'rgba(250,240,222,.55)'}}>@perfum.salma</div>
    <Audio src={staticFile('voz.mp3')}/>
  </AbsoluteFill>;
};
