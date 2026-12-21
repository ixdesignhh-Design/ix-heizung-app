
{
const STYLES=[
 {id:'kamyki',name:'Kamyki',short:'organiczny',desc:'Miękkie, zaokrąglone otwory jak otoczaki w strumieniu. Spokojny wzór, który nie męczy oka.',open:66,holes:'34',time:'krótki',bridge:'12 mm',fit:'Do wnętrz jasnych i spokojnych, łączy pałacowe wnętrze z nowoczesnością. Najlepiej oddaje ciepło ze wszystkich wzorów.',make:['Sklejka brzozowa 6 mm, laser 24 W','Mostki 12 mm, panel bardzo sztywny','Pełny brzeg 10 mm wokół wzoru']},
 {id:'liscie',name:'Liście',short:'roślinny',desc:'Pnącza rosną od cokołu w górę, każde pole ma własny układ. Najbardziej dekoracyjny z wzorów.',open:60,holes:'ok. 70 liści',time:'długi',bridge:'6–8,5 mm',fit:'Do pałacowych sal ze sztukaterią i klasycznych wnętrz. Ożywia ścianę jak roślina, której nie trzeba podlewać.',make:['Łodygi 8,5 mm, gałązki 6 mm','Każdy liść połączony z łodygą, nic nie wypada','Cięcie 2–3 razy dłuższe niż kamyki']},
 {id:'krzyzyki',name:'Krzyżyki',short:'geometryczny',desc:'Krzyżyki ułożone ukośnie, jeden wchodzi w drugi. Z daleka wygląda jak tkanina.',open:50,holes:'ok. 160',time:'średni',bridge:'6,5 mm',fit:'Klasyczny, regularny wzór, który pasuje wszędzie. Dobry wybór, gdy obudowa ma być tłem, a nie ozdobą.',make:['Ramiona krzyżyków 9,5 mm','Przy brzegu bez pasków węższych niż 6 mm','Dużo otworów, tnij z air assistem']},
 {id:'deco',name:'Art deco',short:'ramki',desc:'Symetryczne ramki zamykające się wokół pełnego środka, jak schodkowe portale z lat 20. Dwa szerokie pola na obudowę.',open:23,holes:'3 na pole',time:'najkrótszy',bridge:'26 mm',fit:'Do eleganckich, stonowanych wnętrz pałacowych. Najlepiej wygląda z frezem klasycznym na ramie.',make:['Szczeliny 18 mm, szerokie pasy 26 mm','Pole A ok. 68 × 60 cm, płyta mieści się na stole 80 × 80','Najmniejszy prześwit: szczelina wentylacyjna obowiązkowa']},
 {id:'listwy',name:'Listwy',short:'prosty',desc:'Poziome szczeliny z zaokrąglonymi końcami. Najprostszy, klasyczny wzór, który pasuje wszędzie.',open:46,holes:'15 na pole',time:'najkrótszy',bridge:'15 mm',fit:'Do każdego wnętrza, gdy obudowa ma być spokojnym tłem. Dobrze wygląda z każdym frezem, najlepiej z fazką.',make:['Szczeliny 22 mm, pasy 15 mm','Proste cięcie, najmniej przypalenia','Te same listwy na bokach obudowy']},
 {id:'kwatrefolia',name:'Kwatrefolia',short:'pałacowy',desc:'Czterolistne otwory z rombami pomiędzy, motyw z gotyckich i pałacowych balustrad.',open:34,holes:'ok. 50',time:'średni',bridge:'11 mm',fit:'Do pałacu, dworu i wnętrz z boazerią. Najlepiej z profilem klasycznym na ramie.',make:['Kwatrefolie i romby w pełnych kształtach, bez przycinania przy brzegu','Mostki min. 11 mm, panel bardzo sztywny','Mniejszy prześwit: szczelina wentylacyjna obowiązkowa']},
 {id:'meander',name:'Meander',short:'pałacowy',desc:'Fryz z meandrem greckim u góry i u dołu, pomiędzy kanelury jak na kolumnie.',open:40,holes:'ok. 22',time:'krótki',bridge:'6 mm',fit:'Do wnętrz klasycystycznych i pałacowych sal. Bardzo dostojny, szczególnie w bieli i kości słoniowej.',make:['Meander jako osobne klucze, nic nie wypada','Kanelury 13 mm z zaokrąglonymi końcami','Szczeliny meandra 5 mm, mostki 6 mm']},
 {id:'rozety',name:'Rozety',short:'pałacowy',desc:'Ośmiopłatkowe rozety w rzędach, między nimi małe gwiazdki. Motyw jak ze sztukaterii sufitowej.',open:21,holes:'ok. 270',time:'długi',bridge:'6–8 mm',fit:'Do reprezentacyjnych sal pałacowych ze sztukaterią. Pasuje do rozet na suficie.',make:['Płatki 21 × 10 mm, mostki min. 6 mm','Dużo małych otworów, cięcie najdłuższe','Najmniejszy prześwit: szczelina wentylacyjna obowiązkowa']},
 {id:'luski',name:'Łuski',short:'pałacowy',desc:'Półkoliste wachlarze ułożone w łuskę, jak w rokokowych ornamentach i kutych kratach.',open:28,holes:'ok. 72',time:'średni',bridge:'9 mm',fit:'Do wnętrz rokokowych i pałacowych. Ładnie wygląda w kości słoniowej i graficie.',make:['Wachlarze w pełnych kształtach, bez przycinania przy brzegu','Mostki min. 9 mm','Mniejszy prześwit: szczelina wentylacyjna obowiązkowa']},
 {id:'kratka',name:'Kratka',short:'klasyczny',desc:'Ukośna kratka z rombowymi otworami. Ponadczasowy wzór znany z angielskich obudów.',open:50,holes:'ok. 200',time:'średni',bridge:'8 mm',fit:'Do boazerii, pałaców i klasycznych wnętrz. Pasuje praktycznie do każdego frezu.',make:['Pasy 8 mm pod kątem 45°','Romby przy brzegu przycięte, bez cienkich klinów','Najlepiej z frezem klasycznym albo fazką']},
 {id:'tecze',name:'Tęcze',short:'retro',desc:'Potrójne łuki naprzemiennie w górę i w dół. Miękki rytm w duchu art deco i lat 70.',open:36,holes:'ok. 45',time:'krótki',bridge:'6 mm',fit:'Do jasnego drewna, beżów i nowoczesnych wnętrz z nutą retro.',make:['Gładkie łuki, laser tnie je płynnie','Pasy między łukami 6 mm','Mniejszy prześwit: szczelina wentylacyjna obowiązkowa']},
 {id:'owale',name:'Owale',short:'regency',desc:'Owale nanizane na pionowe linie, w sąsiednich kolumnach przesunięte o pół. Hotelowa elegancja.',open:52,holes:'ok. 150',time:'długi',bridge:'7 mm',fit:'Do eleganckich salonów pałacowych. Dobrze wygląda w bieli i kości słoniowej.',make:['Linie 7 mm, dużo krzywych','Cięcie dłuższe niż kratka','Plik do cięcia przygotuję po wyborze wzoru']},
 {id:'kropki',name:'Kropki 3D',short:'op-art',desc:'Okrągłe otwory większe w środku i mniejsze przy brzegu. Panel wygląda, jakby się wybrzuszał.',open:30,holes:'ok. 90',time:'krótki',bridge:'6,5 mm',fit:'Mocny akcent do nowoczesnych wnętrz. Najlepiej wygląda w graficie.',make:['Większe otwory w środku dają efekt wypukłości','Mostki min. 6,5 mm','Mały prześwit: szczelina wentylacyjna obowiązkowa']},
 {id:'sceny',name:'Sceny leśne',short:'myśliwski',desc:'Każdy panel to inna scena: góry, świerki i zwierzę – jeleń, wilk, niedźwiedź albo dzik. Niebo i łąka są wycięte, sylwetki zostają w drewnie.',open:46,holes:'scena na każdym panelu',time:'długi',bridge:'od 6 mm',fit:'Do pałacu myśliwskiego, sali kominkowej i gabinetu. Kompozycja dopasowuje się do proporcji każdego pola, a duże wycięcia nieba i łąki dobrze przepuszczają ciepło.',make:['Każde pole dostaje własną scenę','Wszystkie sylwetki połączone z ramą – nic nie wypada','Najdłuższe cięcie ze wszystkich wzorów']},
 {id:'pilaster',name:'Pilaster',short:'nowoczesny',desc:'Pionowe kanelury z zaokrąglonymi końcami, jak żłobienia na kolumnie, w czystym, nowoczesnym rysunku.',open:53,holes:'ok. 20 na pole',time:'krótki',bridge:'9 mm',fit:'Do pałacu i nowoczesnych wnętrz jednocześnie: klasyczny motyw kolumny w minimalistycznej formie. Pionowe szczeliny prowadzą ciepłe powietrze prosto w górę, dlatego to najlepiej grzejący z nowych wzorów.',make:['Szczeliny 22 mm, mostki 9 mm','Co ok. 27 cm poprzeczka usztywniająca','Najprostsze cięcie: proste i łuki']},
 {id:'arkady',name:'Arkady',short:'nowoczesny',desc:'Smukłe łuki z okulusem nad każdym, jak arkady pałacowej galerii narysowane współczesną kreską.',open:64,holes:'ok. 14 na pole',time:'krótki',bridge:'8,5 mm',fit:'Do sal z wysokimi oknami: powtarza rytm okien i portali. Wysokie, pionowe otwory dobrze prowadzą ciepło.',make:['Łuki ok. 37 mm, mostki 8,5 mm','Okulus nad każdym łukiem','Przy wysokim polu dwa rzędy arkad']},
 {id:'romby',name:'Arlekin',short:'nowoczesny',desc:'Wydłużone romby w cienkiej siatce, jak wzór arlekina albo posadzka pałacowego holu.',open:59,holes:'ok. 60',time:'średni',bridge:'7,5 mm',fit:'Lekki, graficzny wzór do jasnych wnętrz. Duży prześwit, więc grzejnik pracuje prawie jak bez obudowy.',make:['Szprosy 7,5 mm pod kątem ok. 63°','Romby przy brzegu przycięte, bez cienkich klinów','Ładny w bieli i graficie']},
 {id:'fale',name:'Fale',short:'organiczny',desc:'Pionowe, falujące szczeliny jak woda albo jedwab. Nowoczesny wzór, który łagodzi klasyczne wnętrze.',open:47,holes:'ok. 12 na pole',time:'średni',bridge:'10 mm',fit:'Do wnętrz łączących zabytek z designem. Fale prowadzą powietrze w górę.',make:['Szczeliny 19,5 mm, mostki 10 mm','Poprzeczka co ok. 28 cm','Gładkie krzywe, laser tnie je płynnie']},
 {id:'heksy',name:'Plaster miodu',short:'nowoczesny',desc:'Sześciokąty rosnące ku górze: u dołu gęstsze, u góry większe otwory tam, gdzie wychodzi ciepłe powietrze.',open:42,holes:'ok. 100',time:'średni',bridge:'6–11,5 mm',fit:'Designerski akcent do pałacowych wnętrz, ładny z dębem i grafitem. Większe otwory u góry pomagają oddać ciepło.',make:['Mostki od 6 mm u góry do 11,5 mm u dołu','Pełne sześciokąty, bez przycinania przy brzegu','Dużo krótkich odcinków, cięcie średnie']}

];
const COLORS=MATS.map((m,i)=>({n:m.n,c:'url(#mc)',h:'url(#mc)',p:'url(#mp)',get sw(){return matSwatch(i)},kind:m.kind}));

const T={de:{lookC:'Farbe und Fräsung',lookF:'Rahmen, Stege und Motivgröße',lookL:'Beleuchtung',aboutS:'Über das gewählte Muster',tPom:'Raum',tW:'Muster',tL:'Aussehen',tH:'Wärme',tR:'Heizkörper',tX:'Laser',tP:'Projekt',tB:'Gebäude',v5:'Verkl. 3D',v10:'Gebäude',tPom:'Raum',tM:'Verkleidung',v9:'Grundriss',v10:'Gebäude 3D',lasK:'SVG der Kassetten (mit Steckdosen-Ausschnitten)',budN:'Daten des ganzen Gebäudes: Mauerwerk, Fenster, Etagen und Gesamtleistung. Außenwände jedes Raumes erkennt die App aus dem Grundriss.',v8:'Raum 3D',pscX:'Motivgröße – Breite (Front und Seiten)',pscY:'Motivgröße – Höhe (Front und Seiten)',tR:'Heizkörper',tB:'Gebäude',outWL:'Breite des Auslasses',outLenL:'Länge des Auslasses (zum Heizkörper)',inLenL:'Länge des Einlasses',grzN:'Daten vom Typenschild oder aus dem Herstellerkatalog. Leeres Feld = automatisch berechneter Wert (graue Vorgabe).',h1:'Heizkörperverkleidungen',sub:'Neunzehn lasergeschnittene Muster im gleichen Rahmen · Wandansicht schematisch',v1:'Wand',v2:'Nahansicht',v3:'Seite',v4:'Schnitt',vent:'Lüftungsschlitz unter der Fensterbank',f1:'Ohne',f2:'Fase',f3:'Abrundung',f4:'Klassisch',f5:'Zierfuge',
 warn:'Ohne Schlitz bleibt die warme Luft in der Verkleidung. Der Heizkörper gibt deutlich weniger Wärme ab und das Thermostat schließt das Ventil zu früh. Den Schlitz bei jedem Muster beibehalten.',
 fitH:'Passt zu',makeH:'Ausführung',dA:'A · breites Fenster',dB:'B · mittleres Fenster',dC:'C · schmales Fenster',dD:'Lüftungsschlitz',dP:'Fensterbank',dP2:'eine, durchgehend',
 dN:'Zwischen den Heizkörpern geschlossene Kassetten im gleichen Rahmen. Steckdosen in der Kassette werden nach vorne verlegt. Die Wandansicht ist schematisch und wird per Aufmaß bestätigt.',
 s1:'Offene Fläche Muster',s2:'Öffnungen pro Feld',s3:'Schneidezeit',s4:'Stege',prev:'Vorheriges Muster',next:'Nächstes Muster',fs:'Vollbild',frameL:'Rahmenbreite',tP:'Projekt',pjSave:'Projekt speichern',pjSaveB:'Speichern',pjList:'Gespeicherte Projekte',pjLoad:'Code laden',pjCodeB:'Laden',pjCodeH:'Der Kurzcode (IX-…) funktioniert in der App auf claude.ai (angemeldet). Der lange Textcode funktioniert überall, auch in der HTML-Datei ohne Internet.',pjShare:'An Kunden senden / vom Kunden erhalten',pjCopy:'Textcode kopieren',pjFile:'Projektdatei herunterladen',pjOpen:'Projektdatei laden',pjShareH:'Der Kunde öffnet die HTML-Datei, stellt Muster und Maße ein und kopiert hier den Textcode oder lädt die Projektdatei herunter und schickt sie dir, z. B. per WhatsApp. Du fügst den Code ein oder lädst die Datei und hast seine Einstellungen.',v7:'Fensterbank',outH:'Auslass in der Fensterbank',inH:'Einlass am Boden',inHL:'Höhe des Bodenschlitzes',reflL:'Reflexdämmung hinter dem Heizkörper',fansL:'12-V-Lüfter unter dem Heizkörper',lasS:'Fensterbank-SVG laden (Öffnungen + Gitter)',tW:'Muster',tL:'Aussehen',tM:'Maße',tH:'Wärme',tX:'Laser',tO:'Beschreibung',v6:'Kassette',dWin:'Fenster oben ab Boden (cm)',dCeil:'Raumhöhe (cm)',v5:'3D',ledL:'LED-Beleuchtung hinter den Feldern',ledCustom:'Eigene Farbe',dimH:'Raummaße (1:1)',dSill:'Unterkante Fensterbank ab Boden (cm)',dRad:'Heizkörperhöhe (cm)',dRadB:'Heizkörper ab Boden (cm)',dDepth:'Tiefe der Verkleidung (cm)',dA:'Breite Verkleidung A (cm)',dB2:'Breite Verkleidung B (cm)',dC2:'Breite Verkleidung C (cm)',dG1:'Kassette A–B (cm)',dG2:'Kassette B–C (cm)',dNote:'Startwerte sind aus den Fotos geschätzt (Steckdosenrahmen 80,7 mm, Heizkostenverteiler, Thermostatkopf), Genauigkeit ca. ±5 cm. Gemessene Werte eintragen – Zeichnung, Felder und Laserdateien rechnen sich 1:1 um.',dReset:'Schätzung aus den Fotos wiederherstellen',barsL:'Stegstärke',heatH:'Wärmeabgabe',heatF:'Offene Fläche der ganzen Front (mit Rahmen und Schlitz)',lasH:'Dateien für den Laser',lasP:'Platten mit aktueller Steg- und Rahmenstärke, Konturen in mm, mit 10 mm Überlappung für den Rahmen.',lasB:'SVG für den Laser herunterladen',lasC:'SVG kopieren',foot:'Visualisierung · Maße per Aufmaß zu bestätigen'},
 pl:{s1:'Prześwit wzoru',s2:'Otwory na panel',s3:'Czas cięcia',s4:'Szprosy',prev:'Poprzedni wzór',next:'Następny wzór',fs:'Pełny ekran'}};
const COLDE=MATS.map(m=>m.de);
const DE={
 kamyki:{name:'Kiesel',short:'organisch',desc:'Weiche, abgerundete Öffnungen wie Kiesel im Bach. Ein ruhiges Muster, das das Auge nicht ermüdet.',holes:'34',time:'kurz',fit:'Für helle, ruhige Räume, verbindet Palastinterieur und Moderne. Gibt von allen Mustern die meiste Wärme ab.',make:['Birkensperrholz 6 mm, Laser 24 W','Stege 12 mm, sehr steifes Feld','Voller Rand 10 mm um das Muster']},
 liscie:{name:'Blätter',short:'floral',desc:'Ranken wachsen vom Sockel nach oben, jedes Feld hat sein eigenes Bild. Das dekorativste Muster.',holes:'ca. 70 Blätter',time:'lang',fit:'Für Palastsäle mit Stuck und klassische Räume. Belebt die Wand wie eine Pflanze, die man nicht gießen muss.',make:['Stiele 8,5 mm, Zweige 6 mm','Jedes Blatt hängt am Stiel, nichts fällt heraus','Schneiden 2–3 Mal länger als Kiesel']},
 krzyzyki:{name:'Kreuze',short:'geometrisch',desc:'Diagonal versetzte Kreuze, die ineinander greifen. Von Weitem wirkt es wie ein Gewebe.',holes:'ca. 160',time:'mittel',fit:'Klassisches, regelmäßiges Muster, das überall passt. Gut, wenn die Verkleidung Hintergrund sein soll.',make:['Kreuzarme 9,5 mm','Am Rand keine Streifen schmaler als 6 mm','Viele Öffnungen, mit Air Assist schneiden']},
 deco:{name:'Art déco',short:'Rahmen',desc:'Symmetrische Rahmen, die sich um eine geschlossene Mitte schließen, wie gestufte Portale der 20er Jahre. Zwei breite Felder pro Verkleidung.',holes:'3 pro Feld',time:'am kürzesten',fit:'Für elegante, zurückhaltende Palasträume. Am schönsten mit klassischem Fräsprofil am Rahmen.',make:['Schlitze 18 mm, breite Stege 26 mm','Feld A ca. 68 × 60 cm, passt auf den 80 × 80 Tisch','Kleinste offene Fläche: Lüftungsschlitz Pflicht']},
 listwy:{name:'Lamellen',short:'schlicht',desc:'Waagerechte Schlitze mit runden Enden. Das einfachste klassische Muster, passt überall.',holes:'15 pro Feld',time:'am kürzesten',fit:'Für jeden Raum, wenn die Verkleidung ruhiger Hintergrund sein soll. Passt zu jedem Fräsprofil, am besten zur Fase.',make:['Schlitze 22 mm, Stege 15 mm','Einfacher Schnitt, kaum Brandspuren','Gleiche Lamellen an den Seiten']},
 kwatrefolia:{name:'Vierpass',short:'Palast',desc:'Vierpassförmige Öffnungen mit Rauten dazwischen, ein Motiv gotischer und barocker Balustraden.',holes:'ca. 50',time:'mittel',fit:'Für Palast, Herrenhaus und Räume mit Vertäfelung. Am besten mit klassischem Profil am Rahmen.',make:['Vierpässe und Rauten nur in voller Form, am Rand nicht beschnitten','Stege mind. 11 mm, sehr steifes Feld','Kleinere offene Fläche: Lüftungsschlitz Pflicht']},
 meander:{name:'Mäander',short:'Palast',desc:'Fries mit griechischem Mäander oben und unten, dazwischen Kanneluren wie an einer Säule.',holes:'ca. 22',time:'kurz',fit:'Für klassizistische Räume und Palastsäle. Sehr würdevoll, besonders in Weiß und Elfenbein.',make:['Mäander als einzelne Schlüssel, nichts fällt heraus','Kanneluren 13 mm mit runden Enden','Mäanderschlitze 5 mm, Stege 6 mm']},
 rozety:{name:'Rosetten',short:'Palast',desc:'Achtblättrige Rosetten in Reihen, dazwischen kleine Sterne. Ein Motiv wie aus dem Deckenstuck.',holes:'ca. 270',time:'lang',fit:'Für repräsentative Palastsäle mit Stuck. Passt zu Deckenrosetten.',make:['Blätter 21 × 10 mm, Stege mind. 6 mm','Viele kleine Öffnungen, längste Schneidezeit','Kleinste offene Fläche: Lüftungsschlitz Pflicht']},
 luski:{name:'Schuppen',short:'Palast',desc:'Halbrunde Fächer schuppenartig angeordnet, wie in Rokoko-Ornamenten und Schmiedegittern.',holes:'ca. 72',time:'mittel',fit:'Für Rokoko- und Palasträume. Schön in Elfenbein und Graphit.',make:['Fächer nur in voller Form, am Rand nicht beschnitten','Stege mind. 9 mm','Kleinere offene Fläche: Lüftungsschlitz Pflicht']},
 kratka:{name:'Gitter',short:'klassisch',desc:'Diagonales Gitter mit rautenförmigen Öffnungen. Zeitloses Muster, bekannt von englischen Verkleidungen.',holes:'ca. 200',time:'mittel',fit:'Für Vertäfelungen, Paläste und klassische Räume. Passt zu fast jedem Fräsprofil.',make:['Stege 8 mm im 45°-Winkel','Rauten am Rand beschnitten, ohne dünne Keile','Am besten mit klassischem Profil oder Fase']},
 tecze:{name:'Bögen',short:'Retro',desc:'Dreifache Bögen, abwechselnd nach oben und unten. Weicher Rhythmus im Geist von Art déco und 70ern.',holes:'ca. 45',time:'kurz',fit:'Für helles Holz, Beigetöne und moderne Räume mit Retro-Note.',make:['Glatte Bögen, der Laser schneidet sie sauber','Stege zwischen den Bögen 6 mm','Kleinere offene Fläche: Lüftungsschlitz Pflicht']},
 owale:{name:'Ovale',short:'Regency',desc:'Ovale auf senkrechten Linien, in benachbarten Spalten um eine halbe Höhe versetzt. Hotel-Eleganz.',holes:'ca. 150',time:'lang',fit:'Für elegante Palastsalons. Wirkt gut in Weiß und Elfenbein.',make:['Linien 7 mm, viele Kurven','Schneiden länger als beim Gitter','Schneidedatei erstelle ich nach der Musterwahl']},
 kropki:{name:'Punkte 3D',short:'Op-Art',desc:'Runde Öffnungen, in der Mitte größer, am Rand kleiner. Das Feld wirkt gewölbt.',holes:'ca. 90',time:'kurz',fit:'Starker Akzent für moderne Räume. Am besten in Graphit.',make:['Größere Öffnungen in der Mitte erzeugen die Wölbung','Stege mind. 6,5 mm','Kleine offene Fläche: Lüftungsschlitz Pflicht']},
 sceny:{name:'Waldszenen',short:'Jagd',desc:'Jedes Feld zeigt eine andere Szene: Berge, Fichten und ein Tier – Hirsch, Wolf, Bär oder Wildschwein. Himmel und Wiese sind ausgeschnitten, die Silhouetten bleiben im Holz.',holes:'eine Szene pro Feld',time:'lang',fit:'Für Jagdschloss, Kaminsaal und Arbeitszimmer. Die Komposition passt sich jedem Feldformat an; große Himmels- und Wiesenausschnitte lassen die Wärme gut durch.',make:['Jedes Feld bekommt eine eigene Szene','Alle Silhouetten mit dem Rahmen verbunden – nichts fällt heraus','Längste Schneidezeit aller Muster']},
 pilaster:{name:'Pilaster',short:'modern',desc:'Senkrechte Kanneluren mit runden Enden wie an einer Säule, in klarer moderner Linie.',holes:'ca. 20 pro Feld',time:'kurz',fit:'Für Palast und modernes Interieur zugleich: das klassische Säulenmotiv in minimalistischer Form. Die senkrechten Schlitze führen die warme Luft direkt nach oben, daher die beste Wärmeabgabe der neuen Muster.',make:['Schlitze 22 mm, Stege 9 mm','Etwa alle 27 cm ein Quersteg','Einfacher Schnitt: Geraden und Bögen']},
 arkady:{name:'Arkaden',short:'modern',desc:'Schlanke Bögen mit einem Okulus darüber, wie die Arkaden einer Palastgalerie in moderner Linie.',holes:'ca. 14 pro Feld',time:'kurz',fit:'Für Säle mit hohen Fenstern: wiederholt den Rhythmus von Fenstern und Portalen. Hohe senkrechte Öffnungen führen die Wärme gut.',make:['Bögen ca. 37 mm, Stege 8,5 mm','Okulus über jedem Bogen','Bei hohem Feld zwei Arkadenreihen']},
 romby:{name:'Harlekin',short:'modern',desc:'Gestreckte Rauten in einem feinen Gitter, wie ein Harlekinmuster oder der Boden einer Palasthalle.',holes:'ca. 60',time:'mittel',fit:'Leichtes, grafisches Muster für helle Räume. Große offene Fläche, der Heizkörper arbeitet fast wie ohne Verkleidung.',make:['Stege 7,5 mm im Winkel von ca. 63°','Rauten am Rand beschnitten, ohne dünne Keile','Schön in Weiß und Graphit']},
 fale:{name:'Wellen',short:'organisch',desc:'Senkrechte, wellenförmige Schlitze wie Wasser oder Seide. Ein modernes Muster, das klassische Räume weicher macht.',holes:'ca. 12 pro Feld',time:'mittel',fit:'Für Räume, die Denkmal und Design verbinden. Die Wellen führen die Luft nach oben.',make:['Schlitze 19,5 mm, Stege 10 mm','Quersteg etwa alle 28 cm','Glatte Kurven, der Laser schneidet sie sauber']},
 heksy:{name:'Waben',short:'modern',desc:'Sechsecke, die nach oben größer werden: unten dichter, oben größere Öffnungen dort, wo die warme Luft austritt.',holes:'ca. 90',time:'mittel',fit:'Designakzent für Palasträume, schön mit Eiche und Graphit. Die größeren Öffnungen oben helfen bei der Wärmeabgabe.',make:['Stege von 6 mm oben bis 11,5 mm unten','Ganze Sechsecke, am Rand nicht beschnitten','Viele kurze Segmente, mittlere Schneidezeit']}

};
const SVGDE=[['ciepłe powietrze','warme Luft'],['szczelina wentylacyjna','Lüftungsschlitz'],['przez wzór','durch das Muster'],['zimne pod cokołem','kalte Luft unter dem Sockel'],['grzejnik','Heizkörper'],['parapet','Fensterbank'],['rama MDF 18','Rahmen MDF 18'],['+ sklejka 6 mm','+ Sperrholz 6 mm'],['(laser)','(Laser)'],['magnesy','Magnete'],['bez szczeliny ciepło','ohne Schlitz bleibt'],['zostaje w obudowie','die Wärme drin'],['otwór Ø 7 cm','Öffnung Ø 7 cm'],['głowica termostatu','Thermostatkopf'],['wystaje na zewnątrz','ragt nach außen'],['bok ażurowy, ten sam wzór','Seite durchbrochen, gleiches Muster'],['wycięcie na rury przy listwie','Aussparung für Rohre an der Leiste']];
const PLTXT={};document.querySelectorAll('[data-t]').forEach(e=>PLTXT[e.dataset.t]=e.textContent);
let lang='pl';try{lang=localStorage.getItem('lang')||((navigator.language||'').startsWith('de')?'de':'pl')}catch(e){}
const tr=k=>(T[lang]&&T[lang][k])||PLTXT[k]||T.pl[k]||k;
const S=s=>lang==='de'?Object.assign({},s,DE[s.id]):s;
function applyLang(){
  document.documentElement.lang=lang;
  document.querySelectorAll('[data-t]').forEach(e=>e.textContent=lang==='de'?(T.de[e.dataset.t]||PLTXT[e.dataset.t]):PLTXT[e.dataset.t]);
  document.title=(lang==='de'?'Heizkörperverkleidungen – Muster':'Obudowy grzejników – wzory')+' · IX Design';
  $('prev').setAttribute('aria-label',tr('prev'));$('fs').setAttribute('aria-label',tr('fs'));$('next').setAttribute('aria-label',tr('next'));
  $('lang').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===lang));
  strip.querySelectorAll('.chip').forEach(b=>{const s=S(STYLES[+b.dataset.i]);b.querySelector('.cn').textContent=s.name;b.querySelector('.cs').textContent=s.short+' · '+s.open+'%'});
  try{localStorage.setItem('lang',lang)}catch(e){}
}
function trSvg(){if(lang!=='de')return;pic.querySelectorAll('text').forEach(t=>{const m=SVGDE.find(p=>p[0]===t.textContent);if(m)t.textContent=m[1]})}

