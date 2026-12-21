# IX Obudowy grzejników · IX AI Software

Aplikacja do projektowania ażurowych obudów grzejników (rama MDF 18 mm, panele sklejka 6 mm, cięcie laserem).
Wzory, widoki 1:1 i 3D, obliczenia mocy grzejnika i zapotrzebowania na ciepło, eksport SVG do lasera, język PL / DE.

## Instalacja na iPadzie
1. Otwórz w **Safari**: `https://ixdesignhh-design.github.io/ix-heizung-app/`
2. **Udostępnij** → **Do ekranu początkowego**.
3. Uruchamiaj zawsze z ikony – pełny ekran, działa też bez internetu (po pierwszym otwarciu).

Projekty zapisują się na urządzeniu. Między urządzeniami przenosi się je kodem (karta „Projekt”).

## Struktura
- `index.html` – gotowa aplikacja (jeden plik, generowany – nie edytuj ręcznie)
- `src/` – źródła (`index.html` + moduły JS)
- `build.py` – składa `src/` w `index.html` i podbija wersję pamięci offline w `sw.js`
- `sw.js`, `manifest.webmanifest`, `icon-*.png` – instalacja jako aplikacja i praca offline

## Zmiany
```
python3 build.py
git add -A && git commit -m "opis zmiany" && git push
```
iPad pobierze nową wersję przy następnym uruchomieniu z internetem.

© IX AI Software
