#!/usr/bin/env python3
"""Baut den Theorie-Trainer:
   index.html  – eine Datei (Claude-Artefakt)
   strato/     – Website für normales Webhosting (Skripte als Dateien, lokale Schriften, Offline-Cache)
Design (CSS) und Verkehrszeichen-Grafiken kommen aus ../verkehrszeichen/index.html."""
import json, re, hashlib, shutil, pathlib
here = pathlib.Path(__file__).parent
vz = (here.parent / 'verkehrszeichen' / 'index.html').read_text(encoding='utf-8')
src = here / 'src'

# --- CSS übernehmen und grün einfärben ---
css = re.search(r'<style>(.*?)</style>', vz, re.S).group(1)
for a, b in [('--blue:#0057a8', '--blue:#0a7a3d'), ('--blue2:light-dark(#004587,#0a3c73)', '--blue2:light-dark(#086332,#0b4a28)'),
             ('#dce8f6', '#d8f0e0'), ('#cfe0f3', '#cdebd8')]:
    assert a in css, a
    css = css.replace(a, b)
css += (src / 'extra.css').read_text(encoding='utf-8')
stackjs = re.search(r'<script>(new MutationObserver.*?)</script>', vz, re.S).group(1)

# --- nur benötigte Verkehrszeichen-Grafiken ---
off_all = json.loads(re.search(r'const OFF=(\{.*?\});\n', vz, re.S).group(1).replace('<\\/', '</'))
fr = (src / 'fragen.js').read_text(encoding='utf-8')
need = set(re.findall(r"'vz:([0-9.-]+)'", fr)) | set(re.findall(r"[SNEW]:'([0-9.]+)'", fr))
missing = need - set(off_all)
assert not missing, missing
off = {k: off_all[k] for k in sorted(need)}
offjs = 'const OFF=' + json.dumps(off, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/') + ';\n'

def js(vzlink):
    return (offjs + f'const VZ_LINK={json.dumps(vzlink)};\n' + fr + '\n' +
            (src / 'lernbuch.js').read_text(encoding='utf-8') + '\n' + (src / 'app.js').read_text(encoding='utf-8'))

ICON = ('<svg viewBox="0 0 100 100"><rect x="8" y="8" width="84" height="84" rx="16" fill="#fff"/>'
        '<path d="M30 30h40M30 50h40M30 70h24" stroke="#0a7a3d" stroke-width="9" stroke-linecap="round"/></svg>')

def page(head_extra, body_scripts):
    return f'''<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Theorie-Trainer Klasse B</title>
{head_extra}
<style>{css}</style>
</head>
<body>
<header><div class="wrap">
<button class="brand" data-go="start" aria-label="Startseite">{ICON}Theorie-Trainer</button>
<nav id="nav"></nav>
<div class="who" id="who"></div>
</div></header>
<main id="app"><div class="wrap"><p>Lädt …</p></div></main>
<div id="modal"></div>
{body_scripts}
</body>
</html>
'''

# --- 1) Eine Datei für das Claude-Artefakt ---
art = page('<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=Barlow:wght@400;500;600;700&display=swap">',
           f'<script>{stackjs}</script>\n<script>\n{js("https://claude.ai/artifact/JoDzxmjpr5TnGQDcfJD9Zr")}</script>')
(here / 'index.html').write_text(art, encoding='utf-8')

# --- 2) Website für Webhosting (Strato) ---
out = here / 'strato'
out.mkdir(exist_ok=True)
vs = here.parent / 'verkehrszeichen' / 'strato'
shutil.copytree(vs / 'fonts', out / 'fonts', dirs_exist_ok=True)
shutil.copy(vs / 'fonts.css', out / 'fonts.css')
shutil.copy(vs / '.htaccess', out / '.htaccess')
(out / 'app1.js').write_text(stackjs, encoding='utf-8')
app2 = js('../Schilder/') + "\nif('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});\n"
(out / 'app2.js').write_text(app2, encoding='utf-8')
html = page('<link rel="stylesheet" href="fonts.css">\n<link rel="manifest" href="manifest.webmanifest">\n<link rel="icon" href="icon-192.png" type="image/png">\n'
            '<link rel="apple-touch-icon" href="apple-touch-icon.png">\n<meta name="theme-color" content="#0a7a3d">\n<meta name="mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-capable" content="yes">',
            '<script src="app1.js"></script>\n<script src="app2.js"></script>')
assert '<script>' not in html and 'googleapis' not in html
(out / 'index.html').write_text(html, encoding='utf-8')
(out / 'manifest.webmanifest').write_text(json.dumps({
    "name": "Theorie-Trainer Klasse B", "short_name": "Theorie", "lang": "de",
    "description": "Übungsfragen, Lernbuch und Prüfungssimulation für die Theorieprüfung Klasse B",
    "start_url": "./", "scope": "./", "display": "standalone", "background_color": "#ffffff", "theme_color": "#0a7a3d",
    "icons": [{"src": "icon-192.png", "sizes": "192x192", "type": "image/png"},
              {"src": "icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any maskable"}]},
    ensure_ascii=False, indent=2), encoding='utf-8')
files = ['./', 'index.html', 'app1.js', 'app2.js', 'fonts.css', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png',
         'apple-touch-icon.png'] + ['fonts/' + f.name for f in sorted((out / 'fonts').glob('*.woff2'))]
ver = hashlib.md5((html + app2).encode()).hexdigest()[:8]
(out / 'sw.js').write_text(f"""// Offline-Cache: die App funktioniert nach dem ersten Aufruf auch ohne Internet
const C='th-{ver}',F={json.dumps(files)};
self.addEventListener('install',e=>{{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))}});
self.addEventListener('activate',e=>{{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))}});
self.addEventListener('fetch',e=>{{if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}}).catch(()=>caches.match(e.request,{{ignoreSearch:true}})))}});
""", encoding='utf-8')
print('ok', len(art), 'Zeichen:', len(off))
