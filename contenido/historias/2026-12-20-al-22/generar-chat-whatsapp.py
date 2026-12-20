JS=open('mascota/svg/salmita.js',encoding='utf-8').read()
msgs=[('in','Mija, ¿ya compraste el regalo del amigo secreto? 🎁','8:14 p. m.'),
('out','Ajá… todavía no 😅 y ya casi es el 24, no sé qué darle 😩','8:15 p. m.'),
('in','Eche, vamos pa\' la Galería Popular, donde Salma Perfum','8:16 p. m.'),
('in','Hay perfumes desde $6.000 y kits desde $25.000 🙌','8:16 p. m.'),
('in','Locales G135 y G136. O les escribes al 315 835 5822','8:17 p. m.'),
('out','Listo, mañana vamos 🙏💚','8:18 p. m.')]
tick='<svg width="34" height="22" viewBox="0 0 16 11"><path d="M11.1 0.6 4.9 7.4 2.3 4.9 1.3 5.9 4.9 9.4 12.1 1.6zM15 0.6 8.8 7.4 8.1 6.7 7.1 7.7 8.8 9.4 16 1.6z" fill="#53BDEB"/></svg>'
b=''
prev=None
for k,t,h in msgs:
    first=prev!=k; prev=k
    b+=f'<div class="m {k}{" f" if first else ""}"><span class="t">{t}</span><span class="h">{h}{" "+tick if k=="out" else ""}</span></div>'
html=f'''<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500&family=Playfair+Display:wght@700;900&display=swap" rel="stylesheet">
<style>*{{margin:0;box-sizing:border-box}}body{{width:1080px;height:1920px;overflow:hidden;font-family:Roboto,sans-serif;position:relative;background:#EFEAE2}}
.bg{{position:absolute;inset:0;opacity:.06;background-image:radial-gradient(#000 2px,transparent 2px),radial-gradient(#000 2px,transparent 2px);background-size:60px 60px;background-position:0 0,30px 30px}}
.top{{position:absolute;top:0;left:0;right:0;height:250px;background:#008069;color:#fff;display:flex;align-items:flex-end;padding:0 36px 34px;gap:26px}}
.top .ar{{font-size:54px;margin-bottom:14px}}
.av{{width:110px;height:110px;border-radius:50%;background:#F3D6A0;display:flex;align-items:center;justify-content:center;font-size:58px}}
.nm{{font-size:46px;font-weight:500}}.st{{font-size:30px;opacity:.85;margin-top:4px}}
.ic{{margin-left:auto;display:flex;gap:56px;align-items:center;margin-bottom:26px}}
.e{{width:1.15em;height:1.15em;vertical-align:-0.2em}}
.chat{{position:absolute;top:290px;left:34px;right:34px;display:flex;flex-direction:column}}
.dia{{align-self:center;background:#fff;color:#54656F;font-size:28px;padding:10px 26px;border-radius:14px;margin-bottom:24px;box-shadow:0 1px 1px rgba(0,0,0,.1)}}
.m{{max-width:800px;padding:16px 22px 12px;border-radius:18px;font-size:40px;line-height:1.3;color:#111B21;margin-top:8px;box-shadow:0 1px 1px rgba(0,0,0,.13);display:flex;flex-wrap:wrap;align-items:flex-end;gap:0 18px}}
.m.f{{margin-top:22px}}
.in{{background:#fff;align-self:flex-start}}.out{{background:#D9FDD3;align-self:flex-end}}
.in.f{{border-top-left-radius:0}}.out.f{{border-top-right-radius:0}}
.h{{font-size:24px;color:#667781;margin-left:auto;display:flex;align-items:center;gap:6px;white-space:nowrap}}
.bar{{position:absolute;bottom:0;left:0;right:0;height:150px;background:#F0F2F5;display:flex;align-items:center;padding:0 26px;gap:22px}}
.inp{{flex:1;height:96px;background:#fff;border-radius:48px;display:flex;align-items:center;padding:0 36px;font-size:36px;color:#8696A0}}
.mic{{width:96px;height:96px;border-radius:50%;background:#00A884;display:flex;align-items:center;justify-content:center;font-size:44px}}
.over{{position:absolute;bottom:190px;left:150px;right:50px;text-align:center}}
.over .q{{display:inline;background:#0B0806;color:#FAF0DE;font-family:'Playfair Display';font-weight:900;font-size:58px;line-height:1.5;padding:6px 22px;-webkit-box-decoration-break:clone;box-decoration-break:clone;border-radius:14px}}
.over .q i{{color:#D9A35E;font-style:normal}}
.over .s{{margin-top:34px;display:inline-block;background:#25D366;color:#fff;font-weight:500;font-size:44px;padding:16px 40px;border-radius:50px}}
#m{{position:absolute;width:170px;left:40px;bottom:330px;transform:rotate(-10deg)}}
</style></head><body><div class="bg"></div>
<div class="top"><span class="ar">←</span><div class="av">🎄</div><div><div class="nm">Mayra 🎄</div><div class="st">en línea</div></div><div class="ic"><svg width="56" height="40" viewBox="0 0 24 16"><path fill="#fff" d="M2 1h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2zm16 4 6-4v14l-6-4z"/></svg><svg width="44" height="44" viewBox="0 0 24 24"><path fill="#fff" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg><span style="font-size:50px">⋮</span></div></div>
<div class="chat"><div class="dia">HOY</div>{b}</div>
<div class="over"><span class="q">¿Quién de tu combo deja el regalo <i>pa'l 24</i>? 👀</span><br><span class="s">Mándaselo ➜</span></div>
<div id="m"></div>
<div class="bar"><div class="inp">😊 &nbsp;Mensaje</div><div class="mic"><svg width="40" height="48" viewBox="0 0 20 24"><rect x="6" y="1" width="8" height="14" rx="4" fill="#fff"/><path d="M3 11a7 7 0 0 0 14 0M10 18v4" stroke="#fff" stroke-width="2" fill="none"/></svg></div></div>
<script>{JS}
document.getElementById('m').innerHTML=salmita('guiño',{{halo:false}});</script></body></html>'''
import base64,re
EM={'🎁':'1f381','😅':'1f605','😩':'1f629','🙌':'1f64c','🙏':'1f64f','💚':'1f49a','👀':'1f440','🎄':'1f384','😊':'1f60a'}
for ch,c in EM.items():
    d=base64.b64encode(open(f'/tmp/emoji/{c}.png','rb').read()).decode()
    html=html.replace(ch,f'<img class="e" src="data:image/png;base64,{d}">')
open('/tmp/hist/h3.html','w',encoding='utf-8').write(html)
