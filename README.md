# IX Obudowy grzejników · IX Design

Aplikacja do projektowania ażurowych obudów grzejników (rama MDF 18 mm, panele sklejka 6 mm, cięcie laserem).
Wzory, widoki 1:1 i 3D, obliczenia mocy grzejnika i zapotrzebowania na ciepło, eksport SVG do lasera, język PL / DE.

## Instalacja na iPadzie
1. Otwórz w **Safari**: `https://ixdesignhh-design.github.io/ix-heizung-app/`
2. **Udostępnij** → **Do ekranu początkowego**.
3. Uruchamiaj zawsze z ikony – pełny ekran, działa też bez internetu (po pierwszym otwarciu).

Projekty zapisują się na urządzeniu. Między urządzeniami przenosi się je kodem (karta „Projekt”).

## Wygląd
IX Design System 1.0 (jak IX Wall Studio Pro): neumorfizm, akcent pomarańcz IX, Manrope, motyw jasny/ciemny (przycisk z księżycem), ciche dźwięki kliknięć (przycisk z głośnikiem). Menu kroków po lewej, panel „Krok X z 8” z przyciskiem „Dalej”, scena po prawej. Warstwa stylu jest na końcu stylów w `src/index.html`, dźwięki i motyw w `src/ixui.js`, kroki w `src/ixglue.js`.

## Nowości (grudzień 2026)
- Widoki 3D na WebGL (three.js, `three.min.js`): prawdziwa grubość płyt i wycięć wzoru, parapety z zamkniętymi końcami i kratkami, cienie, jeden wspólny renderer (mniej pamięci na iPadzie).
- Realistyczne wykończenia (`src/mat.js`): biel i kość słoniowa (satyna), grafit, antracyt struktura, szałwia, granat, dąb, orzech, mosiądz szczotkowany.
- Cofnij / ponów, autozapis także przy zamknięciu aplikacji; po awarii start w widoku 2D.
- Karta „Oferta”: wycena, lista cięcia MDF i parapetów, płyty do lasera z liczbą arkuszy i czasem cięcia, oferta dla klienta do druku / PDF.

- Okna w 3D: ościeża w grubości muru, ramy, skrzydła, listwy przyszybowe, szkło z odbiciami, mosiężne klamki.
- Widok za oknem: panorama ogrodu (`widok.jpg`) z mapą głębi (`widok_glebia.png`) – w 3D ogród ma prawdziwą głębię i perspektywa zmienia się przy obracaniu. Pory roku: wiosna, lato, jesień, zima, wieczór. Własne zdjęcie można wgrać w karcie „Wygląd”.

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

© IX Design
