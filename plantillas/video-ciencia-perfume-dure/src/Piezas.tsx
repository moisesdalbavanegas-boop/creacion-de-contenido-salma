// Piezas del estilo "ilustrado cálido": brazos y manos que parecen de persona, fondo bokeh y piel vista de cerca (3D).
import React, {useMemo} from 'react';
import * as THREE from 'three';

export const TONOS = {
  clara:  {base:'#F2C9A5', luz:'#FBE1C8', sombra:'#D49F7C', linea:'#B98263'},
  canela: {base:'#C98B5E', luz:'#E0A97E', sombra:'#9E6640', linea:'#7F4F30'},
  morena: {base:'#8E5A3A', luz:'#A9714E', sombra:'#6B3F25', linea:'#55301B'},
};
type Tono = keyof typeof TONOS;

// Antebrazo + mano con la palma hacia la cámara. Coordenadas 0..300 x 0..1100 (la muñeca queda en y≈560).
export const Brazo: React.FC<{tono?:Tono; w?:number; brillo?:number; dedos?:number; id:string}> = ({tono='clara', w=300, brillo=0, dedos=0, id}) => {
  const c = TONOS[tono];
  const g = (n:string) => `${n}-${id}`;
  // dedos: separación (0 = juntos, 1 = abiertos)
  const fing = [
    {x:84,  top:158, w:44, rot:-6*dedos},
    {x:128, top:122, w:46, rot:-2*dedos},
    {x:176, top:132, w:45, rot:2*dedos},
    {x:220, top:180, w:40, rot:7*dedos},
  ];
  return <svg width={w} height={w*1100/300} viewBox="0 0 300 1100" style={{overflow:'visible', WebkitMaskImage:'linear-gradient(180deg,#000 78%,transparent 100%)', maskImage:'linear-gradient(180deg,#000 78%,transparent 100%)'}}>
    <defs>
      <linearGradient id={g('piel')} x1="0" x2="1">
        <stop offset="0" stopColor={c.sombra}/><stop offset=".22" stopColor={c.base}/><stop offset=".55" stopColor={c.luz}/><stop offset=".85" stopColor={c.base}/><stop offset="1" stopColor={c.sombra}/>
      </linearGradient>
      <linearGradient id={g('dedo')} x1="0" x2="1">
        <stop offset="0" stopColor={c.sombra}/><stop offset=".35" stopColor={c.luz}/><stop offset=".7" stopColor={c.base}/><stop offset="1" stopColor={c.sombra}/>
      </linearGradient>
      <radialGradient id={g('palma')} cx=".5" cy=".55" r=".6"><stop offset="0" stopColor={c.luz}/><stop offset="1" stopColor={c.base}/></radialGradient>
      <linearGradient id={g('fade')} x1="0" y1="0" x2="0" y2="1"><stop offset=".78" stopColor="#fff"/><stop offset="1" stopColor="#fff" stopOpacity="0"/></linearGradient>
      <mask id={g('m')}><rect x="-50" y="0" width="400" height="1100" fill={`url(#${g('fade')})`}/></mask>
      <filter id={g('suave')}><feGaussianBlur stdDeviation="1.2"/></filter>
      <filter id={g('glow')} x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="18"/></filter>
      <radialGradient id={g('calor')}><stop offset="0" stopColor="#FFF6D8"/><stop offset=".35" stopColor="#FFC764"/><stop offset="1" stopColor="#FF9A2E" stopOpacity="0"/></radialGradient>
    </defs>
    <g>
      {/* antebrazo */}
      <path d="M 80 540 C 72 700, 54 900, 42 1100 L 264 1100 C 252 900, 234 700, 226 540 Z" fill={`url(#${g('piel')})`}/>
      {/* dedos */}
      {fing.map((f,i) => <g key={i} transform={`rotate(${f.rot} ${f.x+f.w/2} 330)`}>
        <rect x={f.x} y={f.top} width={f.w} height={340-f.top} rx={f.w/2} fill={`url(#${g('dedo')})`}/>
        <path d={`M ${f.x+8} ${f.top+ (330-f.top)*0.38} q ${f.w/2-8} 6 ${f.w-16} 0 M ${f.x+8} ${f.top+(330-f.top)*0.66} q ${f.w/2-8} 6 ${f.w-16} 0`} stroke={c.linea} strokeWidth="2" fill="none" opacity=".45"/>
        <ellipse cx={f.x+f.w/2} cy={f.top+16} rx={f.w*0.28} ry="9" fill={c.luz} opacity=".55"/>
      </g>)}
      {/* palma */}
      <path d="M 82 300 C 74 380, 70 470, 80 575 L 226 575 C 238 470, 252 380, 262 300 C 210 284, 140 284, 82 300 Z" fill={`url(#${g('piel')})`}/>
      <ellipse cx="168" cy="420" rx="70" ry="95" fill={c.luz} opacity=".45" filter={`url(#${g('suave')})`}/>
      <ellipse cx="96" cy="470" rx="22" ry="70" fill={c.luz} opacity=".35"/>
      {/* pulgar */}
      <path d="M 86 420 C 50 400, 30 360, 22 318 C 18 296, 40 288, 52 304 C 66 330, 80 360, 100 380 Z" fill={`url(#${g('dedo')})`}/>
      {/* líneas de la palma y la muñeca */}
      <g stroke={c.linea} strokeWidth="3" fill="none" opacity=".5" strokeLinecap="round" filter={`url(#${g('suave')})`}>
        <path d="M 100 380 C 140 400, 190 390, 236 350"/><path d="M 96 430 C 150 440, 196 430, 230 410"/><path d="M 112 520 C 120 470, 150 420, 150 380"/>
        <path d="M 96 590 C 140 600, 180 600, 214 590"/><path d="M 100 612 C 140 620, 176 620, 210 612"/>
      </g>
      {/* venitas suaves */}
      <path d="M 150 640 C 140 720, 160 800, 150 900" stroke="#8FA3C9" strokeWidth="6" fill="none" opacity=".12"/>
      {/* brillo del punto de calor */}
      {brillo>0 && <g style={{mixBlendMode:'screen'}}><circle cx="152" cy="605" r={95} fill={`url(#${g('calor')})`} opacity={0.9*brillo} filter={`url(#${g('glow')})`}/><circle cx="152" cy="605" r={46} fill={`url(#${g('calor')})`} opacity={brillo}/></g>}
    </g>
  </svg>;
};

