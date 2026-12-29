// Salmita: genera el SVG del personaje con distintas expresiones
function salmita(expr='feliz', opts={}){
  const G1='#F3D6A0', G2='#D9A35E', G3='#B9803F', N='#0B0806', C='#FAF0DE', V='#7A1E2C';
  let eyes='', mouth='', arms='', extra='', brows='';
  const eyeL=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="19" ry="23" fill="${C}"/><circle cx="${x+3}" cy="${y+4}" r="11" fill="${N}"/><circle cx="${x+7}" cy="${y-2}" r="4.5" fill="#fff"/>`;
  const closed=(x,y)=>`<path d="M${x-17} ${y+2} Q${x} ${y-14} ${x+17} ${y+2}" stroke="${C}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  const armDown=`<path d="M96 300 Q62 330 70 370" stroke="url(#gold)" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M304 300 Q338 330 330 370" stroke="url(#gold)" stroke-width="20" fill="none" stroke-linecap="round"/>`;
  const armsUp=`<path d="M96 290 Q56 250 62 196" stroke="url(#gold)" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M304 290 Q344 250 338 196" stroke="url(#gold)" stroke-width="20" fill="none" stroke-linecap="round"/>`;
  const armWave=`<path d="M96 300 Q62 330 70 370" stroke="url(#gold)" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M304 290 Q350 260 346 205" stroke="url(#gold)" stroke-width="20" fill="none" stroke-linecap="round"/>`;
  const armChin=`<path d="M96 300 Q62 330 70 370" stroke="url(#gold)" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M304 310 Q330 330 262 318" stroke="url(#gold)" stroke-width="20" fill="none" stroke-linecap="round"/>`;
  const smile=`<path d="M168 296 Q200 330 232 296" stroke="${G1}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  const bigSmile=`<path d="M164 290 Q200 345 236 290 Z" fill="${V}" stroke="${G1}" stroke-width="6" stroke-linejoin="round"/><path d="M180 312 Q200 326 220 312" fill="#C4566A"/>`;
  if(expr==='guino') expr='guiño';
  if(!['feliz','sorprendida','guiño','pensativa','celebrando','emocionada'].includes(expr)) throw new Error('Salmita no tiene la cara "'+expr+'"');
  switch(expr){
    case 'feliz': eyes=eyeL(158,250)+eyeL(242,250); mouth=smile; arms=armWave; break;
    case 'sorprendida': eyes=eyeL(158,248).replace('ry="23"','ry="27"')+eyeL(242,248).replace('ry="23"','ry="27"'); mouth=`<ellipse cx="200" cy="308" rx="15" ry="19" fill="${V}" stroke="${G1}" stroke-width="5"/>`; arms=armsUp; brows=`<path d="M138 208 Q158 196 176 206" stroke="${G1}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M224 206 Q242 196 262 208" stroke="${G1}" stroke-width="6" fill="none" stroke-linecap="round"/>`; break;
    case 'guiño': eyes=eyeL(158,250)+closed(242,252); mouth=smile; arms=armWave; break;
    case 'pensativa': eyes=eyeL(158,250).replace(/cx="161"/,'cx="152"').replace(/cx="165"/,'cx="156"')+eyeL(242,250).replace(/cx="245"/,'cx="236"').replace(/cx="249"/,'cx="240"'); mouth=`<path d="M180 306 Q200 300 222 310" stroke="${G1}" stroke-width="7" fill="none" stroke-linecap="round"/>`; arms=armChin; brows=`<path d="M224 214 Q244 204 262 212" stroke="${G1}" stroke-width="6" fill="none" stroke-linecap="round"/>`; break;
    case 'celebrando': eyes=closed(158,252)+closed(242,252); mouth=bigSmile; arms=armsUp;
      extra=`<g fill="${G1}"><path d="M50 160 l6 14 l14 6 l-14 6 l-6 14 l-6 -14 l-14 -6 l14 -6z"/><path d="M350 150 l5 11 l11 5 l-11 5 l-5 11 l-5 -11 l-11 -5 l11 -5z"/><circle cx="372" cy="240" r="5"/><circle cx="30" cy="250" r="4"/></g>`; break;
    case 'emocionada': eyes=`<g fill="${G1}"><path d="M158 228 l7 15 l16 3 l-12 11 l3 16 l-14 -8 l-14 8 l3 -16 l-12 -11 l16 -3z"/><path d="M242 228 l7 15 l16 3 l-12 11 l3 16 l-14 -8 l-14 8 l3 -16 l-12 -11 l16 -3z"/></g>`; mouth=bigSmile; arms=armsUp; break;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 520" ${opts.attrs||''}>
  <defs>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${G1}"/><stop offset=".55" stop-color="${G2}"/><stop offset="1" stop-color="${G3}"/></linearGradient>
    <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a211b"/><stop offset=".5" stop-color="${N}"/><stop offset="1" stop-color="#1a130f"/></linearGradient>
    <radialGradient id="halo" cx=".5" cy=".55" r=".5"><stop offset="0" stop-color="${G2}" stop-opacity=".35"/><stop offset="1" stop-color="${G2}" stop-opacity="0"/></radialGradient>
  </defs>
  ${opts.halo===false?'':'<ellipse cx="200" cy="300" rx="200" ry="220" fill="url(#halo)"/>'}
  ${extra}
  <!-- copetico de aroma (rasgo unico) -->
  <path d="M212 40 C232 10 268 20 258 44 C250 62 226 52 240 34" stroke="url(#gold)" stroke-width="7" fill="none" stroke-linecap="round"/>
  <!-- tapa -->
  <rect x="160" y="44" width="80" height="66" rx="8" fill="url(#gold)"/>
  <circle cx="200" cy="66" r="8" fill="none" stroke="${C}" stroke-width="3"/>
  <rect x="176" y="112" width="48" height="22" rx="3" fill="url(#gold)"/>
  <rect x="146" y="136" width="108" height="12" rx="3" fill="url(#gold)"/>
  ${arms}
  <!-- pies triangulo (del logo) -->
  <path d="M128 428 L160 428 L144 470 Z" transform="rotate(180 144 449)" fill="url(#gold)"/>
  <path d="M240 428 L272 428 L256 470 Z" transform="rotate(180 256 449)" fill="url(#gold)"/>
  <!-- cuerpo de vidrio -->
  <rect x="90" y="150" width="220" height="285" rx="72" fill="url(#glass)" stroke="url(#gold)" stroke-width="7"/>
  <path d="M118 200 Q116 175 140 166" stroke="#fff" stroke-opacity=".35" stroke-width="8" fill="none" stroke-linecap="round"/>
  <!-- S del logo en la barriga -->
  <g transform="translate(168 340) scale(.17)">
    <path d="M60 0 C10 60 20 150 120 190 C200 220 230 260 220 340 C300 260 260 170 170 140 C90 112 60 70 60 0Z" fill="url(#gold)"/>
    <path d="M0 80 C-40 140 -20 220 80 250 C150 270 170 300 160 360 C230 290 200 220 120 200 C50 182 10 140 0 80Z" fill="url(#gold)" transform="translate(-10 40)"/>
  </g>
  <!-- cachetes -->
  <ellipse cx="128" cy="290" rx="16" ry="9" fill="#C4566A" opacity=".55"/>
  <ellipse cx="272" cy="290" rx="16" ry="9" fill="#C4566A" opacity=".55"/>
  ${brows}${eyes}${mouth}
</svg>`;
}
if (typeof module!=='undefined') module.exports=salmita;
