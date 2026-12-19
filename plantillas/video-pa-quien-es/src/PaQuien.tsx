import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, useVideoConfig, staticFile} from 'remotion';
// @ts-ignore
import salmita from './salmita.js';

const GOLD='#D9A35E', CHAMP='#F3D6A0', CREAM='#FAF0DE', BG='#0B0806', VINO='#7A1E2C';
const fonts = `
@font-face{font-family:Poppins;src:url(${staticFile('Poppins.woff2')});font-weight:400}
@font-face{font-family:Poppins;src:url(${staticFile('PoppinsSemi.woff2')});font-weight:600}
@font-face{font-family:Poppins;src:url(${staticFile('PoppinsXB.woff2')});font-weight:800}
@font-face{font-family:Playfair;src:url(${staticFile('Playfair.woff2')});font-weight:700}
@font-face{font-family:Playfair;src:url(${staticFile('PlayfairItalic.woff2')});font-weight:700;font-style:italic}`;

const Particles: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill>{Array.from({length: 36}, (_, i) => {
    const x = (i * 137.5) % 1080, sp = 0.6 + (i % 7) * 0.25, y = 1920 - ((f * sp * 3 + i * 211) % 2100);
    const o = 0.2 + 0.45 * Math.abs(Math.sin((f + i * 13) / 20)); const r = 2 + (i % 4);
    return <div key={i} style={{position:'absolute', left:x + Math.sin((f+i*7)/30)*20, top:y, width:r*2, height:r*2, borderRadius:'50%', background:CHAMP, opacity:o, boxShadow:`0 0 ${r*4}px ${GOLD}`}}/>;
  })}</AbsoluteFill>;
};

const Bg: React.FC = () => (
  <AbsoluteFill style={{background:`radial-gradient(ellipse at 50% 45%, #3a2814 0%, #1a120b 38%, ${BG} 72%)`}}>
    <div style={{position:'absolute', inset:36, border:`2px solid ${GOLD}`, borderRadius:8, opacity:.7}}/>
    <Particles/>
  </AbsoluteFill>
);

// palabra por palabra; *palabra = dorada
const Words: React.FC<{text:string; size:number; top:number; font?:'Playfair'|'Poppins'; start?:number; every?:number; color?:string; weight?:number}> =
 ({text,size,top,font='Playfair',start=0,every=4,color=CREAM,weight}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig(); let idx = 0;
  return <div style={{position:'absolute', top, left:90, right:120, textAlign:'center', fontFamily:font, fontWeight: weight ?? (font==='Playfair'?700:600), fontSize:size, lineHeight:1.15, color}}>
    {text.split('\n').map((ln, li) => <div key={li}>{ln.split(' ').map((w) => {
      const i = idx++; const s = spring({frame: f - start - i*every, fps, config:{damping:14}});
      const gold = w.startsWith('*'); const word = gold ? w.slice(1) : w;
      return <span key={i} style={{display:'inline-block', margin:`0 ${size*0.12}px`, opacity:s, transform:`translateY(${(1-s)*40}px) scale(${0.8+0.2*s})`, color: gold?GOLD:color, fontStyle: gold && font==='Playfair' ? 'italic':'normal'}}>{word}</span>;
    })}</div>)}
  </div>;
};

const Mascot: React.FC<{expr:string; size:number; top:number; left?:number; delay?:number}> = ({expr,size,top,left,delay=0}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const s = spring({frame: f - delay, fps, config:{damping:9, stiffness:120}});
  const bob = Math.sin(f/8)*10, rot = Math.sin(f/11)*3;
  return <div style={{position:'absolute', top, left: left ?? (1080-size)/2, width:size, transform:`translateY(${bob + (1-s)*300}px) scale(${s}) rotate(${rot}deg)`, filter:'drop-shadow(0 30px 40px rgba(0,0,0,.6))'}}
    dangerouslySetInnerHTML={{__html: salmita(expr)}}/>;
};

const fade = (f:number, dur:number) => interpolate(f, [0, 6, dur-7, dur], [0, 1, 1, 0], {extrapolateLeft:'clamp', extrapolateRight:'clamp'});