let si=0,view='sciana',ci=0,vent=true,frez='brak';
const $=id=>document.getElementById(id);
const pic=$('pic'),strip=$('strip'),cols=$('colors');
P.lang=lang;P.wzm='room';PRJ=defaultProject();applyWall();

const MOTIF={sceny:[330,360],kamyki:[76,76],liscie:[60,28],krzyzyki:[48,48],deco:[18,18],listwy:[37,37],kratka:[44,44],tecze:[104,104],owale:[56,70],kropki:[46,46],kwatrefolia:[64,64],meander:[42,42],rozety:[73,73],luski:[60,30],pilaster:[31,270],arkady:[46,300],romby:[46,92],fale:[29.5,280],heksy:[37.5,32.5]};
const BASE={sceny:7,pilaster:9,arkady:8.5,romby:7.5,fale:10,heksy:6,kamyki:12,liscie:6,krzyzyki:6.5,deco:26,listwy:15,kwatrefolia:11,meander:6,rozety:6,luski:9,kratka:8,tecze:6,owale:7,kropki:6.5};
strip.innerHTML=STYLES.map((s,i)=>`<button class="chip" data-i="${i}" aria-pressed="false"><img alt="" data-th="${s.id}"><span><b class="cn">${s.name}</b><span class="cs">${s.short} · ${s.open}%</span></span></button>`).join('');
cols.insertAdjacentHTML('beforeend',COLORS.map((c,i)=>`<button data-c="${i}" aria-label="${c.n}" style="background:${c.sw} center/cover" aria-pressed="false"></button>`).join(''));
function thumbs(){strip.querySelectorAll('img[data-th]').forEach(im=>{const id=im.dataset.th,w=33.3,h=36,sid=symFor(id,w,h,'T');SYMUSED=new Set();
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="88" height="160" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" style="--plate:#f4efe6"><defs>${symMarkup(sid)}<pattern id="fn" width="1.6" height="10" patternUnits="userSpaceOnUse"><rect width="1.6" height="10" fill="#8a8379"/><rect x="0.45" width="0.7" height="10" fill="#aaa397"/></pattern></defs><rect width="${w}" height="${h}" fill="url(#fn)"/><use href="#${sid}" width="${w}" height="${h}"/></svg>`;
  if(im.src)URL.revokeObjectURL(im.src);im.src=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));});}
thumbs();

function paint(){
  MAT.cur=ci;const c=COLORS[ci],r=document.documentElement.style;
  r.setProperty('--cover',c.c);r.setProperty('--cover-hi',c.h);r.setProperty('--plate',c.p);
  $('cname').textContent=lang==='de'?COLDE[ci]:c.n;
  cols.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.c===ci));
}
const wname=(r,i)=>isRect(r)?WALLN[lang][i]:'';
function setStyle(i){const r=room(),id=STYLES[(i+STYLES.length)%STYLES.length].id,c=covObj(AK());
  if(P.wzm==='cov'&&c){if(id===r.style)delete r.styleOv[c.id];else r.styleOv[c.id]=id;}else{r.style=id;si=(i+STYLES.length)%STYLES.length;}render(true);}
