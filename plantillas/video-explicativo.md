# Plantilla: video explicativo (estilo pizarra) — Salma Perfum

Estilo copiado del formato de referencia TikTok (maicoolbenjumea, tips de trading): fondo crema con cuadrícula, título negro gigante + etiqueta de color (roja = error, verde = solución, dorada = pregunta/CTA), un dibujo o emoji animado en el centro, etiquetas blancas que aparecen sincronizadas con la voz y subtítulo palabra por palabra abajo (palabra clave resaltada en verde). Cierre con logo SALMA PERFUM, Galería Popular · Valledupar, Desde $6.000, WhatsApp y @perfum.salma.

Primer video hecho: '3 errores que hacen que tu perfume no dure' (1:07). Archivos: salma_tips_perfume_con_voz.mp4 y salma_tips_perfume_solo_musica.mp4.

## Cómo reusar
1. Correr el paso 1 de la habilidad estudio-video-salma (instala Remotion, Piper, etc.) en ~/estudio.
2. Copiar Montserrat a public/Montserrat.ttf: cp '/usr/share/fonts/truetype/google-fonts/ofl/montserrat/Montserrat[wght].ttf' public/Montserrat.ttf
3. Guardar los archivos de abajo, cambiar ESCENAS en guion.py y las escenas en Video.tsx.
4. python3 guion.py → npx remotion still (revisar) → npx remotion render src/index.ts Perfume out/video_mudo.mp4 --browser-executable=<chromium> --concurrency=2 → python3 audio.py
Nota: la voz de Piper tiene pausas largas; por eso guion.py comprime silencios y acelera con atempo=1.18.

## guion.py
```
# Guion: "3 errores que hacen que tu perfume no dure" - Salma Perfum
# Cada frase: (lo que dice la voz, lo que se ve en el subtítulo)
import json, subprocess, os, wave

VOZ = os.path.expanduser("~/voces/voice-es-mls_9972-low/es-mls_9972-low.onnx")
OUT = os.path.expanduser("~/estudio/public/voz")
os.makedirs(OUT, exist_ok=True)

ESCENAS = [
  ("hook", [
    ("¿Tu perfume se te va en una hora?", "¿Tu perfume se te va en 1 hora?"),
    ("No es el perfume.", "No es el perfume."),
    ("Es cómo lo usas.", "Es cómo lo usas."),
  ]),
  ("e1", [
    ("Error uno: frotarte las muñecas.", "Error 1: frotarte las muñecas."),
    ("Eso rompe el aroma y se evapora más rápido.", "Eso rompe el aroma y se evapora más rápido."),
    ("Aplícalo y déjalo secar solito.", "Aplícalo y déjalo secar solito."),
  ]),
  ("e2", [
    ("Error dos: la piel seca.", "Error 2: la piel seca."),
    ("El perfume se agarra mejor a la piel hidratada.", "El perfume se agarra mejor a la piel hidratada."),
    ("Ponte crema sin olor antes.", "Ponte crema sin olor antes."),
  ]),
  ("e3", [
    ("Error tres: guardarlo en el baño.", "Error 3: guardarlo en el baño."),
    ("El calor, la luz y la humedad lo dañan.", "El calor, la luz y la humedad lo dañan."),
    ("Guárdalo fresco y en la oscuridad.", "Guárdalo fresco y en la oscuridad."),
  ]),
  ("donde", [
    ("¿Y dónde aplicarlo?", "¿Y dónde aplicarlo?"),
    ("En el cuello, detrás de las orejas, en el pecho y en las muñecas.", "En el cuello, detrás de las orejas, en el pecho y en las muñecas."),
    ("Y un toquecito en la ropa, dura todavía más.", "Y un toquecito en la ropa, dura todavía más."),
  ]),
  ("tu", [
    ("Y tú, ¿en cuál fallabas?", "Y tú, ¿en cuál fallabas?"),
    ("Te leo en comentarios.", "Te leo en comentarios."),
  ]),
  ("cta", [
    ("Ven y prueba tu aroma en Salma Perfum,", "Ven y prueba tu aroma en Salma Perfum,"),
    ("en la Galería Popular de Valledupar.", "en la Galería Popular de Valledupar."),
    ("Perfumes desde seis mil pesos.", "Perfumes desde $6.000."),
    ("Escríbenos al WhatsApp.", "Escríbenos al WhatsApp."),
  ]),
]

FPS = 30
GAP = 0.12      # pausa entre frases
TAIL = 0.3     # pausa al final de cada escena
LEAD = 0.12     # aire al inicio de cada escena

def dur(p):
    with wave.open(p) as w: return w.getnframes() / w.getframerate()

timeline = []
t_global = 0.0
k = 0
for sid, frases in ESCENAS:
    esc = {"id": sid, "start": round(t_global * FPS), "frases": []}
    t = LEAD
    for habla, ve in frases:
        raw, f = f"{OUT}/raw_{k}.wav", f"{OUT}/f_{k}.wav"
        subprocess.run(["python3", "-m", "piper", "-m", VOZ, "--length-scale", "0.8", "--noise-w-scale", "0.1", "--noise-scale", "0.5", "-f", raw],
                       input=habla.encode(), check=True, capture_output=True)
        # quitar silencios de inicio y final, mono 44.1k
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", raw, "-af",
            "silenceremove=start_periods=1:start_threshold=-45dB:stop_periods=-1:stop_duration=0.14:stop_threshold=-42dB:stop_silence=0.12,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,atempo=1.18",
            "-ar", "44100", "-ac", "1", f], check=True)
        d = dur(f)
        palabras = ve.split()
        pesos = [len(p) + 2 for p in palabras]
        tot = sum(pesos); acc = 0; ws = []
        for p, w in zip(palabras, pesos):
            ws.append({"w": p, "f": round((t + d * acc / tot) * FPS)})
            acc += w
        esc["frases"].append({"file": f"voz/f_{k}.wav", "start": round(t * FPS), "dur": round(d * FPS), "words": ws})
        t += d + GAP
        k += 1
    t += TAIL - GAP
    esc["dur"] = round(t * FPS)
    t_global += esc["dur"] / FPS
    timeline.append(esc)

total = sum(e["dur"] for e in timeline)
json.dump({"fps": FPS, "total": total, "escenas": timeline}, open(os.path.expanduser("~/estudio/src/timeline.json"), "w"), ensure_ascii=False, indent=1)
print("total seg:", total / FPS)
for e in timeline: print(e["id"], e["dur"] / FPS)
```

