import base64
JS=open('mascota/svg/salmita.js',encoding='utf-8').read()
shot=base64.b64encode(open('/tmp/hist/chat.png','rb').read()).decode()
eye=base64.b64encode(open('/tmp/emoji/1f440.png','rb').read()).decode()
html=f'''<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,900;1,700&family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">
<style>*{{margin:0;box-sizing:border-box}}body{{width:1080px;height:1920px;overflow:hidden;position:relative;font-family:Poppins;color:#FAF0DE;
background:radial-gradient(ellipse at 50% 45%,#22301f 0%,#0B0806 62%)}}
.tag{{position:absolute;top:120px;width:100%;text-align:center;letter-spacing:9px;font-weight:700;font-size:28px;color:#25D366}}
h1{{position:absolute;top:175px;left:70px;right:70px;text-align:center;font-family:'Playfair Display';font-weight:900;font-size:82px;line-height:1.08}}
h1 i{{color:#D9A35E;font-style:italic}}
.phone{{position:absolute;top:470px;left:50%;width:560px;height:996px;transform:translateX(-50%) rotate(-4deg);border-radius:64px;background:#111;padding:16px;
box-shadow:0 40px 80px rgba(0,0,0,.6),0 0 0 3px #D9A35E}}
.phone img{{width:100%;height:100%;border-radius:50px;display:block}}
.notch{{position:absolute;top:30px;left:50%;transform:translateX(-50%);width:150px;height:36px;border-radius:20px;background:#111}}
.e{{width:1.1em;vertical-align:-0.18em}}
.btn{{position:absolute;bottom:250px;left:50%;transform:translateX(-50%);white-space:nowrap;background:#25D366;color:#fff;border-radius:80px;padding:24px 60px;font-weight:700;font-size:46px}}
.pie{{position:absolute;bottom:150px;width:100%;text-align:center;font-size:28px;letter-spacing:2px;color:#F3D6A0}}
#m{{position:absolute;width:230px;right:40px;top:1240px;transform:rotate(10deg)}}
</style></head><body>
<div class="tag">ESTE CHAT LO TIENES CON ALGUIEN</div>
<h1>¿Quién de tu combo deja el regalo <i>pa'l 24</i>? <img class="e" src="data:image/png;base64,{eye}"></h1>
<div class="phone"><img src="data:image/png;base64,{shot}"><div class="notch"></div></div>
<div id="m"></div>
<div class="btn">Mándaselo ➜</div>
<div class="pie">SALMA PERFUM · GALERÍA POPULAR G135-G136 · 315 835 5822</div>
<script>{JS}
document.getElementById('m').innerHTML=salmita('guiño',{{halo:false}});</script></body></html>'''
open('/tmp/hist/h3.html','w',encoding='utf-8').write(html)