function effStyle(){const k=AK();return P.wzm==='cov'&&k?styleOf(k):room().style;}
function rbarUI(){const r=room(),de=lang==='de';
  $('rbar').innerHTML=`<select id="rsel" aria-label="${de?'Raum':'Pomieszczenie'}">${PRJ.floors.map(f=>`<optgroup label="${esc(f.name)}">${PRJ.rooms.filter(x=>x.floor===f.id).map(x=>`<option value="${x.id}"${x.id===r.id?' selected':''}>${esc(x.name)}</option>`).join('')}</optgroup>`).join('')}</select>`+
   `<select id="wsel2" aria-label="${de?'Wand':'Ściana'}">${r.walls.map((w,i)=>{const nc=w.items.filter(x=>x.t==='cov').length;return `<option value="${i}"${i===PRJ.act.wi?' selected':''}>${de?'Wand':'Ściana'} ${i+1}${wname(r,i)?' · '+wname(r,i):''} · ${fmtM(wallLen(r,i))} m${nc?` · ${nc} ${de?'Verkl.':'obud.'}`:''}</option>`}).join('')}</select>`;
  const wm=$('wzm');if(wm){const k=AK();wm.innerHTML=`<button type="button" data-m="room" aria-pressed="${P.wzm!=='cov'}">${de?'Ganzer Raum':'Cały pokój'}</button><button type="button" data-m="cov" aria-pressed="${P.wzm==='cov'}"${k?'':' disabled'}>${de?'Nur Verkleidung ':'Tylko obudowa '}${k?PRJ.act.wi+1+k:''}</button>`;}}
$('rbar').addEventListener('change',e=>{if(e.target.id==='rsel'){PRJ.act.room=e.target.value;const r=room();PRJ.act.wi=Math.max(0,r.walls.findIndex(w=>w.items.some(i=>i.t==='cov')));PRJ.act.cov=null;MAP.floor=r.floor;}
  else if(e.target.id==='wsel2'){PRJ.act.wi=+e.target.value;PRJ.act.cov=null;}changed('all');});
$('wzm').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&!b.disabled){P.wzm=b.dataset.m;rbarUI();render(false);}});
function covBar(){const ks=Object.keys(COV);if(ks.length<2)return '';return `<div class="covbar">${ks.map(k=>`<button type="button" data-ck="${k}" aria-pressed="${k===PRJ.act.cov}">${k}</button>`).join('')}</div>`;}
function bindCovBar(){const b=pic.querySelector('.covbar');if(b)b.onclick=e=>{const x=e.target.closest('button');if(x){PRJ.act.cov=x.dataset.ck;rbarUI();render(false);opts();}};}
const COVVIEWS=['zblizenie','bok','parapet','przekroj','3d'];
function render(anim){
  applyWall();const r=room();si=Math.max(0,STYLES.findIndex(x=>x.id===r.style));const s=S(STYLES[si]),k=AK(),sk=k?styleOf(k):s.id,ss=S(STYLES.find(x=>x.id===sk)||STYLES[si]),es=S(STYLES.find(x=>x.id===effStyle())||STYLES[si]);
  updPLH();P.vent=vent;P.lang=lang;const de=lang==='de';
  if(view==='pokoj'||view==='budynek'){if(V3&&V3.ctx)V3.ctx.dispose();const ex=$('r3');if(!ex||ex.dataset.v!==view){
      const bar=view==='pokoj'?`<div class="r3look"><button data-lk="okno" type="button">${de?'Wand':'Ściana'} ${PRJ.act.wi+1}</button><button data-lk="rog" type="button">${de?'Ecke':'Narożnik'}</button><button data-lk="bok" type="button">${de?'Seite':'Bok'}</button><button data-lk="gora" type="button">${de?'Oben':'Z góry'}</button></div>`
        :`<div class="r3look">${[['all',de?'Alle':'Wszystkie']].concat(PRJ.floors.map(f=>[f.id,f.name])).map(([id,n])=>`<button data-fl="${id}" type="button" aria-pressed="${(MAP.f3||'all')===id}">${esc(n)}</button>`).join('')}</div>`;
      pic.innerHTML=`<div class="v3" id="r3" data-v="${view}"></div><div class="v3bar"><button id="r3r" type="button">↺</button><button id="r3p" type="button" aria-label="+">+</button><button id="r3m" type="button" aria-label="−">−</button></div>`;
      $('r3r').onclick=()=>R3.ctx&&R3.ctx.reset();$('r3p').onclick=()=>R3.ctx&&R3.ctx.zoom(.8);$('r3m').onclick=()=>R3.ctx&&R3.ctx.zoom(1.25);
      const rl=pic.querySelector('.r3look');if(rl)rl.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.lk&&R3.ctx)R3.ctx.look(b.dataset.lk);if(b.dataset.fl){MAP.f3=b.dataset.fl;pic.querySelectorAll('[data-fl]').forEach(x=>x.setAttribute('aria-pressed',x===b));reR();}};}
    reR();}
  else if(view==='3d'){if(R3.ctx)R3.ctx.dispose();if(!$('v3')){pic.innerHTML=`<div class="v3" id="v3"><p style="padding:24px;margin:0;color:#5b544b">${de?'3D wird geladen…':'Ładowanie widoku 3D…'}</p></div><div class="v3bar"><button id="v3r" type="button">↺</button><button id="v3p" type="button" aria-label="+">+</button><button id="v3m" type="button" aria-label="−">−</button></div><p class="v3h">${de?'Ziehen: drehen · Rad/Pinch: Zoom':'Przeciągnij: obrót · kółko/szczypnięcie: zoom'}</p>`;
      $('v3r').onclick=()=>V3.ctx&&V3.ctx.reset();$('v3p').onclick=()=>V3.ctx&&V3.ctx.zoom(.8);$('v3m').onclick=()=>V3.ctx&&V3.ctx.zoom(1.25);}
    re3();}
  else{if(V3&&V3.ctx)V3.ctx.dispose();if(R3.ctx)R3.ctx.dispose();
    pic.innerHTML=view==='mapa'?svgMap(!!MAP.sk):view==='przekroj'?svgSection(sk,HM()):view==='parapet'?svgPlan(sk):view==='sciana'?svgWall(s.id):view==='kaseton'?(CUR.gaps.length?svgWall(s.id,Math.min(+P.kas||0,CUR.gaps.length-1)):noCov()):view==='bok'?(k?svgSide(sk):noCov()):(k?svgClose(sk):noCov());
    if(view==='mapa'){
      MAP.cb={pick:()=>{changed('all')},change:()=>{changed('all')},open:()=>{view='sciana';changed('all')},close:()=>finishSketch(),sketch:()=>ctxUI()};mapBind();}
  }
  ctxUI();trSvg();zApply();$('z2').style.display=IS3()?'none':'';
  if(anim&&!IS3()&&pic.firstElementChild)pic.firstElementChild.classList.add('fade');
  strip.querySelectorAll('.chip').forEach(b=>b.setAttribute('aria-pressed',STYLES[+b.dataset.i].id===es.id));
  $('views').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===view));
  const ks=Object.keys(COV);if(!COV[lkey])lkey=AK()||'';$('lcov').innerHTML=ks.map(x=>`<button data-k="${x}" aria-pressed="${x===lkey}">${PRJ.act.wi+1}${x} · ${COV[x].W}</button>`).join('')||`<span class="dnote">${de?'Keine Verkleidung an dieser Wand':'Brak obudów na tej ścianie'}</span>`;
  $('badge').textContent=esc(r.name)+' · '+s.name+(k&&sk!==s.id?` · ${k}: ${ss.name}`:'');$('name').textContent=es.name;$('desc').textContent=es.desc;$('fit').textContent=es.fit;
  $('make').innerHTML=es.make.map(m=>`<li>${m}</li>`).join('');
  const bar=barMM(es.id);
  $('specs').innerHTML=`<div><dt>${tr('s1')}</dt><dd id="popen">…</dd><div class="meter"><i id="pmeter" style="width:0"></i></div></div>`+
   `<div><dt>${tr('s2')}</dt><dd>${es.holes}</dd></div><div><dt>${tr('s3')}</dt><dd>${es.time}</dd></div><div><dt>${tr('s4')}</dt><dd>${String(bar).replace('.',',')} mm</dd></div>`;
  const mo=MOTIF[es.id]||[40,40];$('psxV').textContent=Math.round(PSC.x*100)+'% · '+Math.round(mo[0]*PSC.x)+' mm';$('psyV').textContent=Math.round(PSC.y*100)+'% · '+Math.round(mo[1]*PSC.y)+' mm';$('barsV').textContent=String(bar).replace('.',',')+' mm';$('frameV').textContent=String(P.frame).replace('.',',')+' cm';
  CALC=null;heat();hud();
}
let pane='wzory';try{pane=localStorage.getItem('pane')||'wzory'}catch(e){}if(!['wzory','wyglad','pom','bud','grz','cieplo','laser','projekt'].includes(pane))pane='wzory';
function tabs(){document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.p===pane));document.querySelectorAll('.pane').forEach(p=>p.classList.toggle('on',p.dataset.p===pane));try{localStorage.setItem('pane',pane)}catch(e){}}
$('tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b){pane=b.dataset.p;tabs()}});tabs();
const IS3=()=>view==='3d'||view==='pokoj'||view==='budynek';
let tR=0;function reR(){if(view!=='pokoj'&&view!=='budynek')return;clearTimeout(tR);tR=setTimeout(()=>{const el=$('r3');if(!el)return;const st={style:STYLES[si].id,frez,colors:COLORS[ci],wood:MATS[ci].kind==='wood',mat:ci,led:P.led,ledColor:P.ledColor,floor:MAP.f3||'all'};
  (view==='pokoj'?buildRoom(el,st):buildBuilding(el,st,id=>{PRJ.act.room=id;const r=room();PRJ.act.wi=Math.max(0,r.walls.findIndex(w=>w.items.some(i=>i.t==='cov')));PRJ.act.cov=null;view='pokoj';changed('all');})).catch(e=>{console.error(e);el.innerHTML=`<p style="padding:24px;margin:0">${lang==='de'?'Ansicht konnte nicht erstellt werden.':'Nie udało się zbudować widoku.'}</p>`})},150);}
let t3=0;function re3(){if(view==='pokoj'){reR();return;}if(view!=='3d')return;clearTimeout(t3);t3=setTimeout(()=>{const el=$('v3');if(!el)return;
  build3(el,{style:STYLES[si].id,frez,colors:COLORS[ci],wood:MATS[ci].kind==='wood',mat:ci,led:P.led,ledColor:P.ledColor,vent}).catch(e=>{console.error(e);el.innerHTML=`<p style="padding:24px;margin:0;color:#5b544b">${lang==='de'?'3D-Ansicht konnte nicht erstellt werden.':'Nie udało się zbudować widoku 3D.'}</p>`})},120);}
const LEDS=[['#ffcf8a','2700 K'],['#fff1d6','4000 K'],['#dfeaff','6500 K'],['#4f8cff','blue'],['#44d38a','green'],['#a15cff','violet'],['#ff4d4d','red']];
$('ledc').innerHTML=LEDS.map(([c,n])=>`<button data-l="${c}" aria-label="${n}" title="${n}" style="background:${c}"></button>`).join('');
function ledUI(){$('led').setAttribute('aria-pressed',P.led);$('ledc').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===P.ledColor));}
$('led').addEventListener('click',()=>{P.led=!P.led;ledUI();render(false);opts()});
$('ledc').addEventListener('click',e=>{const b=e.target.closest('button');if(b){P.ledColor=b.dataset.l;$('ledx').value=b.dataset.l;if(!P.led)P.led=true;ledUI();render(false);opts()}});
$('ledx').addEventListener('input',e=>{P.ledColor=e.target.value;if(!P.led)P.led=true;ledUI();soon()});
ledUI();
const OPTD={pl:{brak:['Brak','bez otworu'],kratka:['Kratka drewniana','laser, {w}, 60%'],szczelina:['Szeroka szczelina inox','{w}, ramka inox'],dwie:['Dwie szczeliny inox','2 × {w}'],perfo:['Blacha perforowana inox','{w}, 40%'],tyl:['Ukryta przy ścianie','{w}, niewidoczna']},
 de:{brak:['Keine','ohne Öffnung'],kratka:['Holzgitter','Laser, {w}, 60%'],szczelina:['Breiter Edelstahlschlitz','{w}, Edelstahlrahmen'],dwie:['Zwei Edelstahlschlitze','2 × {w}'],perfo:['Edelstahl-Lochblech','{w}, 40%'],tyl:['Verdeckt an der Wand','{w}, unsichtbar']}};
const INSD={pl:{luk:['Łuk w cokole','wys. {h}'],szczelina:['Szczelina przy podłodze','wys. {h}'],kratka:['Kratka w cokole','laser, wys. {h}'],brak:['Pełny cokół','bez wlotu']},de:{luk:['Sockelbogen','Höhe {h}'],szczelina:['Bodenschlitz','Höhe {h}'],kratka:['Sockelgitter','Laser, Höhe {h}'],brak:['Geschlossener Sockel','ohne Einlass']}};
const cmF=v=>String(+(+v).toFixed(1)).replace('.',',')+' cm';
const FL=(a,b)=>lang==='de'?b:a;
function optUI(){const L=lang==='de'?'de':'pl';
  $('optOut').innerHTML=Object.keys(OUTS).map(k=>`<button data-o="${k}" aria-pressed="${P.sillVent===k}">${OPTD[L][k][0]}<small>${OPTD[L][k][1].replace('{w}',cmF(ow(k)))}</small></button>`).join('');
  $('optIn').innerHTML=Object.keys(INS).map(k=>`<button data-i2="${k}" aria-pressed="${P.inlet===k}">${INSD[L][k][0]}<small>${INSD[L][k][1].replace('{h}',cmF(INS[k].h?Math.min(INS[k].r[1],Math.max(INS[k].r[0],+P.inSz[k]||INS[k].h)):0))}</small></button>`).join('');
  const o=OUTS[P.sillVent];$('outS').style.display=o.k?'':'none';
  if(o.k){const s=$('outWS');s.min=o.r[0];s.max=o.r[1];s.value=ow(P.sillVent);$('outWV').textContent=(o.k>1?'2 × ':'')+cmF(ow(P.sillVent));
    const kk=AK();$('outLenS').value=P.outLen;$('outLenV').textContent=P.outLen+'%'+(kk?' · '+cmF(Math.round(outLen(COV[kk].W,kk)))+' ('+kk+')':'');}
  const i=INS[P.inlet];$('inS').style.display=i.h?'':'none';
  if(i.h){const s=$('inSzS');s.min=i.r[0];s.max=i.r[1];s.value=inHgt();$('inSzV').textContent=cmF(inHgt());
    $('inSzL').textContent=FL({luk:'Wysokość łuku',szczelina:'Wysokość szczeliny',kratka:'Wysokość kratki'}[P.inlet],{luk:'Bogenhöhe',szczelina:'Schlitzhöhe',kratka:'Gitterhöhe'}[P.inlet]);
    const kk=AK();$('inLenS').value=P.inLen;$('inLenV').textContent=P.inLen+'%'+(kk?' · '+cmF(Math.round(inSpan(COV[kk].W).len))+' ('+kk+')':'');}
  $('refl').setAttribute('aria-pressed',P.refl);$('fans').setAttribute('aria-pressed',P.fans);}
$('optOut').addEventListener('click',e=>{const b=e.target.closest('button');if(b){P.sillVent=b.dataset.o;optUI();render(false);opts()}});
$('optIn').addEventListener('click',e=>{const b=e.target.closest('button');if(b){P.inlet=b.dataset.i2;optUI();render(false);opts()}});
$('outWS').addEventListener('input',e=>{P.outW[P.sillVent]=+e.target.value;optUI();soon()});
$('outLenS').addEventListener('input',e=>{P.outLen=+e.target.value;optUI();soon()});
$('inSzS').addEventListener('input',e=>{P.inSz[P.inlet]=+e.target.value;optUI();soon()});
$('inLenS').addEventListener('input',e=>{P.inLen=+e.target.value;optUI();soon()});
$('refl').addEventListener('click',()=>{P.refl=!P.refl;optUI();render(false);opts()});
$('fans').addEventListener('click',()=>{P.fans=!P.fans;optUI();render(false);opts()});
// ---- input forms (field registry with getters/setters) ----
const r1=v=>Math.round(v*10)/10;
const FREG={};let FSEQ=0;const fmtA=v=>String(v).replace('.',',');
function fld(o){const id='f'+(FSEQ++);FREG[id]=o;const v=o.get(),L=FL(o.l[0],o.l[1]);
  if(o.cb)return `<label class="cbx"><input type="checkbox" data-f="${id}" ${v!==false?'checked':''}><span>${L}</span></label>`;
  if(o.o)return `<label><span>${L}</span><select data-f="${id}">${o.o.map(x=>`<option value="${x[0]}"${String(v)===String(x[0])?' selected':''}>${FL(x[1],x[2]??x[1])}</option>`).join('')}</select></label>`;
  if(o.txt)return `<label><span>${L}</span><input type="text" maxlength="40" data-f="${id}" value="${esc(v??'')}"></label>`;
  return `<label><span>${L}</span><input type="number" inputmode="decimal" data-f="${id}" min="${o.min}" max="${o.max}" step="${o.step||1}" value="${v??''}" placeholder="${o.auto?'auto: '+fmtA(o.auto()):''}"></label>`;}