## audio.py
```
import json, os, numpy as np, wave, subprocess
os.chdir(os.path.expanduser('~/estudio'))
SR = 44100
d = json.load(open('src/timeline.json'))
TOTAL = d['total'] / 30 + 0.5
N = int(TOTAL * SR)

def read(p):
    with wave.open(p) as w:
        a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
        if w.getframerate() != SR: raise SystemExit('sr')
    return a

def write(p, a):
    a = np.clip(a, -1, 1)
    with wave.open(p, 'w') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((a * 32767).astype(np.int16).tobytes())

# ---- pista de voz ----
voz = np.zeros(N, np.float32)
for e in d['escenas']:
    for f in e['frases']:
        a = read('public/' + f['file'])
        i = int((e['start'] + f['start']) / 30 * SR)
        voz[i:i + len(a)] += a[:N - i]
write('out/voz.wav', voz)

# ---- música original: pop suave a 100 bpm ----
rng = np.random.default_rng(7)
BPM = 100; beat = 60 / BPM
t = np.arange(N) / SR
mus = np.zeros(N, np.float32)
def midi(n): return 440 * 2 ** ((n - 69) / 12)
prog = [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 65]]  # Cmaj7 Am7 Fmaj7 G7
bar = 4 * beat
nb = int(TOTAL / bar) + 1
def env(n, a=0.01, r=0.5):
    x = np.arange(n) / SR
    return np.minimum(1, x / a) * np.exp(-x / r)
for b in range(nb):
    ch = prog[b % 4]; s0 = int(b * bar * SR); L = int(bar * SR)
    if s0 >= N: break
    L = min(L, N - s0); x = np.arange(L) / SR
    # pad
    pad = sum(np.sin(2 * np.pi * midi(n) * x) + 0.3 * np.sin(2 * np.pi * midi(n) * 2.003 * x) for n in ch)
    pad *= np.minimum(1, x / 0.3) * np.minimum(1, (L / SR - x) / 0.3) * 0.035
    mus[s0:s0 + L] += pad
    # bajo
    for k in range(4):
        i = s0 + int(k * beat * SR); n = int(beat * SR * 0.9)
        if i + n > N: break
        xx = np.arange(n) / SR
        mus[i:i + n] += 0.12 * np.sin(2 * np.pi * midi(ch[0] - 24) * xx) * env(n, 0.005, 0.25)
    # campanitas en corcheas
    arp = ch + [ch[2] + 12, ch[1] + 12, ch[3], ch[2] + 12, ch[0] + 12]
    for k in range(8):
        i = s0 + int(k * beat / 2 * SR); n = int(0.6 * SR)
        if i + n > N: break
        xx = np.arange(n) / SR; fr = midi(arp[k] + 12)
        mus[i:i + n] += 0.045 * (np.sin(2 * np.pi * fr * xx) + 0.4 * np.sin(2 * np.pi * fr * 2.76 * xx)) * env(n, 0.002, 0.18)
    # bombo suave y shaker
    for k in range(4):
        i = s0 + int(k * beat * SR); n = int(0.25 * SR)
        if i + n > N: break
        xx = np.arange(n) / SR
        mus[i:i + n] += 0.22 * np.sin(2 * np.pi * (50 + 90 * np.exp(-xx * 30)) * xx) * env(n, 0.002, 0.09)
        j = i + int(beat / 2 * SR); m = int(0.06 * SR)
        if j + m < N: mus[j:j + m] += 0.03 * rng.standard_normal(m) * env(m, 0.001, 0.02)
fade = np.minimum(1, np.minimum(t / 0.5, (TOTAL - t) / 1.5))
mus *= fade
write('out/musica.wav', mus)

ff = ['ffmpeg', '-y', '-loglevel', 'error']
# con voz: la música baja cuando habla la voz
subprocess.run(ff + ['-i', 'out/voz.wav', '-i', 'out/musica.wav', '-filter_complex',
    '[0]asplit=2[v][sc];[1]volume=0.9[m];[m][sc]sidechaincompress=threshold=0.02:ratio=8:attack=15:release=300[md];'
    '[v]volume=1.6,highpass=f=90,acompressor=threshold=0.1:ratio=3[vv];[vv][md]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[a]',
    '-map', '[a]', '-ar', '44100', 'out/mezcla_voz.wav'], check=True)
subprocess.run(ff + ['-i', 'out/musica.wav', '-af', 'loudnorm=I=-14:TP=-1.5', '-ar', '44100', 'out/mezcla_musica.wav'], check=True)
for a, o in [('out/mezcla_voz.wav', 'out/salma_tips_perfume_con_voz.mp4'), ('out/mezcla_musica.wav', 'out/salma_tips_perfume_solo_musica.mp4')]:
    subprocess.run(ff + ['-i', 'out/video_mudo.mp4', '-i', a, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', o], check=True)
print('ok')
```

