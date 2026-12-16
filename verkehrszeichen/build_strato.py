#!/usr/bin/env python3
"""Erzeugt aus index.html die eigenständige Website im Ordner strato/ (für normales Webhosting, z. B. Strato)."""
import pathlib,re,hashlib
here=pathlib.Path(__file__).parent
h=(here/'index.html').read_text(encoding='utf-8')
# Google Fonts -> lokale Schriften (DSGVO), App-Einbindung
h=h.replace('<link rel="preconnect" href="https://fonts.googleapis.com">\n','')
h=re.sub(r'<link rel="stylesheet" href="https://fonts.googleapis.com[^>]*>',
  '<link rel="stylesheet" href="fonts.css">\n<link rel="manifest" href="manifest.webmanifest">\n'
  '<link rel="icon" href="icon-192.png" type="image/png">\n<link rel="apple-touch-icon" href="apple-touch-icon.png">\n'
  '<meta name="theme-color" content="#0057a8">\n<meta name="apple-mobile-web-app-capable" content="yes">\n'
  '<meta name="mobile-web-app-capable" content="yes">',h)
h=re.sub(r'<meta name="claude:search"[^>]*>\n','',h)
h=re.sub(r'<meta name="claude:search"[^>]*>','',h)
assert 'googleapis' not in h
# Online-Rangliste gibt es nur im Claude-Artefakt; hier Offline-Cache registrieren
h=h.replace('initOnline();',"initOnline();\nif('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});",1)
out=here/'strato';out.mkdir(exist_ok=True)
# Inline-Skripte in eigene Dateien auslagern: viele Webhoster (auch dieser) senden
# "Content-Security-Policy: script-src 'self'", die Skripte direkt im HTML blockiert.
js=[]
def ext(m):
    js.append(m.group(1)); name=f'app{len(js)}.js'
    (out/name).write_text(m.group(1),encoding='utf-8'); return f'<script src="{name}"></script>'
h=re.sub(r'<script>(.*?)</script>',ext,h,flags=re.S)
assert '<script>' not in h
(out/'index.html').write_text(h,encoding='utf-8')
files=['./','index.html']+[f'app{i+1}.js' for i in range(len(js))]+['fonts.css','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png']+['fonts/'+f.name for f in sorted((out/'fonts').glob('*.woff2'))]
ver=hashlib.md5((h+''.join(js)).encode()).hexdigest()[:8]
(out/'sw.js').write_text(f"""// Offline-Cache: die App funktioniert nach dem ersten Aufruf auch ohne Internet
const C='vz-{ver}',F={files!r};
self.addEventListener('install',e=>{{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))}});
self.addEventListener('activate',e=>{{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))}});
self.addEventListener('fetch',e=>{{if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}}).catch(()=>caches.match(e.request,{{ignoreSearch:true}})))}});
""",encoding='utf-8')
print('ok',out,len(h))
