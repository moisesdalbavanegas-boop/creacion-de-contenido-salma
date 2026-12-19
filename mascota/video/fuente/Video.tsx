import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, useVideoConfig, staticFile, Img} from 'remotion';
// @ts-ignore
import salmita from './salmita.js';

const GOLD='#D9A35E', CHAMP='#F3D6A0', CREAM='#FAF0DE', BG='#0B0806';
const fonts = `
@font-face{font-family:Poppins;src:url(${staticFile('Poppins.ttf')});font-weight:400}
@font-face{font-family:Poppins;src:url(${staticFile('PoppinsSemi.ttf')});font-weight:600}
@font-face{font-family:Playfair;src:url(${staticFile('Playfair.ttf')});font-weight:700}
@font-face{font-family:Playfair;src:url(${staticFile('PlayfairItalic.ttf')});font-weight:700;font-style:italic}`;

const Particles: React.FC = () => {
  const f = useCurrentFrame();
  const ps = Array.from({length: 40}, (_, i) => {
    const x = (i * 137.5) % 1080, sp = 0.6 + (i % 7) * 0.25, y = 1920 - ((f * sp * 3 + i * 211) % 2100);
    const o = 0.25 + 0.5 * Math.abs(Math.sin((f + i * 13) / 20));
    const r = 2 + (i % 4);
    return <div key={i} style={{position:'absolute', left:x + Math.sin((f+i*7)/30)*20, top:y, width:r*2, height:r*2, borderRadius:'50%', background:CHAMP, opacity:o, boxShadow:`0 0 ${r*4}px ${GOLD}`}}/>;
  });
  return <AbsoluteFill>{ps}</AbsoluteFill>;
};

const Bg: React.FC = () => (
  <AbsoluteFill style={{background:`radial-gradient(ellipse at 50% 48%, #3a2814 0%, #1a120b 35%, ${BG} 70%)`}}>
    <div style={{position:'absolute', inset:40, border:`2px solid ${GOLD}`, borderRadius:6, opacity:.8}}/>
    <Particles/>
  </AbsoluteFill>
);

// texto palabra por palabra; palabras en gold: marcar con *
const Words: React.FC<{text:string; size:number; top:number; font?:string; start?:number; every?:number}> = ({text,size,top,font='Playfair',start=0,every=5}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const lines = text.split('\n'); let idx = 0;
  return <div style={{position:'absolute', top, width:'100%', textAlign:'center', fontFamily:font, fontWeight: font==='Playfair'?700:400, fontSize:size, lineHeight:1.15, color:CREAM, padding:'0 90px'}}>
    {lines.map((ln, li) => <div key={li}>{ln.split(' ').map((w) => {
      const i = idx++; const s = spring({frame: f - start - i*every, fps, config:{damping:14}});
      const gold = w.startsWith('*'); const word = gold ? w.slice(1) : w;
      return <span key={i} style={{display:'inline-block', margin:`0 ${size*0.12}px`, opacity:s, transform:`translateY(${(1-s)*40}px) scale(${0.8+0.2*s})`, color: gold?GOLD:CREAM, fontStyle: gold && font==='Playfair' ? 'italic':'normal'}}>{word}</span>;
    })}</div>)}
  </div>;
};

const Mascot: React.FC<{expr:(f:number)=>string; size:number; top:number; delay?:number}> = ({expr,size,top,delay=0}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const s = spring({frame: f - delay, fps, config:{damping:9, stiffness:120}});
  const bob = Math.sin(f/8)*10, rot = Math.sin(f/11)*3;
  return <div style={{position:'absolute', top, left:(1080-size)/2, width:size, transform:`translateY(${bob + (1-s)*300}px) scale(${s}) rotate(${rot}deg)`, filter:'drop-shadow(0 30px 40px rgba(0,0,0,.6))'}}
    dangerouslySetInnerHTML={{__html: salmita(expr(f))}}/>;
};

const fadeOut = (f:number, end:number) => interpolate(f, [end-8, end], [1, 0], {extrapolateLeft:'clamp', extrapolateRight:'clamp'});

const S1: React.FC = () => { const f = useCurrentFrame(); return <AbsoluteFill style={{opacity:fadeOut(f,80)}}>
  <Words text={"Alguien nuevo llegó\na la *Galería *Popular..."} size={96} top={760}/>
</AbsoluteFill>; };

const S2: React.FC = () => { const f = useCurrentFrame(); return <AbsoluteFill style={{opacity:fadeOut(f,145)}}>
  <Words text={"Les presento\na *Salmita"} size={120} top={230} start={20} every={6}/>
  <Mascot expr={(fr)=> fr<35 ? 'sorprendida' : 'feliz'} size={640} top={640}/>
  <Words text={"La botellita de Salma Perfum"} size={44} top={1560} font="Poppins" start={45} every={4}/>
</AbsoluteFill>; };

const S3: React.FC = () => { const f = useCurrentFrame(); return <AbsoluteFill style={{opacity:fadeOut(f,110)}}>
  <Mascot expr={(fr)=> fr<55 ? 'guiño' : 'emocionada'} size={560} top={280} delay={-20}/>
  <Words text={"Ajá, ¿y pa' quién\nes el *regalo?"} size={104} top={1130} start={8} every={6}/>
  <Words text={"Dime para quién es y te lo encontramos"} size={42} top={1430} font="Poppins" start={55} every={3}/>
</AbsoluteFill>; };

const S4: React.FC = () => { const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const s = spring({frame:f-20, fps, config:{damping:14}}); const b = spring({frame:f-40, fps, config:{damping:12}});
  return <AbsoluteFill>
    <Mascot expr={()=> 'celebrando'} size={400} top={190}/>
    <Words text={"Búscala en la\n*Galería *Popular"} size={96} top={760} start={6} every={5}/>
    <div style={{position:'absolute', top:1040, width:'100%', textAlign:'center', fontFamily:'Poppins', fontWeight:600, fontSize:46, color:CHAMP, opacity:s, letterSpacing:2}}>Locales G135 y G136 · Valledupar</div>
    <div style={{position:'absolute', top:1170, left:'50%', transform:`translateX(-50%) scale(${b})`, border:`3px solid ${GOLD}`, borderRadius:70, padding:'26px 56px', fontFamily:'Poppins', fontWeight:600, fontSize:44, color:CHAMP, whiteSpace:'nowrap'}}>Escribe QUIERO · 315 835 5822</div>
    <div style={{position:'absolute', top:1340, width:'100%', textAlign:'center', fontFamily:'Poppins', fontSize:40, color:CREAM, opacity:b}}>@perfum.salma</div>
    <div style={{position:'absolute', top:1500, width:'100%', textAlign:'center', opacity:b}}>
      <Img src={staticFile('logo.png')} style={{width:150}}/>
      <div style={{fontFamily:'Poppins', fontWeight:600, letterSpacing:8, fontSize:28, color:GOLD}}>SALMA PERFUM</div>
    </div>
  </AbsoluteFill>; };

export const Salmita: React.FC = () => (
  <AbsoluteFill style={{background:BG}}>
    <style>{fonts}</style>
    <Bg/>
    <Sequence from={0} durationInFrames={80}><S1/></Sequence>
    <Sequence from={80} durationInFrames={145}><S2/></Sequence>
    <Sequence from={225} durationInFrames={110}><S3/></Sequence>
    <Sequence from={335} durationInFrames={175}><S4/></Sequence>
  </AbsoluteFill>
);