## src/index.ts
```
import {registerRoot} from 'remotion';
import {Root} from './Root';
registerRoot(Root);
```

## src/Root.tsx
```
import React from 'react';
import {Composition} from 'remotion';
import {Video} from './Video';
import tl from './timeline.json';

export const Root: React.FC = () => (
  <Composition id="Perfume" component={Video} durationInFrames={tl.total} fps={30} width={1080} height={1920} />
);
```

## src/Video.tsx
```
import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig, spring, interpolate, staticFile, delayRender, continueRender} from 'remotion';
import tl from './timeline.json';

// ---------- fuente ----------
const fontHandle = delayRender('font');
const ff = new FontFace('Mont', `url(${staticFile('Montserrat.ttf')})`, {weight: '100 900'});
ff.load().then((f) => {document.fonts.add(f); continueRender(fontHandle);});
const FONT = "Mont, 'Noto Color Emoji', sans-serif";

// ---------- colores ----------
const C = {
  bg: '#F5F2EC', ink: '#151312', gray: '#A8A39B',
  red: '#D7322E', green: '#25964A', gold: '#E8BE6E', goldDark: '#B98A32', brown: '#140C0A', cream: '#FAF0DE',
};
const GOLD_BG = 'linear-gradient(180deg,#F6DC9C 0%,#E8BE6E 55%,#CFA04A 100%)';

type Frase = {start: number; dur: number; words: {w: string; f: number}[]};
type Esc = {id: string; start: number; dur: number; frases: Frase[]};
const ESC = tl.escenas as Esc[];

const useSpring = (delay: number, damping = 12, mass = 0.6) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  return spring({frame: f - delay, fps, config: {damping, mass}});
};

// ---------- piezas ----------
const Fondo: React.FC = () => (
  <AbsoluteFill style={{
    background: C.bg,
    backgroundImage: 'linear-gradient(rgba(0,0,0,0.045) 2px, transparent 2px), linear-gradient(90deg, rgba(0,0,0,0.045) 2px, transparent 2px)',
    backgroundSize: '54px 54px',
  }}>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(255,255,255,0) 55%, rgba(120,100,80,0.12) 100%)'}} />
  </AbsoluteFill>
);

const Pill: React.FC<{text: string; color: 'red' | 'green' | 'gold'; delay: number; size?: number; rot?: number}> = ({text, color, delay, size = 50, rot = -1.5}) => {
  const s = useSpring(delay, 10, 0.5);
  if (s <= 0.001) return null;
  const bg = color === 'gold' ? GOLD_BG : color === 'red' ? C.red : C.green;
  return (
    <div style={{
      display: 'inline-block', padding: `${size * 0.16}px ${size * 0.5}px`, borderRadius: size * 0.22,
      background: bg, color: color === 'gold' ? '#2A1A06' : '#fff', fontFamily: FONT, fontWeight: 850, fontSize: size,
      letterSpacing: 0.5, textTransform: 'uppercase', boxShadow: '0 8px 18px rgba(0,0,0,0.18)',
      transform: `rotate(${rot}deg) scale(${interpolate(s, [0, 1], [0.4, 1])})`, opacity: Math.min(1, s * 2), whiteSpace: 'nowrap',
    }}>{text}</div>
  );
};

const Titulo: React.FC<{lines: string[]; pill?: React.ReactNode; size?: number}> = ({lines, pill, size = 96}) => {
  const s = useSpring(0, 13, 0.6);
  return (
    <div style={{position: 'absolute', top: 210, width: '100%', textAlign: 'center'}}>
      <div style={{transform: `translateY(${interpolate(s, [0, 1], [-40, 0])}px)`, opacity: s}}>
        {lines.map((l) => (
          <div key={l} style={{fontFamily: FONT, fontWeight: 900, fontSize: size, color: C.ink, lineHeight: 1.02, letterSpacing: -1.5, textTransform: 'uppercase'}}>{l}</div>
        ))}
      </div>
      <div style={{marginTop: 22, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18}}>{pill}</div>
    </div>
  );
};

const Label: React.FC<{text: string; delay: number; tone?: 'white' | 'red' | 'green'; size?: number; style?: React.CSSProperties}> = ({text, delay, tone = 'white', size = 44, style}) => {
  const s = useSpring(delay, 11, 0.5);
  if (s <= 0.001) return null;
  const col = tone === 'red' ? C.red : tone === 'green' ? C.green : C.ink;
  return (
    <div style={{
      display: 'inline-block', background: '#fff', padding: `${size * 0.32}px ${size * 0.6}px`, borderRadius: 14,
      fontFamily: FONT, fontWeight: 800, fontSize: size, color: col, textTransform: 'uppercase', letterSpacing: 0.3,
      boxShadow: '0 10px 26px rgba(0,0,0,0.13)', border: tone === 'white' ? 'none' : `4px solid ${col}`,
      transform: `scale(${interpolate(s, [0, 1], [0.5, 1])})`, opacity: Math.min(1, s * 2), whiteSpace: 'nowrap', ...style,
    }}>{text}</div>
  );
};

const Emoji: React.FC<{e: string; size: number; delay: number; style?: React.CSSProperties}> = ({e, size, delay, style}) => {
  const s = useSpring(delay, 9, 0.6);
  if (s <= 0.001) return null;
  return <div style={{fontSize: size, lineHeight: 1, fontFamily: "'Noto Color Emoji'", transform: `scale(${s})`, filter: 'drop-shadow(0 10px 14px rgba(0,0,0,0.18))', ...style}}>{e}</div>;
};

const Stage: React.FC<{children: React.ReactNode; top?: number}> = ({children, top = 640}) => (
  <div style={{position: 'absolute', top, left: 0, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30}}>{children}</div>
);

// Subtítulo palabra por palabra
const KEY = /(\d|\$|aroma|perfume|muñecas|seca|hidratada|baño|calor|luz|humedad|oscuridad|cuello|orejas|pecho|ropa|comentarios|whatsapp|galería|popular|valledupar|salma|usas)/i;
const Subs: React.FC<{frases: Frase[]}> = ({frases}) => {
  const f = useCurrentFrame();
  let cur = frases[0];
  for (const fr of frases) if (f >= fr.start - 2) cur = fr;
  const shown = cur.words.filter((w) => f >= w.f);
  if (!shown.length) return null;
  const last = shown.length - 1;
  // ventana de las últimas ~6 palabras para que no se monte
  const from = Math.max(0, last - 5);
  return (
    <div style={{position: 'absolute', top: 1560, width: '100%', padding: '0 90px', boxSizing: 'border-box', textAlign: 'center',
      fontFamily: FONT, fontSize: 56, lineHeight: 1.35}}>
      {shown.slice(from).map((w, i) => {
        const idx = from + i; const isCur = idx === last; const key = KEY.test(w.w);
        const pop = isCur ? interpolate(f - w.f, [0, 4], [1.15, 1], {extrapolateRight: 'clamp'}) : 1;
        return (
          <span key={idx} style={{display: 'inline-block', margin: '0 9px', transform: `scale(${pop})`,
            color: isCur ? C.ink : C.gray, fontWeight: isCur ? 850 : 600,
            background: isCur && key ? '#DDF1E2' : 'transparent', borderRadius: 10, padding: isCur && key ? '0 10px' : 0,
            boxShadow: isCur && key ? `inset 0 0 0 3px ${C.green}` : 'none'}}>{w.w}</span>
        );
      })}
    </div>
  );
};

const Marca: React.FC = () => (
  <div style={{position: 'absolute', bottom: 70, width: '100%', textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 30, color: 'rgba(21,19,18,0.35)', letterSpacing: 2}}>@PERFUM.SALMA</div>
);

// ---------- frasco de perfume (SVG) ----------
const Frasco: React.FC<{aroma: number; size?: number}> = ({aroma, size = 420}) => {
  const f = useCurrentFrame();
  return (
    <svg width={size} height={size * 1.25} viewBox="0 0 200 250">
      <defs>
        <linearGradient id="liq" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#F3C978" /><stop offset="1" stopColor="#C98A2E" /></linearGradient>
        <linearGradient id="cap" x1="0" x2="1"><stop offset="0" stopColor="#B98A32" /><stop offset="0.5" stopColor="#F6DC9C" /><stop offset="1" stopColor="#B98A32" /></linearGradient>
      </defs>
      {/* ondas de aroma */}
      {[0, 1, 2].map((i) => {
        const y = 70 - ((f * 0.8 + i * 22) % 66);
        const op = aroma * interpolate(y, [4, 40, 70], [0, 0.9, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        const x = 70 + i * 30;
        return <path key={i} d={`M${x} ${y + 20} q 8 -8 0 -16 q -8 -8 0 -16`} stroke={C.goldDark} strokeWidth={4} fill="none" strokeLinecap="round" opacity={op} />;
      })}
      <rect x="85" y="78" width="30" height="24" rx="4" fill="url(#cap)" />
      <rect x="92" y="100" width="16" height="12" fill="#D9C9A8" />
      <rect x="40" y="110" width="120" height="130" rx="22" fill="rgba(255,255,255,0.6)" stroke="#2a2420" strokeWidth="4" />
      <rect x="48" y={128} width="104" height="104" rx="16" fill="url(#liq)" opacity={0.92} />
      <rect x="56" y="134" width="12" height="70" rx="6" fill="rgba(255,255,255,0.55)" />
      <text x="100" y="196" textAnchor="middle" fontFamily="Mont" fontWeight="800" fontSize="15" fill="#3a2508">SALMA</text>
    </svg>
  );
};

const Medidor: React.FC<{v: number}> = ({v}) => {
  const col = v > 0.5 ? C.green : v > 0.25 ? '#E0A21F' : C.red;
  return (
    <div style={{width: 640, background: '#fff', borderRadius: 18, padding: '18px 24px', boxShadow: '0 10px 26px rgba(0,0,0,0.12)', fontFamily: FONT}}>
      <div style={{display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 32, color: C.ink}}>
        <span>AROMA</span><span style={{color: col}}>{Math.round(v * 100)}%</span>
      </div>
      <div style={{marginTop: 12, height: 30, borderRadius: 15, background: '#EEE9E1', overflow: 'hidden'}}>
        <div style={{width: `${v * 100}%`, height: '100%', background: col, borderRadius: 15}} />
      </div>
    </div>
  );
};

// ---------- escenas ----------
const fr = (e: Esc) => e.frases.map((x) => x.start);
const wordF = (e: Esc, frase: number, match: RegExp) => (e.frases[frase].words.find((w) => match.test(w.w)) || e.frases[frase].words[0]).f;

const Hook: React.FC<{e: Esc}> = ({e}) => {
  const f = useCurrentFrame(); const t = fr(e);
  const drain = interpolate(f, [6, t[1] - 4], [1, 0.08], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const refill = interpolate(f, [t[2], t[2] + 18], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const v = drain + (1 - drain) * refill;
  const shake = f > t[1] - 6 && f < t[2] ? Math.sin(f * 2.2) * 6 : 0;
  return (
    <>
      <Titulo size={82} lines={['¿Tu perfume', 'se te va en 1 hora?']} pill={<>
        <Pill text="No es el perfume" color="red" delay={t[1]} />
        <Pill text="Es cómo lo usas" color="green" delay={t[2]} rot={1.5} />
      </>} />
      <Stage top={760}>
        <div style={{transform: `translateX(${shake}px)`}}><Frasco aroma={v} size={380} /></div>
        <Medidor v={v} />
      </Stage>
    </>
  );
};

const E1: React.FC<{e: Esc}> = ({e}) => {
  const f = useCurrentFrame(); const t = fr(e);
  const rub = f < t[2] ? Math.sin(f * 0.9) * 14 : 0;
  const xs = useSpring(wordF(e, 0, /muñecas/i), 8, 0.5);
  return (
    <>
      <Titulo lines={['Error #1']} pill={<Pill text="Frotar las muñecas" color="red" delay={4} />} />
      <Stage top={620}>
        <div style={{position: 'relative'}}>
          <Emoji e="🙌" size={260} delay={2} style={{transform: `rotate(${rub}deg)`}} />
          {f < t[2] && xs > 0.01 && (
            <div style={{position: 'absolute', right: -60, top: -30, width: 130, height: 130, borderRadius: 65, background: C.red, color: '#fff',
              fontSize: 90, fontWeight: 900, fontFamily: FONT, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${xs}) rotate(-12deg)`, boxShadow: '0 8px 18px rgba(0,0,0,0.25)'}}>✕</div>
          )}
        </div>
        <Label text="Rompe el aroma" delay={t[1]} tone="red" />
        <Label text="Se evapora más rápido" delay={wordF(e, 1, /evapora/i)} tone="red" />
        <div style={{height: 10}} />
        <Label text="✓ Aplícalo y déjalo secar" delay={t[2]} tone="green" size={50} />
      </Stage>
    </>
  );
};

