JS=open('/home/user/creacion-de-contenido-salma/mascota/svg/salmita.js',encoding='utf-8').read()
FONT='<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">'
BASE='*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;font-family:Poppins;position:relative}#m{position:absolute}'
def page(css,body,expr,pos):
    return f'<!doctype html><html><head><meta charset="utf-8">{FONT}<style>{BASE}{css}#m{{{pos}}}</style></head><body>{body}<div id="m"></div><script>{JS}\ndocument.getElementById("m").innerHTML=salmita("{expr}",{{halo:false}});</script></body></html>'

# SÁBADO 26: crema + vino, volvimos
sab=page('''body{background:#FAF0DE;color:#7A1E2C}
.marco{position:absolute;inset:46px;border:3px solid #D9A35E;border-radius:44px}
.tag{position:absolute;top:170px;width:100%;text-align:center;letter-spacing:10px;font-weight:700;font-size:30px;color:#B9803F}
h1{position:absolute;top:250px;left:70px;right:70px;text-align:center;font-family:'Playfair Display';font-weight:900;font-size:150px;line-height:1}
h1 i{color:#B9803F}
.hora{position:absolute;top:560px;left:110px;right:110px;background:#fff;border:3px solid #D9A35E;border-radius:36px;padding:44px 30px;text-align:center;box-shadow:0 10px 0 #F3D6A0}
.hora small{display:block;letter-spacing:6px;font-weight:700;font-size:28px;color:#B9803F;margin-bottom:10px}
.hora b{font-family:'Playfair Display';font-size:84px;color:#7A1E2C}
.txt{position:absolute;top:900px;left:100px;right:100px;text-align:center;font-size:42px;line-height:1.5;color:#0B0806}
.txt b{color:#7A1E2C}
.pie{position:absolute;bottom:130px;width:100%;text-align:center;font-size:28px;letter-spacing:3px;color:#7A1E2C}''',
'''<div class="marco"></div><div class="tag">SÁBADO 26 DE DICIEMBRE</div>
<h1>¡Ya <i>volvimos!</i></h1>
<div class="hora"><small>HOY TE ATENDEMOS</small><b>8 a. m. a 6 p. m.</b></div>
<div class="txt">Pasa por tu perfume o <b>escríbenos al<br>WhatsApp 315 835 5822</b></div>
<div class="pie">GALERÍA POPULAR · LOCALES G135 Y G136</div>''','celebrando','width:300px;left:390px;top:1250px;width:300px')

# DOMINGO 27: vino intenso, ¿qué perfume estrenas el 31?
dom=page('''body{background:radial-gradient(ellipse at 50% 30%,#9a2a3a 0%,#7A1E2C 50%,#3d0c15 100%);color:#FAF0DE}
.tag{position:absolute;top:150px;width:100%;text-align:center;letter-spacing:10px;font-weight:700;font-size:30px;color:#D9A35E}
h1{position:absolute;top:230px;left:70px;right:70px;text-align:center;font-family:'Playfair Display';font-weight:900;font-size:104px;line-height:1.05}
h1 i{color:#F3D6A0}
.op{position:absolute;top:620px;left:110px;right:110px}
.o{display:flex;align-items:center;gap:30px;background:#FAF0DE;color:#7A1E2C;border-radius:30px;padding:26px 36px;margin-bottom:24px;box-shadow:0 8px 0 #D9A35E}
.o em{font-style:normal;font-size:66px}.o b{font-family:'Playfair Display';font-size:56px;display:block}.o span{font-size:30px;color:#0B0806}
.txt{position:absolute;top:1580px;left:100px;right:100px;text-align:center;font-size:38px;line-height:1.5}
.txt b{color:#F3D6A0}
.pie{position:absolute;bottom:110px;width:100%;text-align:center;font-size:28px;letter-spacing:3px;color:#F3D6A0}''',
'''<div class="tag">ESTRENA EL 31</div>
<h1>¿Qué aroma estrenas <i>este 31</i>?</h1>
<div class="op">
<div class="o"><em>🍫</em><div><b>Dulce</b><span>vainilla, chocolate, caramelo</span></div></div>
<div class="o"><em>🌊</em><div><b>Fresco</b><span>cítricos y mar pa' amanecer 1 de enero</span></div></div>
<div class="o"><em>🌲</em><div><b>Amaderado</b><span>elegante pa' la cena</span></div></div>
<div class="o"><em>🌸</em><div><b>Floral</b><span>suave y con estilo</span></div></div>
</div>
<div class="txt">Respóndenos con tu favorito y <b>te recomendamos uno</b><br>WhatsApp 315 835 5822</div>
<div class="pie">GALERÍA POPULAR · LOCALES G135 Y G136</div>''','emocionada','width:240px;right:50px;top:150px;transform:rotate(8deg);display:none')

# LUNES 28: dorado + negro, te regalaron plata
lun=page('''body{background:#D9A35E;color:#0B0806}
.marco{position:absolute;inset:46px;border:3px solid #0B0806;border-radius:44px}
.tag{position:absolute;top:170px;width:100%;text-align:center;letter-spacing:10px;font-weight:700;font-size:30px}
h1{position:absolute;top:250px;left:70px;right:70px;text-align:center;font-family:'Playfair Display';font-weight:900;font-size:112px;line-height:1.03}
h1 i{color:#7A1E2C}
.pre{position:absolute;top:760px;left:110px;right:110px;background:#0B0806;color:#F3D6A0;border-radius:40px;padding:50px 30px;text-align:center;box-shadow:0 12px 0 #7A1E2C}
.pre small{display:block;letter-spacing:6px;font-weight:700;font-size:28px;margin-bottom:10px}
.pre b{font-family:'Playfair Display';font-size:96px;line-height:1.05;display:block}
.txt{position:absolute;top:1220px;left:100px;right:100px;text-align:center;font-size:42px;line-height:1.5}
.txt b{color:#7A1E2C}
.pie{position:absolute;bottom:130px;width:100%;text-align:center;font-size:28px;letter-spacing:3px}''',
'''<div class="marco"></div><div class="tag">LUNES 28 DE DICIEMBRE</div>
<h1>¿Te regalaron plata? <i>Ya sabes</i> en qué gastarla 💸</h1>
<div class="pre"><small>PERFUMES DESDE</small><b>$6.000</b><small style="margin-top:14px">HASTA</small><b>$50.000</b></div>
<div class="txt">Estrena aroma con tu platica.<br><b>WhatsApp 315 835 5822</b></div>
<div class="pie">GALERÍA POPULAR · LOCALES G135 Y G136</div>''','guiño','width:260px;left:410px;top:1380px;transform:rotate(6deg)')

for n,h in [('sab',sab),('dom',dom),('lun',lun)]:
    open(n+'.html','w',encoding='utf-8').write(h)