// Fondo de luces desenfocadas (bokeh) en ciruela/vino
export const Bokeh: React.FC<{t:number; n?:number; seed?:number}> = ({t,n=22,seed=1}) => {
  const r = (i:number,k:number) => { const x = Math.sin(i*12.9898*seed+k*78.233)*43758.5453; return x-Math.floor(x); };
  return <div style={{position:'absolute', inset:0, background:'radial-gradient(circle at 50% 40%, #4A2430 0%, #2A1219 55%, #140A0D 100%)', overflow:'hidden'}}>
    {Array.from({length:n}).map((_,i) => { const s = 60+r(i,1)*220, x = r(i,2)*1080 + Math.sin(t*0.3+i)*30, y = r(i,3)*1920 + Math.cos(t*0.25+i)*30;
      return <div key={i} style={{position:'absolute', left:x-s/2, top:y-s/2, width:s, height:s, borderRadius:'50%', background: i%3? 'rgba(255,190,170,.06)':'rgba(217,163,94,.08)', border:'2px solid rgba(255,220,200,.05)', filter:'blur(3px)'}}/>; })}
  </div>;
};

// Textura de piel vista de cerca (poros y pliegues), hecha en un canvas
export const usePielTextura = () => useMemo(() => {
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 1024;
  const x = cv.getContext('2d')!;
  const gr = x.createLinearGradient(0,0,1024,1024); gr.addColorStop(0,'#E9B791'); gr.addColorStop(1,'#D8A07A');
  x.fillStyle = gr; x.fillRect(0,0,1024,1024);
  let s = 7; const rnd = () => { s = (s*16807) % 2147483647; return s/2147483647; };
  // pliegues: red de líneas
  x.strokeStyle = 'rgba(150,90,60,.35)'; x.lineWidth = 2;
  for (let i=0;i<90;i++){ x.beginPath(); let px=rnd()*1024, py=rnd()*1024; x.moveTo(px,py); for(let k=0;k<4;k++){ px+= (rnd()-0.5)*220; py+=(rnd()-0.5)*220; x.lineTo(px,py);} x.stroke(); }
  // poros
  for (let i=0;i<1400;i++){ const px=rnd()*1024, py=rnd()*1024, rr=1.5+rnd()*3.5; x.fillStyle='rgba(120,65,40,.45)'; x.beginPath(); x.arc(px,py,rr,0,Math.PI*2); x.fill(); x.fillStyle='rgba(255,230,210,.25)'; x.beginPath(); x.arc(px-1,py-1,rr*0.6,0,Math.PI*2); x.fill(); }
  const tex = new THREE.CanvasTexture(cv); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(3,3); tex.anisotropy = 8;
  return tex;
}, []);

export const PielCerca: React.FC<{t:number; gotas:{x:number; z:number; r:number; vida:number}[]}> = ({t,gotas}) => {
  const tex = usePielTextura();
  return <>
    <fog attach="fog" args={['#F0B98F', 6, 22]}/>
    <ambientLight intensity={0.55}/>
    <directionalLight position={[2,6,4]} intensity={1.6} color="#FFE2C4"/>
    <pointLight position={[0,3,-8]} intensity={40} color="#FFC48A" distance={30}/>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,0,0]}>
      <planeGeometry args={[40,40,1,1]}/><meshStandardMaterial map={tex} roughness={0.75} metalness={0}/>
    </mesh>
    {gotas.map((g,i) => g.vida<=0.01 ? null : <mesh key={i} position={[g.x, g.r*0.55*g.vida, g.z]} scale={[g.vida, g.vida*0.6, g.vida]}>
      <sphereGeometry args={[g.r,32,32]}/><meshPhysicalMaterial color="#F2A93B" roughness={0.12} metalness={0.1} clearcoat={1} transmission={0.25} thickness={0.5} emissive="#C77A18" emissiveIntensity={0.45}/>
    </mesh>)}
  </>;
};