const Barra: React.FC<{label: string; w: number; col: string; delay: number}> = ({label, w, col, delay}) => {
  const s = useSpring(delay, 20, 1);
  return (
    <div style={{marginTop: 26}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 34, color: C.ink, marginBottom: 10}}>{label}</div>
      <div style={{height: 54, borderRadius: 14, background: '#EEE9E1', overflow: 'hidden'}}>
        <div style={{width: `${w * s * 100}%`, height: '100%', background: col, borderRadius: 14}} />
      </div>
    </div>
  );
};

const E2: React.FC<{e: Esc}> = ({e}) => {
  const t = fr(e);
  return (
    <>
      <Titulo lines={['Error #2']} pill={<Pill text="La piel seca" color="red" delay={4} />} />
      <Stage top={660}>
        <div style={{width: 820, background: '#fff', borderRadius: 26, padding: '34px 40px 44px', boxShadow: '0 14px 34px rgba(0,0,0,0.12)', boxSizing: 'border-box'}}>
          <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 38, color: C.goldDark, letterSpacing: 1}}>¿CUÁNTO TE DURA EL AROMA?</div>
          <Barra label="🏜️ PIEL SECA" w={0.3} col={C.red} delay={wordF(e, 0, /seca/i)} />
          <Barra label="💧 PIEL HIDRATADA" w={0.92} col={C.green} delay={wordF(e, 1, /hidratada/i)} />
        </div>
        <div style={{height: 20}} />
        <Emoji e="🧴" size={150} delay={t[2]} />
        <Label text="✓ Crema sin olor antes" delay={t[2] + 4} tone="green" size={50} />
      </Stage>
    </>
  );
};

