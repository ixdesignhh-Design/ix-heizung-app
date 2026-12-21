#!/usr/bin/env python3
"""Buduje index.html (jeden plik, działa offline) z plików w src/.
Użycie:  python3 build.py
Po każdej zmianie w src/ uruchom ponownie i wyślij zmiany na GitHub."""
import re, pathlib, datetime
R = pathlib.Path(__file__).resolve().parent
S = R / 'src'
html = (S / 'index.html').read_text(encoding='utf-8')
html = re.sub(r'<script src="([a-z0-9]+\.js)"></script>',
              lambda m: '<script>\n' + (S / m.group(1)).read_text(encoding='utf-8').replace('</script', '<\\/script') + '\n</script>', html)
head = '''<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="IX Obudowy">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="theme-color" content="#e4e6eb" media="(prefers-color-scheme: light)">\n<meta name="theme-color" content="#1f2127" media="(prefers-color-scheme: dark)">
<link rel="apple-touch-icon" href="icon-180.png">
<link rel="manifest" href="manifest.webmanifest">'''
vp = '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">'
assert vp in html
html = html.replace(vp, vp + '\n' + head, 1)
sw = "<script>if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')){window.addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').catch(()=>{})});}</script>\n"
i = html.rindex('</body>'); html = html[:i] + sw + html[i:]
(R / 'index.html').write_text(html, encoding='utf-8')
# nowa wersja pamięci podręcznej -> iPad pobierze aktualizację
v = datetime.datetime.now(datetime.timezone.utc).strftime('%Y%m%d%H%M')
swp = R / 'sw.js'
swp.write_text(re.sub(r"const C='ix-obudowy-[^']*'", f"const C='ix-obudowy-{v}'", swp.read_text(encoding='utf-8')), encoding='utf-8')
print('index.html', len(html), 'B · cache', v)