function grp(t,fields,adv,extra){const b=fields.map(fld).join(''),a=(adv||[]).map(fld).join('');
  return `<div class="fg"><h4>${t}</h4>${extra||''}<div class="dgrid">${b}</div>${a?`<details class="adv"><summary>${FL('Więcej szczegółów','Weitere Details')}</summary><div class="dgrid">${a}</div></details>`:''}</div>`;}
const NUM=(l,obj,key,min,max,step,more)=>Object.assign({l,get:()=>obj[key],set:v=>{obj[key]=v},min,max,step},more||{});
const SEL=(l,obj,key,o,more)=>Object.assign({l,o,get:()=>obj[key],set:v=>{obj[key]=v}},more||{});
const TYPES=[['10','10 – 1 płyta','10 – 1 Platte'],['11','11 – 1 płyta + lamele','11 – 1 Platte + Lamellen'],['20','20 – 2 płyty','20 – 2 Platten'],['21','21 – 2 płyty + 1× lamele','21 – 2 Platten + 1× Lamellen'],['22','22 – 2 płyty + 2× lamele','22 – 2 Platten + 2× Lamellen'],['33','33 – 3 płyty + 3× lamele','33 – 3 Platten + 3× Lamellen']];
const ROOMTS=[['kuchnia','Kuchnia','Küche'],['salon','Salon','Wohnzimmer'],['sala','Sala reprezentacyjna','Festsaal'],['sypialnia','Sypialnia','Schlafzimmer'],['lazienka','Łazienka','Bad'],['biuro','Gabinet / biuro','Arbeitszimmer'],['korytarz','Korytarz / hol','Flur / Halle']];
ROOMT.sala=[20,.5];
// ---- Pomieszczenie: room, walls, elements ----
function formPom(){const r=room(),wi=PRJ.act.wi,w=r.walls[wi],de=lang==='de',o=[];
  o.push(grp(FL('Pomieszczenie','Raum'),[
    {l:['Nazwa','Name'],txt:1,get:()=>r.name,set:v=>{r.name=String(v).slice(0,40)||r.name},re:'all'},
    {l:['Piętro','Etage'],o:PRJ.floors.map(f=>[f.id,f.name]),get:()=>r.floor,set:v=>{r.floor=v},re:'all'},
    SEL(['Rodzaj','Raumart'],r,'type',ROOMTS,{set:v=>{r.type=v;const t=ROOMT[v];if(t){r.Ti=t[0];r.n=t[1];}}}),
    NUM(['Temperatura w pokoju (°C)','Raumtemperatur (°C)'],r,'Ti',12,26,.5),
    ...(isRect(r)?[{l:['Szerokość (cm)','Breite (cm)'],get:()=>Math.round(r.w),set:v=>setRect(r,v,r.d),min:100,max:5000,step:1,re:'all'},{l:['Głębokość (cm)','Tiefe (cm)'],get:()=>Math.round(r.d),set:v=>setRect(r,r.w,v),min:100,max:5000,step:1,re:'all'}]:[]),
    NUM(['Wysokość do sufitu (cm)','Raumhöhe (cm)'],r,'h',200,900,1,{re:'all'})],
   [NUM(['Wietrzenie (wymian/h)','Luftwechsel (1/h)'],r,'n',0,3,.05),
    {l:['Okna w tym pokoju','Fenster in diesem Raum'],o:[['','jak w budynku','wie im Gebäude'],...WINO],get:()=>r.win||'',set:v=>{r.win=v||null}},
    NUM(['Ściana do klatki / nieogrz. (m²)','Wand zu unbeheizt (m²)'],r,'stair',0,100,.1),NUM(['Temperatura tam (°C)','Temperatur dort (°C)'],r,'stairT',-10,20,.5),
    NUM(['U tej ściany (W/m²K)','U dieser Wand (W/m²K)'],r,'Ust',.2,4,.05),NUM(['Dodatek na nagrzewanie (W/m²)','Aufheizzuschlag (W/m²)'],r,'reheat',0,40,1)],
   `<div class="mini" id="roomMini"></div>`));
  // walls selector
  const wb=r.walls.map((_,i)=>{const ww=r.walls[i],nw=ww.items.filter(x=>x.t==='win').length,nc=ww.items.filter(x=>x.t==='cov').length,ex=wallExt(r,i);
    return `<button type="button" data-wsel="${i}" aria-pressed="${i===wi}"><b>${i+1}</b> ${wname(r,i)}<small>${(wallLen(r,i)/100).toFixed(2).replace('.',',')} m · ${ex>1?(de?'außen':'zewn.'):(de?'innen':'wewn.')}${nw?' · '+nw+'⊞':''}${nc?' · '+nc+'▭':''}</small></button>`;}).join('');
  o.push(`<div class="fg"><h4>${de?'Wände':'Ściany'}</h4><div class="wsel">${wb}</div><p class="dnote">${de?'Gezählt im Uhrzeigersinn, Blick vom Raum aus. Auf dem Plan siehst du die Nummern.':'Liczone zgodnie z ruchem wskazówek zegara, patrząc z wnętrza pokoju. Numery widać na planie.'}</p></div>`);
  // wall settings + elements
  const items=w.items.slice().sort((a,b)=>a.x-b.x),L=wallLen(r,wi);
  let el=`<div class="dgrid">${[{l:['Długość ściany (cm)','Wandlänge (cm)'],get:()=>Math.round(wallLen(r,wi)),set:v=>setWallLen(r,wi,v),min:20,max:5000,step:1,re:'all'},NUM(['Spód parapetu (cm)','Fensterbank-Unterkante (cm)'],w,'sill',30,140,.5,{re:'all'}),NUM(['Głębokość obudów (cm)','Tiefe der Verkleidung (cm)'],w,'depth',12,45,.5,{re:'all'}),NUM(['Wysokość grzejników (cm)','Heizkörperhöhe (cm)'],w,'rad',20,100,.5,{re:'all'}),NUM(['Grzejnik od podłogi (cm)','Heizkörper ab Boden (cm)'],w,'radB',0,40,.5,{re:'all'})].map(fld).join('')}${fld({l:['Ściana zewnętrzna?','Außenwand?'],o:[['auto','automatycznie z planu','automatisch aus dem Plan'],['ext','tak, zewnętrzna','ja, außen'],['int','nie, wewnętrzna','nein, innen']],get:()=>r.ext[wi],set:v=>{r.ext[wi]=v},re:'all'})}</div>`;
  el+=`<div class="ilist">`;
  for(const it of items){const nm=it.t==='win'?(de?'Fenster':'Okno'):it.t==='door'?(de?'Tür':'Drzwi'):it.t==='fire'?(de?'Kamin':'Kominek'):(de?'Verkleidung ':'Obudowa ')+(it.k||'');
    const F=[NUM(['Od lewego rogu (cm)','Vom linken Eck (cm)'],it,'x',0,L,1,{re:'all'}),NUM(['Szerokość (cm)','Breite (cm)'],it,'w',10,Math.max(10,L),1,{re:'all'})];
    if(it.t==='win')F.push(NUM(['Dół okna od podłogi (cm)','Brüstungshöhe (cm)'],it,'bot',0,400,1,{re:'all'}),NUM(['Góra okna od podłogi (cm)','Fenster oben (cm)'],it,'top',50,800,1,{re:'all'}));
    if(it.t==='door')F.push(NUM(['Wysokość (cm)','Höhe (cm)'],it,'h',150,400,1,{re:'all'}),NUM(['Skrzydła (1 lub 2)','Flügel (1 oder 2)'],it,'lv',1,2,1,{re:'all'}));
    if(it.t==='fire')F.push(NUM(['Wysokość korpusu (cm)','Höhe Korpus (cm)'],it,'h',60,200,1,{re:'all'}),NUM(['Głębokość (cm)','Tiefe (cm)'],it,'d',30,120,1,{re:'all'}));
    el+=`<div class="it it-${it.t}"><div class="ith"><b>${nm}</b><button type="button" class="del" data-del="${it.id}" aria-label="${de?'Löschen':'Usuń'}">✕</button></div><div class="dgrid">${F.map(fld).join('')}</div></div>`;}
  el+=`</div><div class="addrow"><button type="button" class="btn sec" data-add="win">+ ${de?'Fenster':'Okno'}</button><button type="button" class="btn sec" data-add="door">+ ${de?'Tür':'Drzwi'}</button><button type="button" class="btn sec" data-add="fire">+ ${de?'Kamin':'Kominek'}</button><button type="button" class="btn sec" data-add="cov">+ ${de?'Verkleidung':'Obudowa'}</button></div>
    <div class="addrow"><button type="button" class="btn sec" data-add="even">${de?'Fenster gleichmäßig verteilen':'Rozłóż okna równo'}</button><button type="button" class="btn sec" data-add="under">${de?'Verkleidungen unter die Fenster':'Obudowy pod oknami'}</button></div>`;
  // gaps between covers
  coverLetters(w);const cs=wallCovers(w);let gp='';
  for(let i=0;i<cs.length-1;i++){const a=cs[i],b=cs[i+1],g=a.gap||(a.gap=GAP_DEF()),len=b.x-a.x-a.w;
    gp+=`<div class="it it-gap"><div class="ith"><b>${a.k}–${b.k}</b><small>${Math.round(len)} cm</small></div><div class="dgrid">${[
      SEL(['Odcinek','Abschnitt'],g,'mode',[['full','Pełna zabudowa (równo z obudowami)','Volle Verkleidung (bündig)'],['panel','Kaseton na ścianie','Kassette an der Wand'],['wall','Goła ściana','Nackte Wand'],['sep','Osobne obudowy, parapet przerwany','Getrennt, Fensterbank unterbrochen']],{re:'all'}),
      SEL(['Podparcie parapetu','Auflage der Fensterbank'],g,'sup',[['kon','Ozdobne konsole','Zierkonsolen'],['flat','Ukryty płaskownik stalowy','Verdecktes Flachstahl'],['none','Bez podparcia','Ohne Auflage']],{re:'all'}),
      NUM(['Gniazdka (szt.)','Steckdosen (Stk.)'],g,'sock',0,4,1,{re:'all'}),NUM(['Grubość kasetonu na ścianie (cm)','Dicke der Wandkassette (cm)'],g,'th',1.2,12,.1,{re:'all',auto:()=>1.8})].map(fld).join('')}</div>${(g.mode==='panel'||g.mode==='wall')&&g.sup==='none'&&len>60?`<p class="bad2 dnote">${de?'Über 60 cm ohne Auflage kann sich die Fensterbank durchbiegen.':'Ponad 60 cm bez podparcia parapet może się uginać.'}</p>`:''}</div>`;}
  if(gp)el+=`<h4 class="sub">${de?'Abschnitte zwischen den Verkleidungen':'Odcinki między obudowami'}</h4>`+gp;
  o.push(`<div class="fg"><h4>${de?'Wand':'Ściana'} ${wi+1} · ${(L/100).toFixed(2).replace('.',',')} m</h4>${el}<p class="dwarn" id="dwarn"></p></div>`);
  o.push(`<div class="calc" id="calcP"></div>`);
  return o.join('');}
const WINO=[['e1','Pojedyncza szyba (U 5,0)','Einfachverglasung (U 5,0)'],['kast','Skrzynkowe (U 2,6)','Kastenfenster (U 2,6)'],['alt2','Zespolone stare 1975–95 (U 2,8)','Isolierglas alt (U 2,8)'],['v2','Dwuszybowe nowe (U 1,3)','2-fach Wärmeschutz (U 1,3)'],['v3','Trzyszybowe (U 0,8)','3-fach (U 0,8)']];
// ---- Obudowa: wall-level cover dimensions ----
function formWym(){const r=room(),w=r.walls[PRJ.act.wi];return grp(FL('Obudowy na ścianie ','Verkleidungen an Wand ')+(PRJ.act.wi+1),[
  NUM(['Spód parapetu od podłogi (cm)','Fensterbank-Unterkante (cm)'],w,'sill',30,140,.5,{re:'all'}),NUM(['Głębokość obudowy (cm)','Tiefe der Verkleidung (cm)'],w,'depth',12,45,.5,{re:'all'}),
  NUM(['Wysokość grzejników (cm)','Heizkörperhöhe (cm)'],w,'rad',20,100,.5,{re:'all'}),NUM(['Grzejnik od podłogi (cm)','Heizkörper ab Boden (cm)'],w,'radB',0,40,.5,{re:'all'})]);}
// ---- Grzejniki: radiator data for every cover of the room ----
function formGrz(){const r=room(),B=PRJ.building,de=lang==='de',o=[];
  o.push(grp(FL('Instalacja grzewcza (cały budynek)','Heizungsanlage (ganzes Gebäude)'),[
    SEL(['Źródło ciepła','Wärmeerzeuger'],B,'src',[['pc35','Pompa ciepła 35/30 °C','Wärmepumpe 35/30 °C'],['pc45','Pompa ciepła 45/35 °C','Wärmepumpe 45/35 °C'],['pc50','Pompa ciepła 50/40 °C','Wärmepumpe 50/40 °C'],['pc55','Pompa ciepła 55/45 °C','Wärmepumpe 55/45 °C'],['k70','Kocioł 70/55 °C','Kessel 70/55 °C'],['k75','Kocioł 75/65 °C','Kessel 75/65 °C'],['own','Własne temperatury','Eigene Temperaturen']],{set:v=>{B.src=v;if(SRC[v]){B.Tf=SRC[v][0];B.Tr=SRC[v][1];}}}),
    NUM(['Zasilanie w mróz (°C)','Vorlauf bei Frost (°C)'],B,'Tf',25,95,1,{set:v=>{B.Tf=v;B.src='own'}}),NUM(['Powrót w mróz (°C)','Rücklauf bei Frost (°C)'],B,'Tr',20,90,1,{set:v=>{B.Tr=v;B.src='own'}})]));
  let any=false;
  for(let wi=0;wi<r.walls.length;wi++){const w=r.walls[wi];coverLetters(w);for(const c of wallCovers(w)){any=true;const R=c.rad,k=c.k;
    const ri=()=>withWall(r,wi,()=>radInfo(k));
    o.push(grp(`${de?'Wand':'Ściana'} ${wi+1} · ${de?'Heizkörper':'Grzejnik'} ${k}`,[
      {l:['Grzejnik jest w obudowie','Heizkörper vorhanden'],cb:1,get:()=>R.on,set:v=>{R.on=v}},
      SEL(['Typ (płyty / lamele)','Typ (Platten / Lamellen)'],R,'type',TYPES),
      NUM(['Długość (cm)','Länge (cm)'],R,'L',20,300,.5,{auto:()=>r1(Math.max(20,c.w-20)),re:'all'}),
      NUM(['Wysokość (cm)','Höhe (cm)'],R,'H',20,100,.5,{auto:()=>w.rad}),
      NUM(['Moc z tabliczki / katalogu (W)','Leistung laut Typenschild (W)'],R,'Qn',30,8000,1,{auto:()=>{const i=ri();return Math.round(i.auto*Math.pow(LM(...(RATING[R.at]||RATING['75']))/DTN,i.n))}}),
      SEL(['Moc podana przy','Leistung angegeben bei'],R,'at',[['75','75/65/20 °C (norma)','75/65/20 °C (Norm)'],['70','70/55/20 °C'],['55','55/45/20 °C'],['45','45/35/20 °C']])],
     [NUM(['Grubość grzejnika (cm)','Heizkörpertiefe (cm)'],R,'d',3,30,.1,{auto:()=>RADD[R.type],re:'all'}),NUM(['Odstęp od ściany (cm)','Wandabstand (cm)'],R,'gap',0,15,.5,{re:'all'}),
      NUM(['Wykładnik n (EN 442)','Exponent n (EN 442)'],R,'n',1,1.6,.01,{auto:()=>RADN[R.type]})]));}}
  if(!any)o.push(`<p class="dnote">${de?'In diesem Raum gibt es noch keine Verkleidung. Füge sie in der Karte „Raum“ hinzu.':'W tym pomieszczeniu nie ma jeszcze obudów. Dodaj je w karcie „Pomieszczenie”.'}</p>`);
  o.push(`<div class="calc" id="calcR"></div>`);return o.join('');}