const E3: React.FC<{e: Esc}> = ({e}) => {
  const t = fr(e);
  const f = useCurrentFrame();
  const items: [string, string, RegExp][] = [['🔥', 'Calor', /calor/i], ['☀️', 'Luz', /luz/i], ['💧', 'Humedad', /humedad/i]];
  const good = f >= t[2];
  return (
    <>
      <Titulo lines={['Error #3']} pill={<Pill text="Guardarlo en el baño" color="red" delay={4} />} />
      <Stage top={640}>
        <Emoji e={good ? '🌙' : '🚿'} size={210} delay={good ? t[2] : 2} />
        <div style={{display: 'flex', gap: 30, marginTop: 10}}>
          {items.map(([em, txt, re]) => {
            const d = wordF(e, 1, re);
            return (
              <div key={txt} style={{opacity: good ? 0.35 : 1}}>
                <Card em={em} txt={txt} delay={d} />
              </div>
            );
          })}
        </div>
        <div style={{height: 10}} />
        <Label text="✓ Fresco y en la oscuridad" delay={t[2] + 3} tone="green" size={50} />
      </Stage>
    </>
  );
};

const Card: React.FC<{em: string; txt: string; delay: number}> = ({em, txt, delay}) => {
  const s = useSpring(delay, 10, 0.5);
  return (
    <div style={{width: 240, height: 250, background: '#fff', borderRadius: 24, border: `5px solid ${C.red}`, boxShadow: '0 12px 26px rgba(0,0,0,0.12)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, transform: `scale(${s})`, opacity: Math.min(1, s * 2)}}>
      <div style={{fontSize: 110, fontFamily: "'Noto Color Emoji'", lineHeight: 1}}>{em}</div>
      <div style={{fontFamily: FONT, fontWeight: 850, fontSize: 34, color: C.red, textTransform: 'uppercase'}}>{txt}</div>
    </div>
  );
};

const Cuerpo: React.FC<{e: Esc}> = ({e}) => {
  const f = useCurrentFrame();
  const pts: [number, number, string, RegExp, 'l' | 'r'][] = [
    [300, 300, 'Cuello', /cuello/i, 'r'],
    [258, 205, 'Tras las orejas', /orejas/i, 'l'],
    [300, 430, 'Pecho', /pecho/i, 'r'],
    [128, 640, 'Muñecas', /muñecas/i, 'l'],
  ];
  const ropa = e.frases[2].start;
  return (
    <div style={{position: 'relative', width: 600, height: 760}}>
      <svg width="600" height="760" viewBox="0 0 600 760">
        <g fill="#E4DDD2" stroke="#2a2420" strokeWidth="5">
          <ellipse cx="300" cy="170" rx="78" ry="92" />
          <rect x="262" y="250" width="76" height="60" rx="10" />
          <path d="M150 330 Q300 280 450 330 L470 560 Q300 600 130 560 Z" fill={f >= ropa ? '#F3E1BA' : '#E4DDD2'} />
          <path d="M150 335 Q105 450 120 660" fill="none" strokeWidth="44" stroke="#2a2420" strokeLinecap="round" />
          <path d="M150 335 Q105 450 120 660" fill="none" strokeWidth="34" stroke="#E4DDD2" strokeLinecap="round" />
          <path d="M450 335 Q495 450 480 660" fill="none" strokeWidth="44" stroke="#2a2420" strokeLinecap="round" />
          <path d="M450 335 Q495 450 480 660" fill="none" strokeWidth="34" stroke="#E4DDD2" strokeLinecap="round" />
        </g>
      </svg>
      {pts.map(([x, y, txt, re, side]) => {
        const d = wordF(e, 1, re);
        const s = spring({frame: f - d, fps: 30, config: {damping: 9, mass: 0.5}});
        if (s <= 0.001) return null;
        const pulse = 1 + 0.25 * Math.max(0, Math.sin((f - d) * 0.25));
        return (
          <React.Fragment key={txt}>
            <div style={{position: 'absolute', left: x - 22, top: y - 22, width: 44, height: 44, borderRadius: 22, background: C.gold, border: '5px solid #fff',
              boxShadow: `0 0 0 ${8 * pulse}px rgba(232,190,110,0.35), 0 6px 12px rgba(0,0,0,0.2)`, transform: `scale(${s})`}} />
            <div style={{position: 'absolute', top: y - 34, ...(side === 'r' ? {left: x + 40} : {right: 600 - x + 40})}}>
              <Label text={txt} delay={d} size={34} />
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

const Donde: React.FC<{e: Esc}> = ({e}) => {
  const t = fr(e);
  return (
    <>
      <Titulo lines={['¿Dónde aplicarlo?']} pill={<Pill text="Puntos de calor" color="gold" delay={4} />} />
      <Stage top={540}>
        <Cuerpo e={e} />
        <div style={{marginTop: -40}}><Label text="👕 + un toque en la ropa" delay={t[2]} tone="green" size={46} /></div>
      </Stage>
    </>
  );
};

const Tu: React.FC<{e: Esc}> = ({e}) => {
  const t = fr(e);
  const rec: [string, string][] = [['1', 'Frotar las muñecas'], ['2', 'Piel seca'], ['3', 'Guardarlo en el baño']];
  return (
    <>
      <Titulo lines={['Y tú,']} pill={<Pill text="¿En cuál fallabas?" color="gold" delay={wordF(e, 0, /cuál/i)} size={58} />} />
      <Stage top={700}>
        {rec.map(([n, txt], i) => (
          <NumRow key={n} n={n} txt={txt} delay={8 + i * 6} />
        ))}
        <div style={{height: 30}} />
        <Emoji e="💬" size={150} delay={t[1]} />
        <Label text="Respóndeme en comentarios" delay={t[1] + 3} size={42} />
      </Stage>
    </>
  );
};

const NumRow: React.FC<{n: string; txt: string; delay: number}> = ({n, txt, delay}) => {
  const s = useSpring(delay, 12, 0.5);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 24, transform: `translateX(${interpolate(s, [0, 1], [-200, 0])}px)`, opacity: s, width: 760}}>
      <div style={{width: 84, height: 84, borderRadius: 42, background: GOLD_BG, display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: FONT, fontWeight: 900, fontSize: 46, color: '#2A1A06', boxShadow: '0 6px 14px rgba(0,0,0,0.18)'}}>{n}</div>
      <div style={{background: '#fff', padding: '16px 30px', borderRadius: 14, fontFamily: FONT, fontWeight: 800, fontSize: 40, color: C.ink,
        textTransform: 'uppercase', boxShadow: '0 8px 20px rgba(0,0,0,0.12)'}}>{txt}</div>
    </div>
  );
};

const Logo: React.FC<{delay: number}> = ({delay}) => {
  const s = useSpring(delay, 10, 0.6);
  const f = useCurrentFrame();
  return (
    <div style={{width: 330, height: 330, borderRadius: 165, background: `conic-gradient(from ${f * 2}deg, #F6DC9C, #B98A32, #F6DC9C, #B98A32, #F6DC9C)`, padding: 12,
      boxSizing: 'border-box', transform: `scale(${s})`, boxShadow: '0 16px 36px rgba(0,0,0,0.25)'}}>
      <div style={{width: '100%', height: '100%', borderRadius: '50%', background: `radial-gradient(circle at 50% 35%, #3a241c, ${C.brown})`,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: FONT}}>
        <div style={{fontSize: 70, fontWeight: 900, color: C.gold, letterSpacing: 4}}>SALMA</div>
        <div style={{fontSize: 34, fontWeight: 600, color: C.cream, letterSpacing: 12, marginTop: -4}}>PERFUM</div>
      </div>
    </div>
  );
};

const Cta: React.FC<{e: Esc}> = ({e}) => {
  const t = fr(e);
  return (
    <>
      <Titulo lines={['Ven y prueba']} pill={<Pill text="tu aroma" color="gold" delay={wordF(e, 0, /aroma/i)} size={64} />} />
      <Stage top={600}>
        <Logo delay={wordF(e, 0, /salma/i)} />
        <Label text="📍 Galería Popular · Valledupar" delay={t[1]} size={42} />
        <Pill text="Desde $6.000" color="green" delay={wordF(e, 2, /\$/)} size={62} />
        <Label text="💬 Escríbenos al WhatsApp" delay={t[3]} size={42} />
      </Stage>
      <div style={{position: 'absolute', top: 1380, width: '100%', textAlign: 'center'}}>
        <Pill text="Salma Perfum · @perfum.salma" color="gold" delay={t[3] + 6} size={34} rot={0} />
      </div>
    </>
  );
};

const MAP: Record<string, React.FC<{e: Esc}>> = {hook: Hook, e1: E1, e2: E2, e3: E3, donde: Donde, tu: Tu, cta: Cta};

const Escena: React.FC<{e: Esc}> = ({e}) => {
  const f = useCurrentFrame();
  const C2 = MAP[e.id];
  const fadeIn = interpolate(f, [0, 5], [0, 1], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{opacity: fadeIn}}>
      <C2 e={e} />
      <Subs frases={e.frases} />
    </AbsoluteFill>
  );
};

export const Video: React.FC = () => (
  <AbsoluteFill>
    <Fondo />
    {ESC.map((e) => (
      <Sequence key={e.id} from={e.start} durationInFrames={e.dur}><Escena e={e} /></Sequence>
    ))}
    <Marca />
  </AbsoluteFill>
);
```