const Hook: React.FC = () => { const f = useCurrentFrame(); return <AbsoluteFill style={{opacity:interpolate(f,[68,75],[1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}>
  <Words text={"¿No sabes qué\nperfume *regalar?"} size={112} top={300} every={3}/>
  <Mascot expr="sorprendida" size={600} top={760}/>
</AbsoluteFill>; };

const Dime: React.FC = () => { const f = useCurrentFrame(); return <AbsoluteFill style={{opacity:fade(f,75)}}>
  <Mascot expr="guiño" size={520} top={300}/>
  <Words text={"Dime pa' quién es\ny *Salmita te dice"} size={96} top={1020} every={3}/>
</AbsoluteFill>; };

const Tarjeta: React.FC<{n:number; quien:string; aroma:string; frase:string; extra?:string; expr:string}> = ({n,quien,aroma,frase,extra,expr}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const c = spring({frame:f, fps, config:{damping:13}}); const a = spring({frame:f-14, fps, config:{damping:12}});
  const b = spring({frame:f-30, fps, config:{damping:14}});
  return <AbsoluteFill style={{opacity:fade(f,105)}}>
    <div style={{position:'absolute', top:300, left:110, right:140, transform:`scale(${0.85+0.15*c})`, opacity:c, border:`4px solid ${GOLD}`, borderRadius:40, background:'rgba(11,8,6,.72)', padding:'70px 50px 80px', textAlign:'center'}}>
      <div style={{position:'absolute', top:-48, left:'50%', transform:'translateX(-50%)', width:96, height:96, borderRadius:'50%', background:GOLD, color:BG, fontFamily:'Poppins', fontWeight:800, fontSize:54, lineHeight:'96px'}}>{n}</div>
      <div style={{fontFamily:'Poppins', fontWeight:600, fontSize:46, color:CHAMP, letterSpacing:2, marginTop:20}}>{quien}</div>
      <div style={{fontFamily:'Playfair', fontWeight:700, fontStyle:'italic', fontSize:104, color:GOLD, lineHeight:1.05, marginTop:30, opacity:a, transform:`translateY(${(1-a)*30}px)`}}>{aroma}</div>
      {extra && <div style={{fontFamily:'Poppins', fontWeight:400, fontSize:40, color:CREAM, marginTop:24, opacity:a}}>{extra}</div>}
      <div style={{fontFamily:'Poppins', fontWeight:600, fontSize:52, color:CREAM, marginTop:40, opacity:b, transform:`translateY(${(1-b)*30}px)`}}>{frase}</div>
    </div>
    <Mascot expr={expr} size={440} top={1060} delay={10}/>
  </AbsoluteFill>;
};

const Precio: React.FC = () => { const f = useCurrentFrame(); return <AbsoluteFill style={{opacity:fade(f,110)}}>
  <Words text={"Perfumes desde"} size={70} top={420} font="Poppins" weight={400}/>
  <Words text={"*$6.000"} size={220} top={520} start={8}/>
  <Words text={"y te ayudamos a\nescoger *oliendo"} size={84} top={900} start={24} every={3}/>
  <Mascot expr="feliz" size={380} top={1180} delay={20}/>
</AbsoluteFill>; };

const Cierre: React.FC = () => { const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const s = spring({frame:f-22, fps, config:{damping:14}}); const b = spring({frame:f-38, fps, config:{damping:12}});
  const q = spring({frame:f-105, fps, config:{damping:14}});
  return <AbsoluteFill>
    <Mascot expr="celebrando" size={380} top={250}/>
    <Words text={"Ven a la\n*Galería *Popular"} size={100} top={720} every={4}/>
    <div style={{position:'absolute', top:1000, width:'100%', textAlign:'center', fontFamily:'Poppins', fontWeight:600, fontSize:44, color:CHAMP, opacity:s, letterSpacing:1}}>Locales G135 y G136 · Valledupar</div>
    <div style={{position:'absolute', top:1100, left:'50%', transform:`translateX(-50%) scale(${b})`, border:`3px solid ${GOLD}`, borderRadius:70, padding:'24px 50px', fontFamily:'Poppins', fontWeight:600, fontSize:46, color:CREAM, background:'rgba(217,163,94,.12)', whiteSpace:'nowrap'}}>WhatsApp 315 835 5822</div>
    <div style={{position:'absolute', top:1250, width:'100%', textAlign:'center', fontFamily:'Poppins', fontSize:40, color:CREAM, opacity:b}}>@perfum.salma</div>
    <div style={{position:'absolute', top:1370, left:90, right:120, textAlign:'center', fontFamily:'Playfair', fontWeight:700, fontStyle:'italic', fontSize:62, color:GOLD, opacity:q, transform:`translateY(${(1-q)*30}px)`}}>¿Ya sabes qué perfume regalar?</div>
    <div style={{position:'absolute', top:1580, width:'100%', textAlign:'center', fontFamily:'Poppins', fontWeight:600, letterSpacing:10, fontSize:30, color:GOLD, opacity:b}}>SALMA PERFUM</div>
  </AbsoluteFill>; };

const T = [
  {from:0, d:75, el:<Hook/>},
  {from:75, d:75, el:<Dime/>},
  {from:150, d:105, el:<Tarjeta n={1} quien="¿PA' TU MAMÁ?" aroma="Floral y suave" frase="Huele a abrazo 🤍" expr="feliz"/>},
  {from:255, d:105, el:<Tarjeta n={2} quien="¿PA' ÉL?" aroma="Amaderado o fresco" frase="De los que le elogian" expr="guiño"/>},
  {from:360, d:105, el:<Tarjeta n={3} quien="¿PA' LA NOVIA?" aroma="Dulce, con vainilla" frase="Eso enamora" expr="emocionada"/>},
  {from:465, d:105, el:<Tarjeta n={4} quien="¿AMIGO SECRETO?" aroma="Kit Aguinaldo $25.000" extra="30 ml + perfumero de 5 ml, envuelto" frase="Y quedas bien" expr="celebrando"/>},
  {from:570, d:110, el:<Precio/>},
  {from:680, d:180, el:<Cierre/>},
];
export const TOTAL = 860;

export const PaQuien: React.FC = () => (
  <AbsoluteFill style={{background:BG}}>
    <style>{fonts}</style>
    <Bg/>
    {T.map((s,i) => <Sequence key={i} from={s.from} durationInFrames={s.d}>{s.el}</Sequence>)}
  </AbsoluteFill>
);