// ---- Budynek: envelope, floors, sum ----
function formBud(){const B=PRJ.building,de=lang==='de',o=[];
  o.push(grp(FL('Budynek','Gebäude'),[{l:['Nazwa budynku','Gebäudename'],txt:1,get:()=>B.name,set:v=>{B.name=String(v).slice(0,40)}},
    NUM(['Temp. zewnętrzna w mróz (°C)','Norm-Außentemperatur (°C)'],B,'Te',-25,10,.5)]));
  o.push(grp(FL('Ściany zewnętrzne i okna','Außenwände und Fenster'),[
    SEL(['Mur','Mauerwerk'],B,'wallMat',[['vz','Cegła pełna','Vollziegel'],['hlz','Pustak ceramiczny stary','Hochlochziegel alt'],['ks','Silikat','Kalksandstein'],['nat','Kamień naturalny','Naturstein'],['bet','Beton','Beton'],['pb','Beton komórkowy','Porenbeton'],['holz','Drewno / mur pruski','Holz / Fachwerk']]),
    NUM(['Grubość muru (cm)','Wanddicke (cm)'],B,'wallD',5,150,1),NUM(['Mur pod oknami / za grzejnikami (cm)','Wand unter Fenstern (cm)'],B,'nicheD',5,150,1,{auto:()=>B.wallD}),
    SEL(['Okna','Fenster'],B,'win',WINO)],
   [NUM(['λ muru (W/mK)','λ Mauerwerk (W/mK)'],B,'lam',.03,3,.01,{auto:()=>WALLM[B.wallMat].l}),NUM(['Docieplenie (cm)','Dämmung (cm)'],B,'insD',0,40,.5),NUM(['λ docieplenia (W/mK)','λ Dämmung (W/mK)'],B,'insL',.015,.1,.001),
    NUM(['Uw okien (W/m²K)','Uw Fenster (W/m²K)'],B,'Uw',.5,6,.05,{auto:()=>UWIN[B.win]}),NUM(['U drzwi zewn. (W/m²K)','U Außentür (W/m²K)'],B,'doorU',.5,6,.1),NUM(['Mostki cieplne ΔU (W/m²K)','Wärmebrücken ΔU (W/m²K)'],B,'ubr',0,.3,.01)]));
  o.push(grp(FL('Dół i góra budynku','Unten und oben'),[
    SEL(['Pod najniższym piętrem','Unter der untersten Etage'],B,'ground',[['cellar','Nieogrzewana piwnica','Unbeheizter Keller'],['ground','Grunt','Erdreich'],['heated','Ogrzewana piwnica','Beheizter Keller'],['outside','Na zewnątrz / przejazd','Außen / Durchfahrt']]),
    SEL(['Nad najwyższym piętrem','Über der obersten Etage'],B,'top',[['attic','Nieogrzewany strych','Unbeheizter Dachboden'],['roof','Dach (poddasze)','Dach'],['heated','Ogrzewane','Beheizt']])],
   [NUM(['U podłogi nad piwnicą (W/m²K)','U Kellerdecke (W/m²K)'],B,'Ufl',.1,4,.05),NUM(['U stropu pod strychem (W/m²K)','U oberste Decke (W/m²K)'],B,'Uce',.1,4,.05)]));
  let fl=PRJ.floors.map((f,i)=>`<div class="it"><div class="ith"><b>${esc(f.name)}</b>${PRJ.floors.length>1?`<button type="button" class="del" data-fdel="${f.id}" aria-label="x">✕</button>`:''}</div><div class="dgrid">${[{l:['Nazwa','Name'],txt:1,get:()=>f.name,set:v=>{f.name=String(v).slice(0,30)||f.name},re:'all'},NUM(['Wysokość pięter (cm)','Geschosshöhe (cm)'],f,'h',200,900,1)].map(fld).join('')}</div></div>`).join('');
  o.push(`<div class="fg"><h4>${de?'Etagen (von unten)':'Piętra (od dołu)'}</h4><div class="ilist">${fl}</div><div class="addrow"><button type="button" class="btn sec" data-add="floor">+ ${de?'Etage':'Piętro'}</button><button type="button" class="btn sec" data-add="room">+ ${de?'Raum':'Pomieszczenie'}</button></div></div>`);
  o.push(`<div class="calc" id="calcB"></div>`);return o.join('');}
function buildForms(){for(const k in FREG)delete FREG[k];
  $('fPom').innerHTML=formPom();$('fGrz').innerHTML=formGrz();$('fBud').innerHTML=formBud();}
function formRefresh(){document.querySelectorAll('[data-f]').forEach(el=>{if(el===document.activeElement)return;const f=FREG[el.dataset.f];if(!f)return;const v=f.get();
  if(f.cb)el.checked=v!==false;else if(f.o)el.value=String(v??'');else{el.value=v??'';if(f.auto)el.placeholder='auto: '+fmtA(f.auto());}});}
function changed(re){applyWall();si=Math.max(0,STYLES.findIndex(s=>s.id===room().style));if(re==='all'){buildForms();rbarUI();}render(false);opts();formRefresh();}
function onF(e){const el=e.target.closest('[data-f]');if(!el)return;const f=FREG[el.dataset.f];if(!f)return;let v;
  if(f.cb)v=el.checked;else if(f.o)v=el.value;else if(f.txt)v=el.value;else{const t=String(el.value).trim().replace(',','.');if(t===''){v=f.auto?null:f.get();}else{v=parseFloat(t);if(!isFinite(v))return;v=Math.min(f.max,Math.max(f.min,v));}}
  f.set(v);changed(f.re);}
function onClick(e){const de=lang==='de',r=room(),w=r.walls[PRJ.act.wi],L=wallLen(r,PRJ.act.wi),b=e.target.closest('button');if(!b)return;
  if(b.dataset.wsel!=null){PRJ.act.wi=+b.dataset.wsel;PRJ.act.cov=null;changed('all');return;}
  if(b.dataset.del){w.items=w.items.filter(i=>i.id!==b.dataset.del);changed('all');return;}
  if(b.dataset.fdel){const id=b.dataset.fdel;if(PRJ.rooms.some(x=>x.floor===id)){alertMsg(de?'Auf dieser Etage sind noch Räume.':'Na tym piętrze są jeszcze pomieszczenia.');return;}PRJ.floors=PRJ.floors.filter(f=>f.id!==id);changed('all');return;}
  const a=b.dataset.add;if(!a)return;
  const free=(ww)=>{const its=w.items.filter(i=>i.t!=='win').sort((p,q)=>p.x-q.x);let x=10;for(const i of its){if(i.x-x>=ww)break;x=Math.max(x,i.x+i.w+10);}return Math.min(Math.max(0,L-ww),x);};
  if(a==='win'||a==='door'||a==='cov'||a==='fire')addItem(a);
  else if(a==='even')evenWindows(r,PRJ.act.wi);
  else if(a==='under')coversUnderWindows(r,PRJ.act.wi);
  else if(a==='floor'){const top=PRJ.floors[PRJ.floors.length-1];PRJ.floors.push({id:'f'+uid(),name:(de?'Etage ':'Piętro ')+PRJ.floors.length,h:top?top.h:320});}
  else if(a==='room'){const nr=addRoom(room().floor);PRJ.act.room=nr.id;PRJ.act.wi=0;PRJ.act.cov=null;}
  changed('all');}
function finishSketch(){const sk=MAP.sk;if(!sk||sk.pts.length<3){return;}const fid=MAP.floor||room().floor,nr=addPolyRoom(fid,sk.pts);MAP.sk=null;PRJ.act.room=nr.id;PRJ.act.wi=0;PRJ.act.cov=null;PRJ.act.item=null;changed('all');}
function addItem(a){const r=room(),wi=PRJ.act.wi,w=r.walls[wi],L=wallLen(r,wi);
  const free=(ww)=>{const its=w.items.slice().sort((p,q)=>p.x-q.x);let x=Math.max(0,(L-ww)/2);const hit=v=>its.some(i=>v<i.x+i.w&&v+ww>i.x);if(!hit(x))return Math.round(x);x=10;for(const i of its){if(!hit(x))break;x=i.x+i.w+10;}return Math.round(Math.min(Math.max(0,L-ww),x));};
  let it=null;if(a==='win'){const ws=w.items.filter(i=>i.t==='win');it={t:'win',id:'w'+uid(),x:0,w:Math.min(120,L-20),bot:w.sill+4,top:Math.min(r.h-40,ws.length?ws[0].top:255)};it.x=free(it.w);}
  else if(a==='door'){it={t:'door',id:'d'+uid(),x:0,w:Math.min(140,L-10),h:Math.min(r.h-20,240),lv:2};if(it.w<110)it.lv=1;it.x=free(it.w);}
  else if(a==='fire'){it={t:'fire',id:'f'+uid(),x:0,w:Math.min(110,L-10),h:115,d:65};it.x=Math.max(0,Math.round(L-it.w));if(w.items.some(i=>i.x<it.x+it.w&&i.x+i.w>it.x))it.x=free(it.w);}
  else if(a==='cov'){it={t:'cov',id:'c'+uid(),x:0,w:Math.min(120,L-10),rad:RAD_DEF(),gap:GAP_DEF()};const win=w.items.filter(i=>i.t==='win').find(v=>!w.items.some(c=>c.t==='cov'&&c.x<v.x+v.w&&c.x+c.w>v.x));if(win){it.w=Math.round(win.w+20);it.x=Math.max(0,Math.round(win.x-10));}else it.x=free(it.w);}
  if(it){w.items.push(it);PRJ.act.item=it.id;}}
function alertMsg(t){const s=$('dwarn');if(s)s.textContent=t;}
for(const id of['fPom','fGrz','fBud']){$(id).addEventListener('change',onF);$(id).addEventListener('click',onClick);}
function wallWarn(){const w=[],r=room(),de=lang==='de',L=wallLen(r,PRJ.act.wi),its=r.walls[PRJ.act.wi].items;
  if(DIM.radB+DIM.rad>SU-1)w.push(de?`Heizkörper (Oberkante ${DIM.radB+DIM.rad} cm) reicht höher als die Fensterbank (${SU} cm).`:`Grzejnik (góra ${DIM.radB+DIM.rad} cm) sięga wyżej niż spód parapetu (${SU} cm).`);
  for(const i of its)if(i.x+i.w>L+.5)w.push((de?'Element ragt über die Wand hinaus: ':'Element wystaje poza ścianę: ')+Math.round(i.x)+'+'+Math.round(i.w)+' > '+Math.round(L)+' cm.');
  const cs=wallCovers(r.walls[PRJ.act.wi]);for(let i=0;i<cs.length-1;i++)if(cs[i].x+cs[i].w>cs[i+1].x+.5)w.push((de?'Verkleidungen überlappen: ':'Obudowy nachodzą na siebie: ')+cs[i].k+'/'+cs[i+1].k+'.');
  for(const k in COV){const g=geom(styleOf(k),k);if(g.fw+2>78)w.push((de?'Platte ':'Płyta ')+k+` ${Math.round(g.fw+2)} cm > 78 cm`);}
  const el=$('dwarn');if(el)el.textContent=w.join(' ');}
// ---- results ----
const W0=v=>Math.round(v).toLocaleString(lang==='de'?'de-DE':'pl-PL');
const N1=v=>(+v).toFixed(1).replace('.',',');const N2=v=>(+v).toFixed(2).replace('.',',');
const PHI={};
function phiKey(rid,wi,k){const c=COV[k];return [rid,wi,k,styleOf(k),P.frame,P.ch,DIM.sill,c?c.W:0,PLH,PSC.x,PSC.y].join('|');}
function phiFn(rid,wi,k){return PHI[phiKey(rid,wi,k)]??((STYLES.find(s=>s.id===styleOf(k))||STYLES[0]).open/100);}
let CALC=null;
function RC(){return CALC=roomCalc(room(),phiFn);}
function HM(){const A=CALC||RC(),k=AK();return A.list.find(m=>m.wi===PRJ.act.wi&&m.k===k)||null;}
function sumHTML(A){const B=PRJ.building,r=room(),de=lang==='de',bal=A.Q-A.load.tot,ok=bal>=0;
  let h=`<h4>${de?'Bilanz':'Bilans'}: ${esc(r.name)}</h4><table>`+
  `<tr><td>${de?'Heizlast des Raumes':'Zapotrzebowanie pokoju'} (${N1(r.Ti)}/${N1(B.Te)} °C)</td><td>${W0(A.load.tot)} W</td></tr>`+
  `<tr><td>${de?'Pro m² Fläche':'Na m² podłogi'}</td><td>${W0(A.load.wpm2)} W/m²</td></tr>`+
  `<tr><td>${de?'Heizkörper mit Verkleidung':'Grzejniki z obudowami'} (${B.Tf}/${B.Tr}/${r.Ti})</td><td>${W0(A.Q)} W</td></tr>`+
  `<tr><td>${de?'Ohne Verkleidung (heute)':'Bez obudów (dziś)'}</td><td>${W0(A.Qb)} W</td></tr>`+
  `<tr class="sum"><td>${ok?(de?'Reserve':'Zapas'):(de?'Fehlbetrag':'Brakuje')}</td><td class="${ok?'ok2':'bad2'}">${ok?'+':'−'}${W0(Math.abs(bal))} W · ${Math.round(A.cover*100)}%</td></tr>`+
  `<tr><td>${de?'Nötige Vorlauftemperatur mit Verkleidung':'Potrzebna temp. zasilania z obudowami'} (Δ ${N1(B.Tf-B.Tr)} K)</td><td>${A.need?N1(A.need)+' °C':(A.list.length?(de?'über 110 °C':'ponad 110 °C'):'–')}</td></tr></table>`;
  if(B.Tf<=55)h+=`<p>${de?'Wärmepumpe: bei niedriger Vorlauftemperatur liefert ein Heizkörper nur 25–50 % seiner Normleistung. Große Ein- und Auslässe und Muster mit viel offener Fläche sind hier besonders wichtig; leise 12-V-Lüfter helfen am meisten.':'Pompa ciepła: przy niskiej temperaturze wody grzejnik oddaje tylko 25–50% mocy z tabliczki. Duże wloty i wyloty oraz wzór z dużym prześwitem są tu szczególnie ważne, a ciche wentylatory 12 V pomagają najbardziej.'}</p>`;
  if(A.list.some(m=>m.on&&m.ri.front<3))h+=`<p class="bad2">${de?'Zu wenig Luftspalt vor einem Heizkörper (unter 3 cm): Verkleidung tiefer machen.':'Za mała szczelina przed grzejnikiem (poniżej 3 cm): zrób obudowę głębszą.'}</p>`;
  if(!A.valid)h+=`<p class="bad2">${de?'Rücklauf muss wärmer als der Raum und kälter als der Vorlauf sein.':'Powrót musi być cieplejszy niż pokój i chłodniejszy niż zasilanie.'}</p>`;
  return h;}
