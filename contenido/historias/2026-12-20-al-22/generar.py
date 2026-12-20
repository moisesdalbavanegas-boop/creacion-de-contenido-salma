import sys
JS=open('mascota/svg/salmita.js',encoding='utf-8').read()
FONT='<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">'
BASE='*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;font-family:Poppins;position:relative}'
def page(css, body, expr, pos, halo='false'):
    return f'''<!doctype html><html><head><meta charset="utf-8">{FONT}<style>{BASE}{css}
#m{{position:absolute;{pos}}}</style></head><body>{body}<div id="m"></div>
<script>{JS}
document.getElementById('m').innerHTML=salmita('{expr}',{{halo:{'true' if False else 'false'}}});</script></body></html>'''

h1=page('''body{background:#FAF0DE;color:#7A1E2C}
.tag{position:absolute;top:150px;width:100%;text-align:center;letter-spacing:10px;font-weight:700;font-size:28px;color:#B9803F}
h1{position:absolute;top:210px;left:80px;right:80px;font-family:'Playfair Display';font-weight:900;font-size:96px;line-height:1.05;text-align:center}
.esc{position:absolute;top:560px;left:110px;right:110px}
.fila{display:flex;justify-content:space-between;align-items:center;background:#fff;border:3px solid #D9A35E;border-radius:28px;padding:26px 40px;margin-bottom:26px;box-shadow:0 8px 0 #F3D6A0}
.fila b{font-family:'Playfair Display';font-size:62px;color:#7A1E2C}.fila span{font-size:32px;color:#0B0806;text-align:right;line-height:1.25}
.cta{position:absolute;bottom:170px;left:0;right:0;text-align:center;font-size:36px;color:#0B0806;line-height:1.45}
.cta b{color:#7A1E2C}''',
'''<div class="tag">REGALOS PA' CADA BOLSILLO</div>
<h1>¿Cuánto quieres gastar en el regalo?</h1>
<div class="esc">
<div class="fila"><b>$6.000</b><span>perfumes pa'l<br>amigo secreto</span></div>
<div class="fila"><b>$25.000</b><span>Kit Aguinaldo<br>de Novena</span></div>
<div class="fila"><b>$45.000</b><span>Kit Pareja:<br>uno pa' él, uno pa' ella</span></div>
<div class="fila"><b>$200.000</b><span>Kit Nochebuena<br>con original</span></div>
</div>
<div class="cta">Dinos tu presupuesto y lo escogemos juntos<br><b>WhatsApp 315 835 5822 · Galería Popular G135-G136</b></div>''',
'feliz','width:260px;right:40px;top:1290px;transform:rotate(8deg)')

h2=page('''body{background:radial-gradient(ellipse at 50% 35%,#9a2a3a 0%,#7A1E2C 45%,#3d0c15 100%);color:#FAF0DE}
.num{position:absolute;top:120px;width:100%;text-align:center;font-family:'Playfair Display';font-weight:900;font-size:470px;line-height:1;color:#F3D6A0;text-shadow:0 14px 0 rgba(0,0,0,.25)}
.dias{position:absolute;top:700px;width:100%;text-align:center;letter-spacing:14px;font-weight:700;font-size:40px;color:#D9A35E}
h1{position:absolute;top:790px;left:90px;right:90px;text-align:center;font-family:'Playfair Display';font-size:84px;line-height:1.1}
h1 i{color:#F3D6A0}
.txt{position:absolute;top:1130px;left:120px;right:120px;text-align:center;font-size:38px;line-height:1.5}
.btn{position:absolute;bottom:230px;left:50%;transform:translateX(-50%);white-space:nowrap;background:#F3D6A0;color:#7A1E2C;border-radius:80px;padding:28px 56px;font-weight:700;font-size:40px}
.pie{position:absolute;bottom:140px;width:100%;text-align:center;font-size:28px;letter-spacing:3px;color:#F3D6A0}''',
'''<div class="num">3</div><div class="dias">DÍAS PA' NOCHEBUENA</div>
<h1>¿Y todavía no tienes el <i>regalo</i>?</h1>
<div class="txt">Tranquilo, mi vida: ven, huele y te llevas un kit listo pa' regalar desde $25.000.</div>
<div class="btn">Escríbenos: 315 835 5822</div>
<div class="pie">GALERÍA POPULAR · LOCALES G135 Y G136</div>''',
'sorprendida','width:230px;left:30px;top:1380px;transform:rotate(-10deg)')

h3=page('''body{background:#0B0806;color:#FAF0DE}
.marco{position:absolute;inset:46px;border:3px dashed #D9A35E;border-radius:40px}
.chat{position:absolute;top:200px;left:110px;right:110px}
.b{background:#1f1712;border-radius:36px 36px 36px 8px;padding:34px 40px;font-size:44px;line-height:1.35;margin-bottom:30px;max-width:780px}
.b.yo{background:#D9A35E;color:#0B0806;border-radius:36px 36px 8px 36px;margin-left:auto;font-weight:600}
.hora{font-size:24px;opacity:.6;margin-top:8px}
h1{position:absolute;top:940px;left:90px;right:90px;text-align:center;font-family:'Playfair Display';font-size:78px;line-height:1.12}
h1 i{color:#D9A35E}
.cta{position:absolute;bottom:150px;left:0;right:0;text-align:center;font-size:30px;line-height:1.5;color:#F3D6A0}.cta b{display:block;font-size:64px;color:#D9A35E;font-family:'Playfair Display';margin-bottom:24px}''',
'''<div class="marco"></div>
<div class="chat">
<div class="b">¿Ya compraste el regalo pa'l 24? 🎁<div class="hora">8:14 p. m.</div></div>
<div class="b yo">Ajá… todavía no 😅<div class="hora">8:15 p. m.</div></div>
<div class="b">Mi vida, ¡pa' la Galería! Hay perfumes desde $6.000<div class="hora">8:15 p. m.</div></div>
</div>
<h1>¿Quién de tu combo deja el regalo <i>pa'l 24</i>?</h1>
<div class="cta"><b>Mándaselo 👀</b>Salma Perfum · Galería Popular G135-G136 · 315 835 5822</div>''',
'guiño','width:260px;left:410px;top:1220px')
for n,h in [('1',h1),('2',h2),('3',h3)]:
    open(f'/tmp/hist/h{n}.html','w',encoding='utf-8').write(h)
