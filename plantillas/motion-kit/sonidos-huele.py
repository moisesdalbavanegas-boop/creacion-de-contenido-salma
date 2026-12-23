# Sonidos de "¿Por qué huele distinto en ti?" hechos con Earshot (los sonidos los pide a Earshot; aquí solo se colocan en el tiempo).
# Uso: earshot_python sonidos-huele.py carpeta_con_wavs tiempos.json salida.wav     (carpeta con whoosh.wav pop.wav hiss.wav drop.wav tick.wav spark.wav chime.wav)
import sys, json, wave, numpy as np, soundfile as sf
D, TJ, OUT = sys.argv[1:4]; TT = json.load(open(TJ)); W = TT['w']; SR = 48000
def wd(g, w, n=0):
    a = [x[1] for x in W[g] if x[0] == w]; return a[min(n, len(a) - 1)] if a else 0
def load(n):
    x, sr = sf.read(f'{D}/{n}.wav'); x = x.mean(1) if x.ndim > 1 else x
    if sr != SR: import soxr; x = soxr.resample(x, sr, SR)
    return x / max(1e-6, np.abs(x).max())
S = {k: load(k) for k in 'whoosh pop hiss drop tick spark chime'.split()}
L = np.zeros(int(SR * (TT['end'] + 1)))
def put(n, t, v=.5, pitch=1., dur=None):
    x = S[n]; 
    if pitch != 1.: x = np.interp(np.arange(0, len(x), pitch), np.arange(len(x)), x)
    if dur: x = x[:int(dur * SR)] * np.linspace(1, 0, min(len(x), int(dur * SR)))
    i = max(0, int(t * SR)); x = x[:len(L) - i]; L[i:i + len(x)] += x * v
st = {k: W[k][0][1] for k in W}
# entradas de escena
for k in 'BCDEF': put('whoosh', st[k] - .55, .55, 1.0)
put('whoosh', .1, .35, 1.2)
# 1 · gancho
put('whoosh', wd('A', 'amigo') - .35, .4, 1.1); put('spark', wd('A', 'delicioso'), .35); put('drop', wd('A', 'raro') - .1, .5, .8)
# 2 · piel
for k, w in (('grasosa', 'grasosa'), ('seca', 'seca')): put('hiss', wd('B', w) + .25, .55)
put('pop', wd('B', 'grasosa') - .2, .5); put('pop', wd('B', 'seca') - .2, .5, 1.1)
for i in range(8): put('tick', wd('B', 'grasosa') + .9 + i * .05, .25, 1.4)
put('pop', wd('B', 'retiene'), .55, .9); put('drop', wd('B', 'esponja') - .3, .5, 1.1); put('whoosh', wd('B', 'rápido') - .1, .4, 1.3)
# 3 · bacterias
c0 = W['C'][0][1]
for i in range(12): put('pop', c0 + 1.2 + i * .05, .25, .9 + .04 * i)
for i in range(9): put('drop', wd('C', 'sudor') - .55 + i * .09 + .5, .22, .9 + (i % 3) * .15)
put('spark', wd('C', 'sudor') + .5, .35); put('pop', wd('C', 'comes') - .2, .55, .8); put('pop', wd('C', 'hormonas') - .2, .55, 1.0)
put('hiss', wd('C', 'mezcla') - .2, .5); put('spark', wd('C', 'mezcla'), .4, 1.2)
# 4 · nariz
n4 = wd('D', '400')
for i in range(26): put('tick', n4 - .2 + i * .045, .18, 1.6 + (i % 4) * .15)
put('chime', n4 + 1.2, .35, .8); put('whoosh', wd('D', 'androstenona') - .4, .45, .9); put('pop', wd('D', 'androstenona') + .1, .6, .8)
put('pop', wd('D', 'dulce') - .1, .55, 1.1); put('drop', wd('D', 'fuerte') - .1, .55, .7); put('chime', wd('D', 'misma') - .1, .5, 1.0)
# 5 · clima
put('whoosh', wd('E', 'cálidos') - .1, .4, .8); put('spark', wd('E', 'cálidos') + .2, .35, .8)
put('whoosh', wd('E', 'fuerte') - .3, .45, 1.1); put('hiss', wd('E', 'evapora') + .1, .4, .9)
pe = wd('E', 'por')
for i in range(4): put('pop', pe + .05 + i * .22 - .1, .5, .9 + i * .1)
put('chime', wd('E', 'solo') - .1, .5, 1.0)
# 6 · truco y cierre
ho = wd('F', 'hora')
for i in range(14): put('tick', ho - .4 + i * .09, .35, 1.0)
put('pop', ho, .55, .8); put('whoosh', wd('F', 'galería') - .3, .45, 1.0)
put('pop', wd('F', 'galería'), .5, .9); put('pop', wd('F', 'g135') - .1, .55, 1.0); put('pop', wd('F', 'g136') - .1, .55, 1.1); put('pop', wd('F', 'escríbenos') + .1, .55, .9)
put('pop', wd('F', 'mándaselo') - .1, .55, .85); put('chime', wd('F', 'igual') + .35, .6, 1.0); put('spark', wd('F', 'igual') + .5, .4)
L = np.tanh(L * 1.3); L *= .85 / max(1e-6, np.abs(L).max()); L = L[:int(TT['end'] * SR)]
w = wave.open(OUT, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((L * 32767).astype('<i2').tobytes()); w.close()