function radHTML(A){const de=lang==='de',ms=A.list.filter(m=>m.on),B=PRJ.building,r=room();if(!ms.length)return `<p>${de?'Keine Heizkörper in diesem Raum.':'Brak grzejników w tym pomieszczeniu.'}</p>`;
  const c=(f,sum)=>ms.map(m=>`<td>${f(m)}</td>`).join('')+(sum!=null?`<td>${sum}</td>`:'<td></td>'),sm=g=>W0(ms.reduce((s,m)=>s+g(m),0));
  return `<h4>${de?'Heizkörper':'Grzejniki'}</h4><div class="tscroll"><table><tr><th></th>${ms.map(m=>`<th>${m.wi+1}${m.k}</th>`).join('')}<th>Σ</th></tr>`+
  `<tr><td>${de?'Typ · L × H':'Typ · dł. × wys.'}</td>${c(m=>`${m.ri.type} · ${Math.round(m.ri.L)}×${Math.round(m.ri.Hr)}`)}</tr>`+
  `<tr><td>${de?'Normleistung 75/65/20':'Moc 75/65/20'}</td>${c(m=>W0(m.Qn75),sm(m=>m.Qn75))}</tr>`+
  `<tr><td>${de?'Frei bei':'Bez obudowy przy'} ${B.Tf}/${B.Tr}/${r.Ti}</td>${c(m=>W0(m.Qbare),sm(m=>m.Qbare))}</tr>`+
  `<tr class="sum"><td>${de?'Mit Verkleidung':'Z obudową'}</td>${c(m=>W0(m.Q),sm(m=>m.Q))}</tr>`+
  `<tr><td>${de?'Im Vergleich zu frei':'Względem gołego'}</td>${c(m=>Math.round(m.ratio*100)+'%',Math.round(A.ratio*100)+'%')}</tr>`+
  `<tr><td>${de?'Luftstrom (m³/h)':'Przepływ powietrza (m³/h)'}</td>${c(m=>Math.round(m.V))}</tr>`+
  `<tr><td>${de?'Lufterwärmung (K)':'Podgrzanie powietrza (K)'}</td>${c(m=>'+'+N1(m.dT))}</tr>`+
  `<tr><td>${de?'Einlass / Auslass wirksam (cm²)':'Wlot / wylot efekt. (cm²)'}</td>${c(m=>Math.round(m.aIn)+' / '+Math.round(m.aOut))}</tr>`+
  `<tr><td>${de?'Verlust Wand dahinter (W)':'Strata w ścianę za grzejnikiem (W)'}</td>${c(m=>W0(m.loss))}</tr>`+
  `<tr><td>${de?'Luftspalt vor dem Heizkörper (cm)':'Szczelina przed grzejnikiem (cm)'}</td>${c(m=>`<span class="${m.ri.front<3?'bad2':''}">${N1(m.ri.front)}</span>`)}</tr>`+
  `<tr><td>${de?'Wasserdurchfluss (l/h)':'Przepływ wody (l/h)'}</td>${c(m=>Math.round(m.lph),sm(m=>m.lph))}</tr></table></div>`+
  `<p>${de?'Leistung nach EN 442: Q = Qn·(ΔT_log/49,8)^n; Normleistungen nach Herstellerkatalog (Purmo/Kermi). Verkleidung: Kaminzug Δp = ρ·g·h·ΔT/T, Öffnungen und Spalt am Heizkörper in Reihe, Strahlung durch die offene Front. Wasserdurchfluss für den hydraulischen Abgleich.':'Moc wg EN 442: Q = Qn·(ΔT_log/49,8)^n; moce nominalne z katalogów producentów (Purmo/Kermi). Obudowa: ciąg kominowy Δp = ρ·g·h·ΔT/T, otwory i szczelina przy grzejniku szeregowo, promieniowanie przez otwarty front. Przepływ wody do regulacji hydraulicznej (zawory).'}</p>`;}
function roomHTML(A){const de=lang==='de',L=A.load,r=L.rows,row=(a,b,v)=>`<tr><td>${de?b:a}</td><td>${W0(v)} W</td></tr>`;
  return `<h4>${de?'Heizlast nach Bauteilen':'Straty ciepła według przegród'}</h4><table>`+
  row(`Ściany zewn. (U ${N2(L.Uo)}, ${N1(L.Aop)} m²)`,`Außenwände (U ${N2(L.Uo)}, ${N1(L.Aop)} m²)`,r.wall)+
  row(`Mur za grzejnikami (U ${N2(L.Un)}, ${N1(L.An)} m²)`,`Wand hinter Heizkörpern (U ${N2(L.Un)}, ${N1(L.An)} m²)`,r.niche)+
  row(`Okna (U ${N2(L.Uw)}, ${N1(L.Aw)} m²)`,`Fenster (U ${N2(L.Uw)}, ${N1(L.Aw)} m²)`,r.win)+(L.Ad?row(`Drzwi zewn. (${N1(L.Ad)} m²)`,`Außentüren (${N1(L.Ad)} m²)`,r.door):'')+
  row('Podłoga','Boden',r.floor)+row('Strop','Decke',r.ceil)+(r.stair?row('Ściana do nieogrzewanego','Wand zu unbeheizt',r.stair):'')+
  row(`Wentylacja (${N1(L.V)} m³)`,`Lüftung (${N1(L.V)} m³)`,r.vent)+(r.reheat?row('Nagrzewanie','Aufheizen',r.reheat):'')+
  `<tr class="sum"><td>${de?'Summe':'Razem'}</td><td>${W0(L.tot)} W</td></tr></table>`+
  `<p>${de?'Außenwände automatisch aus dem Plan: eine Wand, die an einen anderen Raum grenzt (bis 70 cm Abstand), zählt als Innenwand. Decke und Boden zählen nur zur unbeheizten Seite des Gebäudes. Φ = Σ (U + ΔU)·A·(θi − θe)·b + 0,34·n·V·(θi − θe).':'Ściany zewnętrzne liczone automatycznie z planu: ściana stykająca się z innym pomieszczeniem (do 70 cm odstępu) jest wewnętrzna. Podłoga i strop liczą się tylko od strony nieogrzewanej części budynku. Φ = Σ (U + ΔU)·A·(θi − θe)·b + 0,34·n·V·(θi − θe).'}</p>`;}
function bldHTML(){const de=lang==='de',BC=buildingCalc(phiFn);let h=`<h4>${de?'Gebäude gesamt':'Cały budynek'}</h4><div class="tscroll"><table><tr><th>${de?'Raum':'Pomieszczenie'}</th><th>${de?'Bedarf':'Potrzeba'}</th><th>${de?'Leistung':'Moc'}</th><th>%</th></tr>`;
  for(const f of PRJ.floors){const rs=BC.rows.filter(x=>x.r.floor===f.id);if(!rs.length)continue;h+=`<tr><td colspan="4" style="font-weight:600;color:var(--mute)">${esc(f.name)}</td></tr>`;
    for(const {r,c} of rs){const pc=Math.round(c.cover*100);h+=`<tr><td><button type="button" class="lnk" data-goroom="${r.id}">${esc(r.name)}</button></td><td>${W0(c.load.tot)} W</td><td>${W0(c.Q)} W</td><td class="${pc>=100?'ok2':'bad2'}">${pc}%</td></tr>`;}}
  h+=`<tr class="sum"><td>${de?'Summe':'Razem'}</td><td>${W0(BC.L)} W</td><td>${W0(BC.Q)} W</td><td class="${BC.cover>=1?'ok2':'bad2'}">${Math.round(BC.cover*100)}%</td></tr></table></div>`;return h;}
function hud(){const A=RC(),de=lang==='de',pc=Math.round(A.ratio*100),cl=pc>=95?'ok':pc>=85?'mid':'bad',cv=Math.round(A.cover*100),cc=cv>=100?'ok':cv>=90?'mid':'bad',m=HM(),bal=A.Q-A.load.tot;
  const bn=m?(m.bott==='in'?(de?'Einlass':'wlot'):(de?'Auslass':'wylot')):'–';
  $('hud').innerHTML=`<div class="big"><small>${de?'Leistung Raum':'Moc pokoju'}</small><b class="${cl}">${W0(A.Q)} W · ${pc}%</b></div><div><small>${de?'Heizlast':'Potrzeba pokoju'}</small><b>${W0(A.load.tot)} W</b></div><div><small>${de?'Deckung':'Pokrycie'}</small><b class="${cc}">${cv}% · ${bal>=0?'+':'−'}${W0(Math.abs(bal))}</b></div><div><small>${de?'Luft':'Powietrze'} ${PRJ.act.cov||''} · ${de?'Engpass':'gardło'}</small><b>${m?Math.round(m.V)+' m³/h · '+bn:'–'}</b></div>`;
  const Lr=A.load,mini=$('roomMini');if(mini)mini.innerHTML=roomMiniSVG()+`<p>${de?'Volumen':'Kubatura'} <b>${N1(Lr.V)} m³</b> · ${de?'Boden':'Podłoga'} <b>${N1(Lr.Af)} m²</b> · ${de?'Fenster':'Okna'} <b>${N1(Lr.Aw)} m²</b> · ${de?'Außenwand':'Ściana zewn.'} <b>${N1(Lr.Ag)} m²</b> · ${de?'Heizlast':'Potrzeba'} <b>${W0(Lr.tot)} W</b></p><div class="addrow"><button class="btn sec" type="button" data-go="pokoj">${de?'Raum in 3D':'Pokój w 3D'}</button><button class="btn sec" type="button" data-go="mapa">${de?'Grundriss':'Plan piętra'}</button></div>`;
  const sH=sumHTML(A),rH=radHTML(A),bH=roomHTML(A);$('calc').innerHTML=sH+rH;const cR=$('calcR');if(cR)cR.innerHTML=sH+rH;const cP=$('calcP');if(cP)cP.innerHTML=sH+bH;const cB=$('calcB');if(cB)cB.innerHTML=bldHTML();
  wallWarn();}
document.addEventListener('click',e=>{const g=e.target.closest('[data-go],[data-goroom]');if(!g)return;if(g.dataset.goroom){PRJ.act.room=g.dataset.goroom;PRJ.act.wi=Math.max(0,room().walls.findIndex(w=>w.items.some(i=>i.t==='cov')));PRJ.act.cov=null;changed('all');return;}
  view=g.dataset.go;render(true);$('stage').scrollIntoView({behavior:'smooth',block:'start'});});

// ---- projects: state, autosave, local + cloud (db) projects, short codes, text code, file ----
// ---- context strip under the picture: settings for the current view ----
function ctxUI(){const c=$('ctx'),de=lang==='de',r=room(),B=(l,pr,attr)=>`<button type="button" class="chipb" ${attr} aria-pressed="${!!pr}">${l}</button>`;let h='';
  if(view==='mapa'&&MAP.sk){const sk=MAP.sk;h=`<div class="cg"><span class="cl">${de?'Skizze':'Szkic'}</span>${B(de?'Rechte Winkel':'Kąty proste',sk.ortho,'data-sko="1"')}${B(de?'Punkt zurück':'Cofnij punkt',0,'data-sku="1"')}${sk.pts.length>2?B(de?'Raum schließen':'Zamknij pokój',1,'data-skc="1"'):''}${B(de?'Abbrechen':'Anuluj',0,'data-skx="1"')}</div>`+
      `<div class="cg"><span class="cl">${de?'Nächste Wand':'Następna ściana'}</span><input class="cin" id="skLen" type="number" inputmode="decimal" min="10" max="5000" placeholder="cm">${[['r','→'],['d','↓'],['l','←'],['u','↑']].map(([k,l])=>B(l,0,`data-skd="${k}"`)).join('')}</div>`+
      `<p class="hint">${de?'Tippe die Ecken des Raumes nacheinander an – sie verbinden sich automatisch. Oder gib die Wandlänge ein und wähle die Richtung. Tippe auf den ersten Punkt, um den Raum zu schließen.':'Stukaj kolejne narożniki pokoju – połączą się same. Albo wpisz długość ściany i wybierz kierunek strzałką. Stuknij pierwszy punkt, aby zamknąć pokój.'} ${sk.pts.length?(de?'Punkte: ':'Punkty: ')+sk.pts.length:''}</p>`;}
  else if(view==='mapa'){const fid=MAP.floor||r.floor,w=r.walls[PRJ.act.wi];h=`<div class="cg">${PRJ.floors.map(f=>B(esc(f.name),f.id===fid,`data-mf="${f.id}"`)).join('')}${B('+ '+(de?'Etage':'Piętro'),0,'data-ma="floor"')}</div><div class="cg">${B('✏ '+(de?'Raum skizzieren':'Szkicuj pokój'),0,'data-ma="sketch"')}${B('+ '+(de?'Rechteck':'Prostokąt'),0,'data-ma="room"')}</div>`;
    if(r.floor===fid&&w){h+=`<div class="cg"><span class="cl"><b>${esc(r.name)}</b> · ${de?'Wand':'Ściana'} ${PRJ.act.wi+1}</span><input class="cin" id="wlen" type="number" inputmode="decimal" min="20" max="5000" value="${Math.round(wallLen(r,PRJ.act.wi))}"><span class="cl">cm</span></div>`+
      `<div class="cg">${B('+ '+(de?'Fenster':'Okno'),0,'data-ai="win"')}${B('+ '+(de?'Tür':'Drzwi'),0,'data-ai="door"')}${B('+ '+(de?'Kamin':'Kominek'),0,'data-ai="fire"')}${B('+ '+(de?'Verkleidung':'Obudowa'),0,'data-ai="cov"')}${PRJ.act.item?B(de?'Element löschen':'Usuń element',0,'data-ai="del"'):''}${B(P.delR===r.id?(de?'Wirklich löschen?':'Na pewno usunąć?'):(de?'Raum löschen':'Usuń pokój'),P.delR===r.id,'data-ai="room"')}</div>`;}
    h+=`<p class="hint">${de?'Wand antippen, Fenster / Tür / Verkleidung hinzufügen und mit dem Finger entlang der Wand schieben. Raum ziehen zum Verschieben, zweimal tippen zum Öffnen.':'Stuknij ścianę, dodaj okno, drzwi albo obudowę i przesuń je palcem wzdłuż ściany. Przeciągnij pokój, aby go przesunąć; stuknij 2×, aby wejść.'}</p>`;}
  else if(view==='kaseton'){if(!CUR.gaps.length)h=`<p class="hint">${de?'An dieser Wand gibt es keinen Abschnitt zwischen zwei Verkleidungen.':'Na tej ścianie nie ma odcinka między dwiema obudowami.'}</p>`;else{const gi=Math.min(+P.kas||0,CUR.gaps.length-1),G=CUR.gaps[gi],g=G.g,th=+g.th||1.8;
    h=`<div class="cg"><span class="cl">${de?'Abschnitt':'Odcinek'}</span>${CUR.gaps.map((x,i)=>B(x.a+'–'+x.b,i===gi,`data-kg="${i}"`)).join('')}</div>`+
      `<div class="cg"><span class="cl">${de?'Ausführung':'Wykonanie'}</span>${[['full',de?'Bündig mit Verkleidung':'Równo z obudowami'],['panel',de?'Kassette an der Wand':'Kaseton na ścianie'],['wall',de?'Nackte Wand':'Goła ściana'],['sep',de?'Getrennt':'Osobno']].map(([m,l])=>B(l,g.mode===m,`data-km="${m}"`)).join('')}</div>`;
    if(g.mode==='panel')h+=`<div class="cg"><span class="cl">${de?'Dicke':'Grubość'}</span>${[1.8,3,5,8].map(t=>B(String(t).replace('.',',')+' cm',Math.abs(th-t)<.01,`data-kt="${t}"`)).join('')}</div>`;
    if(g.mode==='panel'||g.mode==='wall')h+=`<div class="cg"><span class="cl">${de?'Fensterbank-Auflage':'Podparcie parapetu'}</span>${[['kon',de?'Konsolen':'Konsole'],['flat',de?'Flachstahl':'Płaskownik'],['none',de?'Ohne':'Bez']].map(([m,l])=>B(l,g.sup===m,`data-ks="${m}"`)).join('')}</div>`;
    if(g.mode!=='sep')h+=`<div class="cg"><span class="cl">${de?'Steckdosen':'Gniazdka'}</span><span class="num">${B('−',0,'data-kn="-1"')}<b>${g.sock||0}</b>${B('+',0,'data-kn="1"')}</span></div>`;
    const len=Math.round(G.xb-G.xa),ths=String(th).replace('.',',');
    h+=`<p class="hint">${{full:de?`Front ${len} cm bündig mit den Verkleidungen (Tiefe ${DIM.depth} cm), durchgehende Fensterbank.`:`Front ${len} cm równo z obudowami (głębokość ${DIM.depth} cm), parapet ciągły.`,
      panel:de?`Flache Kassette ${ths} cm dick direkt an der Wand, die Fensterbank läuft darüber durch.`:`Płaski kaseton o grubości ${ths} cm przykręcony do ściany, parapet biegnie nad nim.`,
      wall:de?'Keine Kassette, nur die verlängerte Fensterbank über der Wand.':'Bez kasetonu, tylko przedłużony parapet nad ścianą.',
      sep:de?'Zwei getrennte Verkleidungen, die Fensterbank ist hier unterbrochen.':'Dwie osobne obudowy, parapet jest tu przerwany.'}[g.mode]}${(g.mode==='panel'||g.mode==='wall')&&g.sup==='none'&&len>60?(de?' Über 60 cm ohne Auflage kann sich die Fensterbank durchbiegen.':' Ponad 60 cm bez podparcia parapet może się uginać.'):''}</p>`;}}
  else if(COVVIEWS.includes(view)){const ks=Object.keys(COV);if(ks.length>1)h=`<div class="cg"><span class="cl">${de?'Verkleidung':'Obudowa'}</span>${ks.map(k=>B((PRJ.act.wi+1)+k,k===PRJ.act.cov,`data-ck="${k}"`)).join('')}</div>`;}
  else if(view==='pokoj')h=`<div class="cg"><span class="cl">${de?'Blick':'Widok'}</span>${[['okno',(de?'Wand ':'Ściana ')+(PRJ.act.wi+1)],['rog',de?'Ecke':'Narożnik'],['bok',de?'Seite':'Bok'],['gora',de?'Oben':'Z góry']].map(([m,l])=>B(l,0,`data-lk="${m}"`)).join('')}</div>`;
  else if(view==='budynek')h=`<div class="cg"><span class="cl">${de?'Etage':'Piętro'}</span>${[['all',de?'Alle':'Wszystkie']].concat(PRJ.floors.map(f=>[f.id,esc(f.name)])).map(([id,n])=>B(n,(MAP.f3||'all')===id,`data-fl="${id}"`)).join('')}</div><p class="hint">${de?'Raum antippen, um ihn zu öffnen.':'Stuknij pokój, aby do niego wejść.'}</p>`;
  c.innerHTML=h;}
$('ctx').addEventListener('change',e=>{if(e.target.id==='wlen'){const v=parseFloat(String(e.target.value).replace(',','.'));if(v>=20){setWallLen(room(),PRJ.act.wi,v);changed('all');}}});
$('ctx').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='skLen'){const b=$('ctx').querySelector('[data-skd="r"]');if(b)b.focus();}});
$('ctx').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,de=lang==='de',G=CUR.gaps[Math.min(+P.kas||0,CUR.gaps.length-1)];
  if(d.mf){MAP.floor=d.mf;const on=PRJ.rooms.find(x=>x.floor===MAP.floor);if(on&&room().floor!==MAP.floor){PRJ.act.room=on.id;PRJ.act.cov=null;}changed('all');}
  else if(d.ma==='room'){const nr=addRoom(MAP.floor||room().floor);PRJ.act.room=nr.id;PRJ.act.wi=0;PRJ.act.cov=null;changed('all');}
  else if(d.ma==='sketch'){MAP.sk={pts:[],ortho:true,hover:null};P.delR=null;render(false);}
  else if(d.sko){MAP.sk.ortho=!MAP.sk.ortho;ctxUI();}
  else if(d.sku){MAP.sk.pts.pop();mapRefresh();ctxUI();}
  else if(d.skc){finishSketch();}
  else if(d.skx){MAP.sk=null;render(false);}
  else if(d.skd){const L=parseFloat(String(($('skLen')||{}).value||'').replace(',','.'));if(!(L>0))return;const sk=MAP.sk;if(!sk.pts.length){const fid=MAP.floor||room().floor,on=PRJ.rooms.filter(x=>x.floor===fid);sk.pts.push(on.length?[Math.max(...on.map(x=>x.x+x.w))+50,Math.min(...on.map(x=>x.y))]:[0,0]);}
    const lp=sk.pts[sk.pts.length-1],v={r:[1,0],d:[0,1],l:[-1,0],u:[0,-1]}[d.skd],np=[lp[0]+v[0]*L,lp[1]+v[1]*L],f=sk.pts[0];
    if(sk.pts.length>2&&Math.hypot(np[0]-f[0],np[1]-f[1])<2){finishSketch();return;}sk.pts.push(np);render(false);setTimeout(()=>{const i=$('skLen');if(i)i.focus()},50);}
  else if(d.ai==='room'){const r=room();if(P.delR!==r.id){P.delR=r.id;ctxUI();return;}if(PRJ.rooms.length<2){P.delR=null;ctxUI();return;}PRJ.rooms=PRJ.rooms.filter(x=>x!==r);P.delR=null;PRJ.act.room=PRJ.rooms[0].id;PRJ.act.wi=0;PRJ.act.cov=null;changed('all');}
  else if(d.ai==='del'){const w=room().walls[PRJ.act.wi];w.items=w.items.filter(i=>i.id!==PRJ.act.item);PRJ.act.item=null;changed('all');}
  else if(d.ai){addItem(d.ai);changed('all');}
  else if(d.ma==='floor'){const top=PRJ.floors[PRJ.floors.length-1];const f={id:'f'+uid(),name:(de?'Etage ':'Piętro ')+PRJ.floors.length,h:top.h};PRJ.floors.push(f);MAP.floor=f.id;changed('all');}
  else if(d.kg!=null){P.kas=+d.kg;render(false);}
  else if(d.km&&G){G.g.mode=d.km;if(!G.g.th)G.g.th=1.8;changed('all');}
  else if(d.kt&&G){G.g.th=+d.kt;changed('all');}
  else if(d.ks&&G){G.g.sup=d.ks;changed('all');}
  else if(d.kn&&G){G.g.sock=Math.max(0,Math.min(4,(+G.g.sock||0)+(+d.kn)));changed('all');}
  else if(d.ck){PRJ.act.cov=d.ck;rbarUI();render(false);opts();}
  else if(d.lk){if(R3.ctx)R3.ctx.look(d.lk);}
  else if(d.fl){MAP.f3=d.fl;ctxUI();reR();}});
// ---- touch safety: no click after a scroll gesture; sliders move only on a sideways drag or with − / + ----
let PD=null;document.addEventListener('pointerdown',e=>{PD=[e.clientX,e.clientY]},true);
document.addEventListener('click',e=>{if(PD&&e.isTrusted&&e.detail!==0&&Math.hypot(e.clientX-PD[0],e.clientY-PD[1])>10){e.stopPropagation();e.preventDefault();}},true);
function enhanceSliders(){document.querySelectorAll('.sl input[type=range]').forEach(inp=>{if(inp.dataset.enh)return;inp.dataset.enh=1;
  const w=document.createElement('div');w.className='slw';inp.parentNode.insertBefore(w,inp);
  const step=d=>{const s=+inp.step||1,v=Math.min(+inp.max,Math.max(+inp.min,Math.round((+inp.value+d*s)/s)*s));inp.value=v;inp.dispatchEvent(new Event('input',{bubbles:true}));};
  const mk=(t,d)=>{const b=document.createElement('button');b.type='button';b.className='slb';b.textContent=t;b.setAttribute('aria-label',t);b.addEventListener('click',()=>step(d));return b;};
  w.append(mk('−',-1),inp,mk('+',1));inp.style.pointerEvents='none';
  let st=null;w.addEventListener('pointerdown',e=>{if(e.target.closest('.slb'))return;st={x:e.clientX,y:e.clientY,id:e.pointerId,drag:false};});
  w.addEventListener('pointermove',e=>{if(!st||st.id!==e.pointerId)return;const dx=e.clientX-st.x,dy=e.clientY-st.y;
    if(!st.drag){if(Math.abs(dx)>6&&Math.abs(dx)>Math.abs(dy)*1.3){st.drag=true;try{w.setPointerCapture(e.pointerId)}catch(_){}}else{if(Math.abs(dy)>8)st=null;return;}}
    const r=inp.getBoundingClientRect(),f=Math.min(1,Math.max(0,(e.clientX-r.left-8)/Math.max(1,r.width-16))),s=+inp.step||1,v=+inp.min+Math.round(f*(inp.max-inp.min)/s)*s;
    if(+inp.value!==v){inp.value=v;inp.dispatchEvent(new Event('input',{bubbles:true}));}});
  const end=()=>{st=null};w.addEventListener('pointerup',end);w.addEventListener('pointercancel',end);});}
// ---- projects: state, autosave ----
function getUI(){return {view,ci,vent,frez,frame:P.frame,ch:P.ch,led:P.led,ledColor:P.ledColor,kas:P.kas,sillVent:P.sillVent,inlet:P.inlet,inH:P.inH,refl:P.refl,fans:P.fans,outW:Object.assign({},P.outW),outLen:P.outLen,inSz:Object.assign({},P.inSz),inLen:P.inLen,psx:PSC.x,psy:PSC.y,wzm:P.wzm};}
function getState(){return {v:3,prj:JSON.parse(JSON.stringify(PRJ)),ui:getUI()};}
function sanitize(p){if(!p||!Array.isArray(p.rooms)||!p.rooms.length||!Array.isArray(p.floors)||!p.floors.length)return null;const d=defaultProject();
  p.building=Object.assign(d.building,p.building||{});
  p.floors=p.floors.filter(f=>f&&f.id).map(f=>Object.assign({name:'Piętro',h:320},f));
  p.rooms=p.rooms.filter(r=>r&&r.id).map(r=>{const n=Object.assign(defaultRoom(),r);if(!Array.isArray(r.pts)||r.pts.length<3)n.pts=rectPts(+r.x||0,+r.y||0,+r.w||500,+r.d||450);if(!Array.isArray(n.walls))n.walls=[];
    n.walls=n.walls.map(w=>Object.assign({sill:58,depth:21,rad:50,radB:6,items:[]},w));n.walls.forEach(w=>{w.items=(w.items||[]).filter(i=>i&&i.t&&isFinite(+i.x)&&isFinite(+i.w));w.items.forEach(i=>{if(!i.id)i.id='i'+uid();if(i.t==='cov'){i.rad=Object.assign(RAD_DEF(),i.rad||{});i.gap=Object.assign(GAP_DEF(),i.gap||{});}});});
    if(!Array.isArray(n.ext))n.ext=[];normRoom(n);if(!p.floors.some(f=>f.id===n.floor))n.floor=p.floors[0].id;n.styleOv=n.styleOv||{};if(!STYLES.some(s=>s.id===n.style))n.style='kamyki';return n;});
  if(p.act.wi==null)p.act.wi=0;
  p.act=Object.assign({room:p.rooms[0].id,wi:0,cov:null,gap:0},p.act||{});if(!p.rooms.some(r=>r.id===p.act.room))p.act.room=p.rooms[0].id;return p;}
function setState(st){if(!st||typeof st!=='object')return false;const num=(v,a,b,d)=>{v=+v;return isFinite(v)?Math.min(b,Math.max(a,v)):d};
  let np,u;if(st.v===3){np=sanitize(JSON.parse(JSON.stringify(st.prj)));u=st.ui||{};}else{np=sanitize(migrateOld(st));u=st;}
  if(!np)return false;PRJ=np;MAP.floor=null;
  if(['mapa','sciana','zblizenie','kaseton','bok','parapet','przekroj','3d','pokoj','budynek'].includes(u.view))view=u.view;
  ci=num(u.ci,0,COLORS.length-1,ci)|0;vent=u.vent!==false;if(['brak','faza','wal','klasyk','rowek'].includes(u.frez))frez=u.frez;
  P.frame=num(u.frame,4,8,5);P.ch=num(u.ch,-4,8,0);P.led=!!u.led;if(/^#[0-9a-fA-F]{6}$/.test(u.ledColor||''))P.ledColor=u.ledColor;
  P.kas=num(u.kas,0,20,0);if(u.sillVent in OUTS)P.sillVent=u.sillVent;if(u.inlet in INS)P.inlet=u.inlet;P.inH=num(u.inH,3,14,8);P.refl=u.refl!==false;P.fans=!!u.fans;P.wzm=u.wzm==='cov'?'cov':'room';
  const merge=(t,o)=>{if(!o||typeof o!=='object')return;for(const k in t)if(k in o&&typeof o[k]==='number')t[k]=o[k];};
  if(u.inSz)merge(P.inSz,u.inSz);else if(u.inH!=null)P.inSz.szczelina=P.inH;if(u.outW)merge(P.outW,u.outW);P.outLen=num(u.outLen,40,130,100);P.inLen=num(u.inLen,30,100,100);
  PSC.x=num(u.psx,.6,1.6,1);PSC.y=num(u.psy,.6,1.6,1);
  $('frame').value=P.frame;$('bars').value=P.ch;$('psx').value=Math.round(PSC.x*100);$('psy').value=Math.round(PSC.y*100);$('ledx').value=P.ledColor;
  applyWall();buildForms();rbarUI();optUI();ledUI();paint();opts();render(true);return true;}
let svT=0;function autosave(){clearTimeout(svT);svT=setTimeout(()=>{try{localStorage.setItem('ixState',JSON.stringify(getState()))}catch(e){}},400);}
const _render=render;render=function(a){_render(a);autosave();};
async function packCode(st){const raw=new TextEncoder().encode(JSON.stringify(st));let bytes=raw,tag='J';
  try{if(window.CompressionStream){const cs=new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate-raw'));bytes=new Uint8Array(await new Response(cs).arrayBuffer());tag='Z';}}catch(e){bytes=raw;tag='J';}
  let b='';for(const x of bytes)b+=String.fromCharCode(x);return 'IX1'+tag+'.'+btoa(b).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');}
async function unpackCode(code){const m=/^IX1([JZ])\.([A-Za-z0-9_-]+)$/.exec(code.replace(/\s+/g,''));if(!m)return null;
  const bin=atob(m[2].replace(/-/g,'+').replace(/_/g,'/')+'==='.slice((m[2].length+3)%4));const bytes=Uint8Array.from(bin,c=>c.charCodeAt(0));
  let out=bytes;if(m[1]==='Z'){const ds=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'));out=new Uint8Array(await new Response(ds).arrayBuffer());}
  return JSON.parse(new TextDecoder().decode(out));}
const pjT=(pl,de)=>lang==='de'?de:pl;
let cdb=null,cuid=null,canOwn=false;
try{if(window.claude&&claude.use)Promise.all([claude.use('db'),claude.use('user')]).then(async([d,u])=>{if(!d)return;cdb=d;try{cuid=u?await u.id():null}catch(e){}try{canOwn=u?!!(await u.isOwner()):false}catch(e){}pjRefresh();}).catch(()=>{});}catch(e){}
function localProjects(){try{return JSON.parse(localStorage.getItem('ixProjects')||'{}')}catch(e){return {}}}
function saveLocal(name,st,code){const all=localProjects();all[name]={st,code:code||all[name]?.code||'',t:Date.now()};try{localStorage.setItem('ixProjects',JSON.stringify(all))}catch(e){}}
const slug=n=>n.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60)||'projekt';
function newCode(){const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let c='IX-';const r=crypto.getRandomValues(new Uint8Array(6));for(const x of r)c+=A[x%A.length];return c;}
let cloudList=[];
async function pjRefresh(){cloudList=[];if(cdb&&cuid){try{const q=await cdb.collection('data/users/'+cuid).get();cloudList=q.docs.filter(d=>d.id.startsWith('p_')).map(d=>Object.assign({id:d.id},d.data()));}catch(e){}}
  const loc=localProjects(),map=new Map();for(const n in loc)map.set(n,{name:n,st:loc[n].st,code:loc[n].code,t:loc[n].t,where:'local'});
  for(const c of cloudList)if(c&&c.name)map.set(c.name,{name:c.name,st:c.st,code:c.code||'',t:c.t||0,where:'cloud'});
  const items=[...map.values()].sort((a,b)=>(b.t||0)-(a.t||0)),L=$('pjList');L.innerHTML='';
  if(!items.length){const p=document.createElement('p');p.className='pjs';p.textContent=pjT('Brak zapisanych projektów.','Noch keine gespeicherten Projekte.');L.appendChild(p);return;}
  for(const it of items){const row=document.createElement('div');row.className='pji';const b=document.createElement('b');b.textContent=it.name;const sm=document.createElement('small');
    sm.textContent=(it.code?it.code+' · ':'')+(it.where==='cloud'?pjT('konto (wszystkie urządzenia)','Konto (alle Geräte)'):pjT('to urządzenie','dieses Gerät'))+(it.t?' · '+new Date(it.t).toLocaleDateString():'');b.appendChild(sm);
    const lo=document.createElement('button');lo.type='button';lo.textContent=pjT('Wczytaj','Laden');lo.onclick=()=>{if(setState(it.st)){$('pjName').value=it.name;$('pjStat').textContent=pjT('Wczytano: ','Geladen: ')+it.name;}};
    const de=document.createElement('button');de.type='button';de.textContent='✕';de.setAttribute('aria-label',pjT('Usuń','Löschen'));de.onclick=async()=>{const all=localProjects();delete all[it.name];try{localStorage.setItem('ixProjects',JSON.stringify(all))}catch(e){}
      if(cdb&&cuid){try{await cdb.collection('data/users/'+cuid).doc('p_'+slug(it.name)).delete()}catch(e){}}pjRefresh();};
    row.append(b,lo,de);L.appendChild(row);}}
$('pjSaveB').addEventListener('click',async()=>{const name=($('pjName').value||'').trim()||pjT('Projekt ','Projekt ')+new Date().toLocaleString();const st=getState(),stat=$('pjStat');
  const prev=localProjects()[name];let code=prev&&prev.code||'';saveLocal(name,st,code);stat.textContent=pjT('Zapisano na tym urządzeniu.','Auf diesem Gerät gespeichert.');
  if(cdb&&cuid){try{if(canOwn){if(!code)code=newCode();await cdb.doc('codes/'+code).set({name,st,t:Date.now()});}
      await cdb.collection('data/users/'+cuid).doc('p_'+slug(name)).set({name,st,code,t:Date.now()});saveLocal(name,st,code);
      stat.textContent='';const a=document.createElement('span');a.textContent=pjT('Zapisano na koncie, widoczne na wszystkich Twoich urządzeniach. ','Im Konto gespeichert, auf allen deinen Geräten sichtbar. ');stat.appendChild(a);
      if(code){const c=document.createElement('span');c.className='pjcode';c.textContent=code;stat.append(pjT('Kod: ','Code: '),c);}}
    catch(e){stat.textContent=pjT('Zapisano na tym urządzeniu (konto niedostępne).','Auf diesem Gerät gespeichert (Konto nicht erreichbar).');}}
  pjRefresh();});
$('pjCodeB').addEventListener('click',async()=>{const v=($('pjCode').value||'').trim(),stat=$('pjStat');if(!v)return;
  try{if(/^IX1[JZ]\./.test(v)){const st=await unpackCode(v);if(st&&setState(st)){stat.textContent=pjT('Wczytano ustawienia z kodu.','Einstellungen aus dem Code geladen.');return;}}
    const code=v.toUpperCase().replace(/[^A-Z0-9-]/g,'');if(/^IX-[A-Z0-9]{6}$/.test(code)){if(!cdb){stat.textContent=pjT('Krótki kod działa tylko w aplikacji na claude.ai po zalogowaniu. Użyj długiego kodu tekstowego.','Kurzcodes funktionieren nur in der App auf claude.ai (angemeldet). Bitte den langen Textcode verwenden.');return;}
      const d=await cdb.doc('codes/'+code).get();if(d.exists&&setState(d.data().st)){$('pjName').value=String(d.data().name||'');stat.textContent=pjT('Wczytano projekt ','Projekt geladen: ')+code;return;}}
    stat.textContent=pjT('Nie rozpoznano kodu.','Code nicht erkannt.');}catch(e){stat.textContent=pjT('Nie udało się wczytać kodu.','Code konnte nicht geladen werden.');}});
$('pjCopy').addEventListener('click',async()=>{const code=await packCode(getState()),stat=$('pjStat');$('pjCode').value=code;
  try{await navigator.clipboard.writeText(code);stat.textContent=pjT('Kod skopiowany – wklej go w wiadomości.','Code kopiert – in eine Nachricht einfügen.');}catch(e){stat.textContent=pjT('Kod jest w polu powyżej – zaznacz i skopiuj.','Der Code steht im Feld oben – markieren und kopieren.');$('pjCode').select();}});
$('pjFile').addEventListener('click',async()=>{const name=(($('pjName').value||'').trim()||'projekt'),data=JSON.stringify(Object.assign({name},getState()),null,1),fn='IX_projekt_'+slug(name)+'.json';
  if(dl){try{await dl.save({filename:fn,data});$('pjStat').textContent=fn}catch(e){}return}
  try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'application/json'}));a.download=fn;document.body.appendChild(a);a.click();a.remove();$('pjStat').textContent=fn}catch(e){}});
$('pjFileIn').addEventListener('change',async e=>{const f=e.target.files&&e.target.files[0];if(!f)return;try{const st=JSON.parse(await f.text());if(setState(st)){if(st.name)$('pjName').value=String(st.name);$('pjStat').textContent=pjT('Wczytano plik: ','Datei geladen: ')+f.name;}}catch(err){$('pjStat').textContent=pjT('To nie jest plik projektu.','Keine Projektdatei.');}e.target.value='';});

let hT=0,hSeq=0;
function heat(){clearTimeout(hT);const seq=++hSeq;hT=setTimeout(async()=>{let fresh=false;const cur=room(),order=[cur].concat(PRJ.rooms.filter(r=>r!==cur));
  try{for(const r of order)for(let wi=0;wi<r.walls.length;wi++){if(!r.walls[wi].items.some(i=>i.t==='cov'))continue;
      const jobs=withWall(r,wi,()=>Object.keys(COV).map(k=>{const key=phiKey(r.id,wi,k);return PHI[key]==null?[key,openFraction(styleOf(k),k)]:null}).filter(Boolean));
      for(const [key,pr] of jobs){const op=await pr;if(seq!==hSeq)return;PHI[key]=op;fresh=true;}
      if(fresh&&r===cur&&wi===3){}}}catch(e){return}
  if(seq!==hSeq)return;if(fresh){CALC=null;hud();if(view==='przekroj')_render(false);}
  const k=AK();if(!k){$('popen').textContent='–';$('hfront').textContent='–';$('htxt').textContent='';return;}
  const st=styleOf(k),op=phiFn(room().id,PRJ.act.wi,k),g=geom(st,k),pat=Math.round(op*100),fr=(g.n*g.fw*g.FH*op+(vent?(g.W-14)*2.8:0))/(g.W*SU),f=Math.round(fr*100);
  $('popen').textContent=pat+'%';$('pmeter').style.width=pat+'%';$('hfront').textContent=f+'%';
  const bar=barMM(st),lvl=f>=35?0:f>=22?1:2,col=['#2e7d4f','#c58a1a','#b3261e'][lvl];
  $('hbar').style.width=Math.min(100,f*1.6)+'%';$('hbar').style.background=col;
  const T1={pl:['Dobre oddawanie ciepła. Grzejnik pracuje prawie jak bez obudowy.','Wystarczające, jeśli szczelina pod parapetem i wlot przy podłodze zostają otwarte.','Słabe. Grzejnik straci wyraźnie na mocy: zwęź szprosy, powiększ wzór, poszerz wloty albo wybierz inny wzór.'],
            de:['Gute Wärmeabgabe. Der Heizkörper arbeitet fast wie ohne Verkleidung.','Ausreichend, wenn Lüftungsschlitz und Bodeneinlass offen bleiben.','Schwach. Der Heizkörper verliert deutlich an Leistung: Stege schmaler, Muster größer, Einlässe größer oder anderes Muster wählen.']}[lang][lvl];
  const thin=bar<6?(lang==='de'?' Achtung: Stege unter 6 mm sind für 6-mm-Sperrholz zu dünn.':' Uwaga: szprosy poniżej 6 mm są za cienkie dla sklejki 6 mm.'):'';
  $('htxt').textContent=T1+thin+(lang==='de'?` Offene Fläche gemessen an Verkleidung ${PRJ.act.wi+1}${k}.`:` Prześwit zmierzony na obudowie ${PRJ.act.wi+1}${k}.`);
},220);}
function barMM(id){return Math.round((BASE[id]*Math.min(PSC.x,PSC.y)+P.ch)*2)/2;}
let dl=null;try{if(window.claude&&claude.use)claude.use('downloads').then(x=>{dl=x}).catch(()=>{})}catch(e){}
let lkey='';
function lsel(){$('lcov').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===lkey))}
$('lcov').addEventListener('click',e=>{const b=e.target.closest('button');if(b){lkey=b.dataset.k;lsel()}});lsel();
async function buildLaser(){const s={id:styleOf(lkey)};if(!lkey)throw new Error('no cover');$('ldl').disabled=$('lcp').disabled=true;
  try{return await laserSVG(s.id,lkey,(j,n)=>{$('lstat').textContent=(lang==='de'?'Platte ':'Płyta ')+j+'/'+n+'…'})}finally{$('ldl').disabled=$('lcp').disabled=false}}
function fname(r){const s={id:styleOf(lkey)};return `IX_${slug(room().name)}_sciana${PRJ.act.wi+1}_${s.id}_obudowa-${lkey}_${r.n}x${Math.round(r.pw)}x${Math.round(r.ph)}mm_szprosy${P.ch>=0?'+':''}${P.ch}mm.svg`}
$('ldl').addEventListener('click',async()=>{let r;try{r=await buildLaser()}catch(e){$('lstat').textContent=lang==='de'?'Fehler beim Erzeugen.':'Błąd generowania.';return}
  const name=fname(r),ok=lang==='de'?`Gespeichert: ${name}`:`Zapisano: ${name}`;
  if(dl){try{await dl.save({filename:name,data:r.svg});$('lstat').textContent=ok}catch(e){$('lstat').textContent=e&&e.code==='declined'?(lang==='de'?'Abgebrochen.':'Anulowano.'):(lang==='de'?'Speichern hier nicht möglich – nutze „SVG kopieren“.':'Zapis niedostępny tutaj – użyj „Kopiuj SVG”.')}return}
  try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([r.svg],{type:'image/svg+xml'}));a.download=name;document.body.appendChild(a);a.click();a.remove();$('lstat').textContent=ok}catch(e){$('lstat').textContent='—'}});
$('lpan').addEventListener('click',async()=>{const svg=panelsSVG();if(!svg){$('lstat').textContent=lang==='de'?'Keine Kassetten an dieser Wand.':'Na tej ścianie nie ma kasetonów.';return;}const name=`IX_${slug(room().name)}_sciana${PRJ.act.wi+1}_kasetony.svg`;
  if(dl){try{await dl.save({filename:name,data:svg});$('lstat').textContent=name}catch(e){}return}
  try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));a.download=name;document.body.appendChild(a);a.click();a.remove();$('lstat').textContent=name}catch(e){}});
$('lsill').addEventListener('click',async()=>{if(!CUR.runs.length){$('lstat').textContent=lang==='de'?'Keine Verkleidung an dieser Wand.':'Brak obudów na tej ścianie.';return;}const svg=sillSVG(),name=`IX_${slug(room().name)}_sciana${PRJ.act.wi+1}_parapet_${P.sillVent}.svg`;
  if(dl){try{await dl.save({filename:name,data:svg});$('lstat').textContent=name}catch(e){$('lstat').textContent=lang==='de'?'Abgebrochen.':'Anulowano.'}return}
  try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));a.download=name;document.body.appendChild(a);a.click();a.remove();$('lstat').textContent=name}catch(e){}});
$('lcp').addEventListener('click',async()=>{let r;try{r=await buildLaser()}catch(e){return}
  try{await navigator.clipboard.writeText(r.svg);$('lstat').textContent=lang==='de'?'SVG in die Zwischenablage kopiert.':'SVG skopiowany do schowka.'}catch(e){$('lstat').textContent=lang==='de'?'Kopieren nicht erlaubt.':'Kopiowanie zablokowane.'}});
let rT=0;function soon(){cancelAnimationFrame(rT);rT=requestAnimationFrame(()=>{render(false);opts()})}
$("frame").addEventListener("input",e=>{P.frame=+e.target.value;soon()});
$('bars').addEventListener('input',e=>{P.ch=+e.target.value;soon()});
$('psx').addEventListener('input',e=>{PSC.x=+e.target.value/100;const mo=MOTIF[effStyle()]||[40,40];$('psxV').textContent=Math.round(PSC.x*100)+'% · '+Math.round(mo[0]*PSC.x)+' mm';soon()});$('psy').addEventListener('input',e=>{PSC.y=+e.target.value/100;const mo=MOTIF[effStyle()]||[40,40];$('psyV').textContent=Math.round(PSC.y*100)+'% · '+Math.round(mo[1]*PSC.y)+' mm';soon()});
function opts(){P.vent=vent;hud();
  const st=$('stage');st.classList.toggle('novent',!vent);st.dataset.frez=frez;
  $('vent').setAttribute('aria-pressed',vent);$('warn').classList.toggle('on',!vent);
  $('frez').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===frez));
}
$('lang').addEventListener('click',e=>{const b=e.target.closest('button');if(b){lang=b.dataset.l;P.lang=lang;applyLang();buildForms();rbarUI();paint();optUI();render(false);opts()}});
$('vent').addEventListener('click',()=>{vent=!vent;opts();heat();re3()});
$('frez').addEventListener('click',e=>{const b=e.target.closest('button');if(b){frez=b.dataset.f;opts();re3()}});
function go(d){setStyle(STYLES.findIndex(x=>x.id===effStyle())+d)}
strip.addEventListener('click',e=>{const b=e.target.closest('.chip');if(b)setStyle(+b.dataset.i)});
$('views').addEventListener('click',e=>{const b=e.target.closest('button');if(b){view=b.dataset.v;Z.s=1;Z.x=Z.y=0;render(true)}});
cols.addEventListener('click',e=>{const b=e.target.closest('button');if(b){ci=+b.dataset.c;paint();render(false)}});
MAT.onready=()=>{if(!IS3())render(false);else re3();};
$('prev').addEventListener('click',()=>go(-1));$('next').addEventListener('click',()=>go(1));
document.addEventListener('keydown',e=>{if(e.target.closest('input,textarea'))return;if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)});
let tx=null;const st=$('stage');
let ty=0;st.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
st.addEventListener('touchend',e=>{if(tx===null||IS3()||view==='mapa'||Z.s>1||Z.multi){tx=null;return;}const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;if(Math.abs(dy)>40||Math.abs(dx)<80){tx=null;return;}if(Math.abs(dx)>50)go(dx<0?1:-1);tx=null});
// ---- fullscreen (fills the screen on every phone) + zoom/pan for 2D views ----
const Z={s:1,x:0,y:0,multi:false};
function zApply(){const el=pic.firstElementChild;if(!el||IS3())return;el.style.transformOrigin='0 0';el.style.transform=(Z.s===1&&!Z.x&&!Z.y)?'':`translate(${Z.x}px,${Z.y}px) scale(${Z.s})`;pic.style.touchAction=Z.s>1?'none':'';}
function zClamp(){const r=pic.getBoundingClientRect(),w=r.width,h=r.height;Z.x=Math.min(0,Math.max(w-w*Z.s,Z.x));Z.y=Math.min(0,Math.max(h-h*Z.s,Z.y));}
function zAt(f,cx,cy){const ns=Math.max(1,Math.min(10,Z.s*f)),k=ns/Z.s;Z.x=cx-(cx-Z.x)*k;Z.y=cy-(cy-Z.y)*k;Z.s=ns;if(Z.s<=1.001){Z.s=1;Z.x=Z.y=0}zClamp();zApply();}
function zReset(){Z.s=1;Z.x=Z.y=0;zApply();}
{const pts=new Map();let pd=0,lastTap=0;
  const rel=e=>{const r=pic.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
  pic.addEventListener('pointerdown',e=>{if(IS3()||e.target.closest('button'))return;pts.set(e.pointerId,rel(e));if(pts.size===2){Z.multi=true;const [a,b]=[...pts.values()];pd=Math.hypot(a[0]-b[0],a[1]-b[1]);}
    if(pts.size===1){const now=Date.now();if(now-lastTap<300){const [x,y]=rel(e);if(Z.s>1)zReset();else zAt(2.5,x,y);lastTap=0;}else lastTap=now;}
    if(Z.s>1||pts.size>1)try{pic.setPointerCapture(e.pointerId)}catch(_){}});
  pic.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId)||IS3())return;const p=pts.get(e.pointerId),q=rel(e);
    if(pts.size===1&&Z.s>1){Z.x+=q[0]-p[0];Z.y+=q[1]-p[1];zClamp();zApply();}
    pts.set(e.pointerId,q);if(pts.size===2){const [a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd)zAt(d/pd,(a[0]+b[0])/2,(a[1]+b[1])/2);pd=d;}});
  const up=e=>{pts.delete(e.pointerId);pd=0;if(!pts.size)setTimeout(()=>{Z.multi=false},50)};
  pic.addEventListener('pointerup',up);pic.addEventListener('pointercancel',up);
  pic.addEventListener('wheel',e=>{if(IS3())return;if(!(e.ctrlKey||$('stage').classList.contains('fsx')||Z.s>1))return;e.preventDefault();const [x,y]=rel(e);zAt(e.deltaY>0?.88:1.14,x,y);},{passive:false});}
$('z2').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const r=pic.getBoundingClientRect();if(b.dataset.z==='0')zReset();else zAt(+b.dataset.z,r.width/2,r.height/2);});
function fsSet(on){const st=$('stage');st.classList.toggle('fsx',on);document.body.classList.toggle('noscroll',on);zReset();if(IS3())render(false);}
$('fs').addEventListener('click',()=>{const st=$('stage'),on=!st.classList.contains('fsx');fsSet(on);
  try{if(on&&document.documentElement.requestFullscreen&&!document.fullscreenElement)document.documentElement.requestFullscreen().catch(()=>{});else if(!on&&document.fullscreenElement)document.exitFullscreen();}catch(e){}});
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&$('stage').classList.contains('fsx'))fsSet(false);});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('stage').classList.contains('fsx'))fsSet(false);});
enhanceSliders();buildForms();rbarUI();applyLang();paint();optUI();opts();render(false);
try{const sv=JSON.parse(localStorage.getItem('ixState')||'null');if(sv){if(sv.ui&&['3d','pokoj','budynek'].includes(sv.ui.view))sv.ui.view='sciana';setState(sv);}}catch(e){console.error(e)}
pjRefresh();
window.IXT={getState,setState,packCode,unpackCode,changed,setView:v=>{view=v;render(true)},get view(){return view},get frez(){return frez},get ci(){return ci},STYLES,DEN:DE,RC,render:a=>render(a)};
}
