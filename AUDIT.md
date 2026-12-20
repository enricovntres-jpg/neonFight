# FLEXSTAX//07 – Qualitätsaudit vom 20.12.2026

## Kurz-Fazit

FLEXSTAX//07 hat mit Wallrun, Grapple, Trickshots und Flex-Finishern eine erkennbare eigene Handschrift, die der Einstieg kaum zeigt.
Der Career-Screenshot passt zum älteren ZIP, und die lokale Version mit 3D-Vorschau lässt zu wenig Platz für lange Kartentitel.
Im Gefecht fehlen bei wichtigen Gegnern die Schussgeräusche, und online kann ein Gegner vor deinen Augen explodieren, obwohl sein Schild den Treffer abgefangen hat.
Der FPS-Zähler rechnet lange Frames zu kurz, sodass er den gemeldeten Ruckler beim ersten Tod verschleiern kann.
Vor dem nächsten Release haben der Schutz eigener Maps, faire Matches und verlässliche Trefferanzeigen Vorrang vor weiteren Effekten.

## Top 10 nach Spielerwirkung und Aufwand

Die ersten fünf Punkte sind kleine, klar begrenzte Eingriffe. **S** betrifft wenige Stellen, **M** mehrere Codepfade, **L** erfordert abgestimmte Änderungen und Mehrclient-Tests. Die Schätzungen schließen die jeweils genannten Tests ein.

| Rang | Nächste Änderung | Spielerwirkung | Aufwand | Beleg |
|---:|---|---|:---:|---|
| 1 | Map-Slot 25 abweisen und gelöschte Entwürfe aus dem Autosave nehmen | Sehr hoch – eigene Maps bleiben erhalten | S | 4a |
| 2 | Leertasten-Wiederholung beim normalen Sprung ignorieren | Hoch – der Luftsprung bleibt verfügbar | S | 3a |
| 3 | Career-Titel umbrechen und die neue Ansicht im Release-Paket prüfen | Hoch – lesbare Auswahl und konsistenter erster Eindruck | S | 1a–b |
| 4 | Fass, Wolf, Boss-Leben und Caster-Sprache korrigieren | Hoch für englische Spieler und Aufnahmen | S | 4b |
| 5 | Reale Framezeiten zählen und den ersten Tod getrennt messen | Hoch – Hänger werden sichtbar und gezielt behebbar | S | 2a–b |
| 6 | Trailer-Boni von Online, Rangliste und dauerhaftem Fortschritt trennen | Sehr hoch – vergleichbare Ergebnisse | M | 4c |
| 7 | Bot- und Fremdschüsse hörbar und ortbar machen | Sehr hoch – Angriffe von hinten werden lesbar | M | 3c |
| 8 | Gegnerpositionen nur bei einer neuen Probe fortschreiben | Hoch – ruhigere Zielverfolgung im Multiplayer | M | 4d |
| 9 | Kill-Effekte, Waffen-XP und Killfeed an dasselbe bestätigte Ereignis binden | Sehr hoch – keine Scheintode und falschen Zuordnungen | M–L | 3d, 4e |
| 10 | Team-Score und Freigabe nach dem Warmup gemeinsam führen | Sehr hoch – gleichzeitige Kills und späte Beitritte bleiben konsistent | L | 4f |

**Prüfumfang** – Zuerst `HANDOFF.md`, dann beide Screenshots, lokaler Code und `flexstax07_v2.zip`. Zeilennummern beziehen sich auf den Arbeitsordner, außer bei ZIP-Verweisen. `node --check` war für alle drei Projekt-JS-Dateien erfolgreich. **Nachgestellt** kennzeichnet isolierte Tests mit Originalcode und simulierten Daten im RAM. **Messverdacht** kennzeichnet unbestätigte Engpässe. WebGL, Ton, Pointer-Lock, Firebase und das itch.io-iframe wurden nicht live getestet. Welche Version online ist, bleibt offen.

## 1. Erster Eindruck, UI und visueller Stil

### 1a · Der Screenshot und der Arbeitsordner zeigen verschiedene Stände

Im Screenshot endet der Kartenblock schon bei y ≈ 542 und belegt nur rund 1.244 px Breite. Das passt exakt zum alten Layout mit 1.280 px Obergrenze abzüglich zweimal 18 px Innenabstand. Der fast deckende Hintergrund mit 10 px Unschärfe nimmt der freien Fläche die Tiefe. Im ZIP fehlen Runner und rechte Spalte, das Stylesheet endet bei Zeile 4400 (`flexstax07_v2.zip/index.html:2370–2376`, `flexstax07_v2.zip/style.css:2458–2461,2503,4400`).

Lokal gibt es bereits das 58/42-Raster, Rasterpunkte, harte Farbversätze und einen Live-Runner (`index.html:2369–2399`, `style.css:4402–4448,4589–4607`, `game.js:12686–12740,43255,43612`). Die Größenangabe in `HANDOFF.md:22` ist überholt. **Fix** – Im nächsten Paket HTML, CSS und JS gemeinsam abgleichen. Im entpackten Testbuild mit leerem Cache Career öffnen und `#cr-stage-cv`, den Posenwechsel und beide Sprachen prüfen.

### 1b · Die neue Ansicht quetscht gerade die wichtigste Wahl zusammen

Die linke Spalte enthält weiterhin drei Archetypen nebeneinander. Nach Abzug von Abständen, Rahmen und 46-px-Icon bleiben bei 1.280 px Fensterbreite etwa **130 px pro Titel**, am 1.400-px-Limit etwa **153 px**. `HEAVY // ATHLETIC` braucht in einer lokalen Vergleichsmessung mit Segoe UI Black Italic bei 19 px rund 200 px. Der Browser kann abweichend messen. `white-space:nowrap` bleibt aktiv. Bei 1.041 px bleiben rechnerisch nur 84 px, erst bei 1.040 px fällt das große Raster auf eine Spalte (`style.css:2,3023–3031,4303–4305,4431–4447,4510–4518,4552–4564,4696–4704`, `game.js:12634–12640`).

**Fix** – Titel am `//` zweizeilig setzen, bei schmaler linker Spalte das Emblem über den Titel rücken. Bei geringer Höhe am oberen Rand ausrichten, damit der obere Teil eines zu hohen, zentrierten Rasters erreichbar bleibt. Bei 1.041 × 600, 1.280 × 720 und 2.560 × 1.440 alle drei Tabs auf Überlauf testen.

**Vertrauen in die Auswahl.** `MOBILITY 95` und `PRECISION 90` stammen aus einer festen Anzeigetabelle. Die tatsächlichen Boni hängen unter anderem vom Pfad ab. Calisthenics verkürzt die Sperre an derselben Wand von 1,55 auf 1,05 s, Money zahlt 50 Dollar pro Style-Kill. Die seitliche Zielgeschwindigkeit selbst enthält keinen Pfadfaktor (`game.js:12664–12680,12751–12769,39458–39460,39645–39649,42258–42261`). **Fix** – Diese konkreten Unterschiede neben der Pose zeigen. Rein dekorative Werte als Stilwertung kennzeichnen oder entfernen.

### 1c · Der Einstieg verkauft die Belohnung vor der Bewegung

- **Ladebild.** Im Screenshot sind Visier, Geld und Skyline gut erkennbar. Die große dunkle Fläche links oben, die statische Pose und der kleine Schriftblock unten links verraten kaum etwas über das Schießen in Bewegung. Das SVG füllt die Fläche, nur der Zahnglanz bewegt sich im Motiv. Der 2-px-Balken läuft zeitgesteuert über 1,8 s und kann vor der Engine fertig sein (`index.html:1225–1255`, `style.css:3798–3809`, `game.js:12929–12944`). **Fix** – Eine diagonale Greifseilbahn vom Logo zum Runner, ein Ziel auf dem Dach und eine erkennbare Waffenform ins bestehende Motiv setzen. Den Balken an echte Ladephasen koppeln oder als unbestimmte Bewegung zeigen. Überspringen erhalten.
- **Start und Lobby.** Der Rufzeichen-Screen hat links maximal 400 px breite Aktionen über einem starken Verlauf. In der Lobby steht bereits ein animierter Runner in der Mitte. Profil und Start liegen weit auseinander am unteren Rand, rechts bleiben rund 400 px fürs Startpanel und 144 × 96 px für die Karte. Auf breiten Monitoren wächst vor allem der Abstand (`index.html:484–486,1375–1393,1642,1676–1681,2002–2004`, `style.css:2794–2808,3364–3368,3427,3455–3456,3513,4071–4076`, `game.js:43256–43289`). **Fix** – Ein Motiv der gewählten Arena hinter den Runner setzen. Modus und Startknopf näher an ihn rücken. Im kleinen iframe den Startknopf vor Zusatzaktionen sichtbar halten. Den vorhandenen 3v3-Schnellstart erhalten (`game.js:12071–12094`).

### 1d · Große Spielmomente sprechen verschiedene Bildsprachen

Das Gulag-Panel setzt 4 px Tusche, Rasterpunkte, Cyan/Magenta-Versatz und gestufte Bewegung bereits konsequent um (`index.html:2673,2681`, `style.css:1497–1507,1521–1549`, `game.js:32203–32213`). ENFORCER nutzt einen roten Verlauf, Bounty eine Goldkante, Pre-Lobby eine dunkle Statuskarte und Final Kill eine rot-goldene Leiste (`style.css:3646–3648,4352–4356,4284–4290,4154–4158`). Im echten Replay blendet `.fk-kc` das alte Final-Banner sogar aus und zeigt `#kc-ui` (`index.html:776–786`, `game.js:25729–25732`).

**Fix** – Graphit für dauerhaft lesbare Statusanzeigen behalten. Nur die kurzen Höhepunkte Boss-Eintritt, Bounty-Abschluss und Final Kill mit dem vorhandenen Comic-Rahmen inszenieren. Die Variablen aus den Gulag-IDs in einen gemeinsamen Stil ziehen, beide Replay-Zweige berücksichtigen und die Einstellung für reduzierte Bewegung respektieren.

## 2. Performance und Ruckler im Browser

### 2a · Der FPS-Zähler kaschiert genau die gesuchten Hänger

**Nachgestellt.** Der Loop begrenzt das Zeitdelta auf 50 ms und benutzt es auch für `fpsAccum` und `realDt` (`game.js:41713–41722,41741–41744`). Bei 25 normalen Intervallen von je 16,67 ms und einem künstlichen 175-ms-Intervall meldet der Originalzähler **56 FPS**. Über die tatsächlich verstrichene Zeit ergeben sich **44 FPS**. Der Test simuliert den Hänger.

**Fix** – Die ungefilterte Differenz der Frame-Zeitstempel für FPS, langsamstes Bild und 95./99. Perzentil speichern. Die Begrenzung für die Physik behalten. Nach einem Tabwechsel neu starten. Für 60 FPS stehen im Mittel 16,7 ms pro Bild zur Verfügung. Beim ersten Tod zusätzlich das längste Einzelbild ausweisen.

### 2b · Erster Tod – drei Zeitpunkte getrennt untersuchen

Die rund 175 ms stammen aus `HANDOFF.md:115`. Der Code belegt mehrere Kandidaten, aber keine eindeutige Ursache.

| Zeitpunkt | Befund | Entscheidende Gegenprobe |
|---|---|---|
| Tödlicher Treffer | `triggerElimination` startet Animationen über zwei synchrone `offsetWidth`-Abfragen. Die Kill-Card folgt mit einer dritten. Der K.O. setzt bewusst 75 ms Hitstop. In dieser Zeit zeichnet der Loop weiter und überspringt Simulation und HUD-Fortschritt (`game.js:37225–37238,39873–39880,41754–41758`). | Im Trace prüfen, ob weiter Frames eintreffen. Animationsneustarts bündeln, den Hitstop separat variieren. |
| Etwa 150 ms später | Bei vorhandenem Gegner-Mesh rendert `p49Snapshot` die Szene erneut, liest 176 × 208 Pixel synchron aus und verarbeitet 36.608 Pixel in JS. Zwei neue RGBA-Puffer belegen zusammen 286 KiB. Der Timer verlagert die Arbeit in einen späteren Frame (`index.html:1308`, `game.js:39873–39875,39901–39930`). | Nur die vorhandene gezeichnete Gear-Grafik zeigen. Verschwindet die Spitze, Porträt vorab pro Ausrüstung erzeugen, Puffer wiederverwenden und Renderziel sowie Sichtbarkeit in `finally` zurücksetzen. |
| Erster Kontakt mit Effekten | Lethal-FX und Shader werden vorbereitet. Auch das Porträt wird 300 ms nach Matchstart vorgewärmt, sofern schon eine Figur existiert. Fehler werden abgefangen. Ein gleichzeitiger Schildbruch baut trotzdem zwölf Meshes samt Geometrien und Materialien (`game.js:22013–22025,35838,39939–39945,24112–24130,37278–37283`). | Warmup-Erfolg protokollieren. Ersten und zweiten Tod mit demselben Gegner vergleichen, anschließend K.O. mit und ohne gleichzeitigen Schildbruch. |

**Messvorschlag** – Je fünf frische Sitzungen in derselben Arena lokal und im itch.io-iframe. Den ersten und zweiten K.O. je von 0,5 s davor bis 1 s danach aufzeichnen. Rendering, GPU-Auslesen, Layout und Garbage Collection getrennt betrachten. Bei einer Spitze unmittelbar im Todesframe kann der verzögerte Porträtaufruf dieses Todes noch nicht die Ursache sein.

### 2c · Wo im laufenden Match Arbeit anfällt

| Messverdacht | Konkreter Pfad | Gezielter Fix |
|---|---|---|
| **Hoch – Sichtlinien und Schüsse** | `raycastWorld` verwirft unpassende Boxen früh, läuft aber über alle Collider. Allein die Shotgun startet sechs Strahlen. Laser bei aktivem Aufsatz und Bot-Sichtlinien kommen hinzu (`game.js:14094,14598–14614,37550–37560,42661–42665,42994–42999`). | Auf Backrooms Strahlen und geprüfte Boxen pro Frame zählen. Das vorhandene Nahbereichsraster (`game.js:23607–23620`) entlang des gesamten Strahls durchlaufen, doppelte Boxen überspringen, bewegliche Deckung separat prüfen. Referenztreffer hinter Glas, an Türen und über Etagen vergleichen. |
| **Mittel – zwei Replay-Puffer** | Parallel zum typisierten Killcam-Puffer erzeugt `captureClipFrame` neue Arrays und Objekte. Mit 31 lebenden Figuren ergab der isolierte Test 2.232 Figureneinträge in 72 Frames. Bei 20 Aufnahmen/s entstehen 620 neue Figureneinträge/s. Das ist begrenzter Speicher mit laufenden Allokationen (`game.js:25574–25582,25606–25622,30260–30282,43098–43100`). | Die 72 Plätze und ihre Figurenlisten wiederverwenden. Bei Übernahme als bestes Highlight die benötigten Frames separat sichern, damit der Ring sie nicht überschreibt (`game.js:30324–30327`). |
| **Mittel – Treffer und HUD** | Funken teilen Geometrie und Material, erzeugen pro Funke ein neues Mesh. Das Limit wird vor dem gesamten Schub geprüft. Parallel schreibt die Schleife auch unveränderten Text in ausgeblendete Hook- und Dive-Felder (`game.js:22561–22576,42189–42191,42464–42471`, `index.html:435,2828–2839`). | Funken wie Tracer wiederverwenden (`game.js:22471–22490`), Restkapazität pro Schub begrenzen. Verdeckte Texte auslassen, sichtbare nur bei geänderter Zehntelsekunde schreiben. |
| **Mittel – Career-Wechsel** | Die Signatur des Runners enthält in Career den Archetyp, in der Lobby fehlt er. Der Wechsel löst dadurch auch ohne Outfitänderung Abriss, Neubau und Texturmarkierung aus. Im offenen Tab kopiert `crStageCopy` jedes Bild in ein 2D-Canvas (`game.js:12700–12701,12732–12740,16812–16817,43262–43263,43612`). | Eine gemeinsame Signatur verwenden, die tatsächliche Ausrüstungsänderungen abbildet. Kopie bei inaktiver Vorschau aussetzen und 30 Hz im Menü mit voller Rate vergleichen. |

### 2d · Speicher über mehrere Matches

**Konkrete Freigabelücke.** Backrooms erzeugt pro Aufbau zwei eigene Aufzugstexturen. Je Aufzug teilen sich Etagen und Kabine eine `CanvasTexture`. Beim Mapwechsel werden die Gruppe entsorgt und die Aufzugsliste ersetzt. Der allgemeine Helfer räumt explizit markierte `ownMap`-Texturen auf, hier fehlt diese Zuordnung (`game.js:21013,21191–21198,21216,21232–21237,19397–19414,14019–14038`). **Fix** – Vor dem Listenreset jede Aufzugstextur einmal freigeben. Geteilte globale Texturen ausnehmen. Nach 20 Wechseln Backrooms ↔ Arena mit sichtbaren Displays `renderer.info.memory.textures` und Heap am gleichen Messpunkt prüfen. Dauerhaftes GPU-Wachstum ist noch ungemessen.

**Listener-Risiko.** `joinRoom` registriert `child_added` an `events.limitToLast(20)`, `leaveRoom` meldet am ungefilterten Pfad ab. Der Callback greift auf die aktuell gesetzten Raum-Callbacks zu (`multiplayer.js:157–168,235–240,350–369`). **Fix** – Exakte Query zusammen mit dem Handler aufbewahren und daran abmelden. In zwei Testräumen mehrfach wechseln. Pro fremdem Schuss genau ein Callback im aktiven Raum, keiner aus dem verlassenen. Bis dahin bleibt ein Listener-Leck ein Verdacht.

### 2e · Paketgröße und erster Frame sind zwei getrennte Kosten

- **Gemessen am ZIP.** Vier JPGs mit je 2.720 × 1.530 px belegen komprimiert 14.110.055 von 15.399.034 Byte, also **91,6 %**. `style.css:176–204` referenziert sie. `index.html:480–486` überschreibt die Hintergründe per `!important`, `game.js:11475–11505,11741–11744` zeichnet Canvas-Vorschauen. **Fix** – In einem Testpaket ohne diese vier Altbilder die Kartenauswahl prüfen und die Netzwerkansicht kontrollieren. Die ZIP-Ersparnis ist kein Nachweis für denselben Umfang beim Seitenaufruf.
- **Messverdacht beim Start.** Vor dem ersten Loop laufen Texturerzeugung, Mapbau und mehrere Shader-Kompilierungen einschließlich anderer Waffen. Antialiasing wird für alle Stufen angefordert, die Pixelgrenze liegt bereits bei rund 8,3 Millionen (`game.js:14202–14212,21994–22001,22011–22026`). **Fix** – Zeit bis zum ersten sichtbaren und ersten bedienbaren Bild messen. Selten benötigte Varianten in kleine Vorbereitungsblöcke nach dem ersten Bild verteilen. In niedriger Qualität Auflösung und Antialiasing separat testen. Den K.O.-Warmup dabei erhalten.

## 3. Game-Feel, Audio und Core-Loop

### 3a · Ein gehaltener Tastendruck kann zwei Sprünge kosten

**Nachgestellt.** Auf der Tastatur kommt auch `Space` mit `repeat=true` bis zu `doJump`. In der Probe ohne Bein-Upgrade blieben nach dem Bodensprung ein Luftsprung und 80 % Ausdauer. Die Tastenwiederholung kostete den Luftsprung und weitere 20 Prozentpunkte Ausdauer. Gamepad und Touch lösen den Sprung bei einem neuen Druck aus (`game.js:41420,37778–37829,38971–38986,10397,41671`).

**Fix** – Nur den normalen Sprung an die erste Druckflanke binden. Notfallpistole, Rakete und Skip separat behandeln. Erst danach ein kurzes Eingabefenster vor der Landung erproben, sofern kein Luftsprung mehr verfügbar ist. Halten darf keinen weiteren Sprung auslösen, zweimal tippen muss ihn auslösen.

### 3b · Beim Hook kann ein Fehlversuch die falsche Fähigkeit kosten

`E` prüft Interaktionen, Zipline und Hook. Bei aktiver Abklingzeit verwirft `p49GrappleAimOk` den Hook und der Aufruf fällt auf Krähen, Blink oder Hologramm zurück. Der reguläre Cooldown von 4,5 s steht in einer dauerhaft ausgeblendeten HUD-Zeile. Im isolierten Test mit Blick nach oben und 3 s Restzeit wurde die Taktikfunktion aufgerufen (`game.js:41429,39032–39038,38943–38948,24062–24070,24496–24502`, `index.html:435,2833`).

**Fix** – Gültigen Anker und Verfügbarkeit getrennt prüfen. Bei anvisiertem Anker mit Cooldown ein kurzes Symbol am Fadenkreuz und einen trockenen Klick geben. Die Taktikfähigkeit bleibt verfügbar. Für die Abfrage und den Abschuss denselben Ursprung verwenden, auch im Slide.

### 3c · Man sieht den gegnerischen Schuss, hört aber die Gefahr zu spät

Die eigene Waffe hat bereits vorgebackene Sounds, Rückstoß und Mündungsimpuls (`game.js:6591–6636,37531–37536`). Beim fremden `shot` kommen Position, Farbe und Schalldämpferstatus an. Die Waffenkennung fehlt. Der Empfänger erzeugt Tracer, Replay-Daten und eventuell einen Minimap-Ping. Weder hier noch beim regulären Arena-/BR-Bot oder Gulag-Taktikbot findet sich ein Waffenklang (`game.js:37567,17337–17343,14112–14115,43001–43020,32020–32039`). Beim Host-Bot geht im gezeigten Zweig ein Treffer an den entfernten Spieler, kein entsprechender Schuss bei einem Fehlschuss.

**Fix** – Pro abgefeuerter Salve genau einen Quellklang auslösen. Lokale Bots liefern den Waffentyp direkt, der Host übermittelt auch verfehlte Bot-Schüsse. `shot` um stabile Waffenkennung und gegebenenfalls Variante ergänzen, alte Clients bekommen einen neutralen Klang. Vorhandenes `p54Play` mit Distanzlautstärke, Kamerapanorama und Tiefpass nutzen. Laute Nahschüsse priorisieren, entfernte Stimmen begrenzen. **Hörtest** – links/rechts, hinter Deckung, Schalldämpfer, Gulag und zwei Clients. Sechs Pellets dürfen keinen sechsfachen Knall erzeugen.

### 3d · Die Trefferanzeige verspricht mehr, als der Spielzustand bestätigt

- **Nachgestellt – falscher Todeseffekt.** Der Sender prüft für Kopfexplosion und Zerlegung nur HP minus gebündelten Schaden. Im Test mit 10 HP, 28 Schildpunkten und einem SMG-Kopftreffer für 25 Schaden entstanden `explode` und 60 ms Hitstop. Beim Empfänger verblieben 10 HP und 3 Schildpunkte. Weitere Schutzmechaniken vergrößern die Abweichung (`game.js:14093,37665–37694,17344–17346,37259–37284`). **Fix** – Sofort den Kontakt anzeigen. Zerlegung auf denselben bestätigten Tod wie Killmarker und Killton legen. Bei Schildbruch eine eigene Form und einen kurzen Glasimpuls am Schützen vorsehen.
- **Unklare Statistik.** Rakete, Barrikade, Fass und Köder setzen dasselbe `anyHit` wie ein Spieler. Das erhöht die Trefferquote. `dnum` verbucht den angeforderten Schaden inklusive möglichem Überschaden schon vor der Online-Bestätigung (`game.js:37575–37594,37611–37619,37638,37667,37705–37709,22176–22186,22409–22412`). **Fix** – Objektkontakt, Gegnertreffer und tatsächlich abgezogene HP/Schildpunkte getrennt zählen. Ein Schuss nur aufs Fass darf die Spielerquote nicht verbessern.
- **Visuelle Hierarchie.** Körper, Kopf und Kill haben bereits 26/36/48 px große Marker und eine Prioritätslogik. Kopf und Kill teilen Rot. Hinzu kommen Fadenkreuzpuls, Schadenszahl und ein abseits platziertes Ziel-Emoji (`index.html:649–654,658–659,2740`, `style.css:612,3134–3135`, `game.js:22261–22278,39123–39129`). **Fix** – Kopf über eine eigene Kerbe unterscheiden, den geschlossenen Tuscherahmen und den steigenden Akkord für bestätigte Kills reservieren. Das seitliche Emoji entfernen. So bleibt das Ergebnis auch ohne Ton und Farbe erkennbar.

### 3e · Die V-BURST schießt in der Solo-Pause weiter

**Nachgestellt.** Folgeschüsse laufen nach 62 und 124 ms per `setTimeout`. Die Pause setzt Eingaben zurück und stoppt die Spielschleife, die Timer prüfen diesen Zustand nicht. Im isolierten Schusspfad bis zur Munitionsbuchung sank das Magazin nach dem ersten Schuss von 29 auf 27, obwohl die Pause bereits offen war (`game.js:14104,37486–37530,40439–40453,40530,41759`). **Fix** – Folgefeuer an Simulationszeit und Match-ID binden. Bei Pause einfrieren, bei Tod, Waffenwechsel und Matchende verwerfen.

### 3f · Das Matchende verschenkt den Grund für die nächste Runde

**Nachgestellt.** Die Niederlage gegen TITAN-X ergibt `ELIMINATED // #2`. `v17EndCard` setzt ohne BR-Platzierung pauschal Platz zwei, obwohl der Boss-Pfad verbleibende HP berechnet. Auch der Sieg-Tag nennt pauschal die Arena (`game.js:22403–22408,35255,36808–36821,37292–37295`). **Fix** – Platzierung dem BR vorbehalten. Im Raid Rest-HP, im Duell Rundenergebnis und in der Arena den Punktabstand zeigen. Daneben die nächste Waffenfreischaltung nennen.

Der alte Verdacht „Play Again startet immer 6v6“ ist im aktuellen Code nicht haltbar. Modus, Map und Raum werden gespeichert, Duell und BR haben eigene Neustartzweige (`game.js:22393–22395,22426–22451,35767,35925`).

## 4. Logikfehler, Multiplayer und i18n

### 4a · Map Studio verwirft die älteste Map und speichert gelöschte Maps erneut

**Nachgestellt** mit einem simulierten, anfangs leeren `localStorage`.

1. Nach 25 verschiedenen Speicherungen blieben die Maps 25 bis 2. `upsertMap` stellt neue Einträge vorne an, `saveAll` schneidet die Liste ohne Warnung bei 24 ab. Nur der Remix-Pfad prüft das Limit vorab (`map-editor.js:8,39–51,329–338,349–355,375–382,1031–1035`). **Fix** – Die Obergrenze zentral beim Anlegen prüfen, bestehende IDs weiterhin aktualisieren. Bei vollem Speicher den aktuellen Entwurf erhalten und eine ausdrückliche Auswahl zum Ersetzen verlangen.
2. Aktive Map mit einem Bauteil löschen und den Editor schließen. Die Liste ging von eins auf null und wieder auf eins, mit neuer ID und altem Inhalt. `deleteMap` leert nur die ID. `close` speichert gefüllte Entwürfe ohne ID erneut (`map-editor.js:356–361,547,1065,1094–1103`). **Fix** – Nach erfolgreichem Löschen Autosave abbrechen und nächste Map oder leeren Entwurf laden. Bei fehlgeschlagenem Schreiben weder Löschen noch Import als Erfolg melden. Auch `testPlay` muss bei gescheitertem Speichern den Entwurf behalten (`map-editor.js:334,358–361,380–388`).

### 4b · Die Wörterbücher sind konsistent, einzelne Ausgaben umgehen sie

**Geprüft.** Je 591 Schlüssel in EN und DE, gleiche Platzhalter, alle 158 verschiedenen statischen HTML-Schlüssel vorhanden. Kein fehlender Schlüssel unter den direkt mit einem Stringliteral aufgerufenen `i18nT`-Fällen. Dynamisch zusammengesetzte Schlüssel und die Textqualität deckt dieser Test nicht ab (`game.js:958–1265,40118–40129`). STAX-PHONE und Winter-Vault sind laut `HANDOFF.md:97` bewusst englisch.

| Konkretes Leck | Fundort | Fix und Gegenprobe |
|---|---|---|
| `PLASMA-FASS` und `WILDER WOLF` in Todesursache und Feed | `game.js:26301,26319,31426,31500` | Gemeinsame Schlüssel für „Plasma Barrel“ und „Wild Wolf“ in beiden Sprachen anlegen. Eigenen Tod und Bot-Tod prüfen. |
| Beschädigtes Wolf-Symbol im Killernamen | `game.js:37209–37215,37232–37234` | Der Emoji-Filter ohne Unicode-Modus ließ im Test beim Wolf ein einzelnes `U+DC3A` zurück. Ursache, Name und Icon als getrennte Felder führen. Bis dahin nur vollständige Symbole entfernen. |
| `LEBEN` in der englischen Boss-Anzeige | `index.html:2643`, `game.js:35832–35833,37293` | Nur das Label in einen eigenen übersetzbaren Span setzen. `data-i18n` am Elternteil würde über `textContent` auch den Herz-Span entfernen (`game.js:1243–1245`). |
| Englischer Trailer kann auf deutschen Caster wechseln | `game.js:1226–1235,1259–1264,7063–7068,11316`, `index.html:2303–2311` | Nachgestellt mit gespeicherter DE-Wahl. Der Start setzt EN, der Caster-Handler akzeptiert anschließend DE. Im Trailer Auswahl sperren und beim Abspielen EN erzwingen. Gespeicherte Wahl beim normalen Neustart bewahren. |
| Umgekehrte Lücken in DE | `game.js:17730,22405–22412`, `map-editor.js:320–326,334–337,436–442` | „Start Now“, Ergebnislabels und die Speicher-/Löschdialoge übersetzen. Editor beim Öffnen und Sprachwechsel erneut beschriften. |

### 4c · Aufnahmemodus greift in reguläre Matches ein

Die Trailer-Faktoren von 2,2 für ausgehenden und 0,25 für eingehenden Schaden wirken auch im Netzpfad. `takeDamage` reduziert jeden Fremdschaden, einschließlich Spielertreffern. Der ausgehende Trefferwert geht auch an Online-Ziele. Auch Heilung nach Kills und Auffüllen per F10 bleiben dabei aktiv. Gleichzeitig bleiben Rangkontext, Kill-Zähler und Speichern aktiv (`game.js:505–508,12033–12045,12149–12167,14446–14465,14500,17344–17345,22241–22259,37265,37619,37665–37670,37689–37694`).

**Fix** – Aufnahmeboni nur in einem lokalen, ungewerteten Match zulassen. Trailer-UI und englischen Caster davon getrennt behandeln. Aufnahmefortschritt im Speicher halten und nach Verlassen verwerfen. Vorher/nachher RP, Fans, Cash, Waffen-XP und Cloud-Synchronisierung prüfen. Das ist ein Befund zum Client-Code. Über den Zustand veröffentlichter Firebase-Regeln lässt sich daraus nichts ableiten.

### 4d · Updates anderer Spieler verfälschen die Bewegung

**Nachgestellt.** Der Netzwerk-Listener übergibt bei jeder Änderung die komplette Spielerliste. Für jede Figur werden Geschwindigkeit und Zeitstempel neu berechnet, auch wenn nur ein Mitspieler aktualisiert wurde (`multiplayer.js:220–228,276–280`, `game.js:17238–17252,17271–17285,43053–43071`). Bei konstant 10 Einheiten/s und Positionen 0 → 1 → 2 im 100-ms-Takt lieferte eine zusätzliche unveränderte Probe 40 ms nach Position 1 die Folge **10 → 0 → 16,67**. Die Darstellung verwendet genau diese Werte für die Vorhersage.

**Fix** – Eine fortlaufende Positionsnummer pro Spieler mitschicken. Nur eine neue Probe darf Geschwindigkeit und Zeitstempel ändern. Echte neue Stillstandsproben mit identischer Position weiterhin verarbeiten. Mit drei Clients prüfen, ob der dritte Spieler durch eigene Updates die angezeigte Bewegung des zweiten verändert.

### 4e · Die Killbestätigung kann den falschen Gegner beschreiben

**Nachgestellt.** `lastOnlineHitMeta` gilt global für vier Sekunden. Als die Bestätigung für A nach einem Treffer auf B eintraf, kombinierte der Code im Test die Opfer-ID von A mit Name, Kopftreffer und Waffe von B. Das kann Replay, Bonus und Waffen-XP verfälschen (`game.js:17354–17357,18480–18487,37663–37670`). Wer schon ausgeschieden ist, kann durch `me.deadT <= 0` die Gutschrift für einen gleichzeitigen Kill verlieren.

**Fix** – Treffer pro Match, Schuss und Ziel zwischenspeichern. Das Opfer oder der Bot-Host bestätigt die tatsächlich tödliche Treffer-ID. Punkte genau einmal verbuchen, auch nach dem eigenen Tod. Kamera und Heilung separat an den aktuellen Lebenszustand binden. Mit vertauschter Bestätigungsreihenfolge und einem Doppeltod testen.

**Online-Killfeed.** `kf` verschickt fertigen Text, den der Empfänger direkt anzeigt. Namen und Symbole im normalen Arena-Feed sind meist neutral. In BR wandern aber „ÜBRIG“ und „ZWEITE CHANCE“ bis in einen englischen Trailer (`game.js:17359–17360,17624–17626,24097–24100,37306–37310,43035–43039`). **Fix** – Ereignistyp, Namen, Restzahl, Platz und Second-Chance-Flag übertragen. Erst beim Empfänger mit `i18nT` formatieren, `text` als Rückfall für ältere Clients behalten. Das Gulag übersetzt Rundengründe bereits beim Empfang (`game.js:32209–32213,32290`).

### 4f · Zwei voneinander unabhängige Synchronisationsfehler

- **Team-Score, statischer Konfliktfall.** Mehrere Clients erhöhen lokal und schreiben das ganze Score-Objekt. Bei 4:4 können zwei gleichzeitige Treffer 5:4 und 4:5 erzeugen. Das zuletzt übernommene Objekt verdrängt einen Punkt, korrekt wäre 5:5 (`game.js:37334–37345,17630–17639,17771–17774`, `multiplayer.js:283–286`). **Fix** – Pro Match nur eine Instanz zählen lassen oder Transaktionen mit eindeutigen Kill-IDs verwenden. Auch das Matchende aus demselben bestätigten Stand ableiten.
- **BR-Start, teilweise synchron.** Das Warmup nutzt bereits `preLobbyEndsAt` und Serverzeit. Danach setzt jeder Client beim Start sein eigenes dreisekündiges `p56.t` und zieht lokale Framezeit ab. Auch der direkte BR-Beitritt in eine laufende Partie erfüllt diese Bedingung (`multiplayer.js:75`, `game.js:17647–17660,17669–17683,17708–17716,17775–17783,8808–8821,35838,43356`). **Fix** – Beim Übergang zu `playing` ein gemeinsames `deployAt` setzen. Anzeige und Eingabesperre aus der Serverzeit ableiten. Einen zweiten Client 500 ms später und einen dritten nach Freigabe verbinden. Letzterer darf keinen alten Countdown wiederholen. Die separate Zonensynchronisation existiert bereits (`game.js:33530–33546`).

## 5. Viralität und Shorts

### 5a · Die Mechanik ist da, ihre Leistung verschwindet im Hochformat

Ein Zuschauer sieht im besten Fall einen schnellen Kill. Dass der Spieler erst an der Wand lief, sich hochzog und dafür einen Bonus bekam, muss er erraten. Das Spiel speichert die Aktionsnamen, zeichnet aber am linken Rand für 1,2 s nur Rangbuchstabe und Multiplikator (`game.js:14255,14265–14275,14297–14319,14336–14342,14501–14510`, `index.html:2823–2825`, `style.css:2017–2023`). Beim mittigen Schnitt von 16:9 auf 9:16 bleiben nur **31,6 % der Bildbreite**.

**Fix** – Für Aufnahmen genau einen kurzen, zweisprachigen Comic-Stempel unterhalb des Fadenkreuzes zulassen. Beispielsweise „GRAPPLE ×3“ nur bei tatsächlich erkannter Dreierkette und bestätigtem Abschluss. Den echten Bonus aus dem Ereignis übernehmen. Den Weg zum Ziel vor dem Treffer frei lassen. Bei stummem Abspielen müssen Ziel, Manöver und Ausgang ohne Blick auf die Ecken erkennbar sein.

### 5b · Aufnahme und Rückkehr ins Spiel

- **F9 versteckt den Rückweg.** Der vorhandene Clean-HUD-Modus behält Fadenkreuz und Hitmarker, versteckt aber auch die Ergebnis-Karte mit „Play Again“ und „Return to Lobby“. Der Wiederherstellungshinweis verschwindet nach kurzer Zeit (`game.js:40079–40102`, `style.css:3214–3217`, `index.html:2488,2568–2577`). **Fix** – Beim Matchende Bedienelemente wieder freigeben. Für fortlaufende Aufnahme einen gesonderten Schalter mit erreichbarer Rückkehr anbieten.
- **Es gibt Replays, Fotos und Text-Sharing.** Die Killcam speichert 480 Zustandsframes mit rund 60 Hz und startet regulär 1,65 s vor dem Treffer. Das Highlight nimmt bis zu 68 ältere Snapshots. Die Fotofunktion zeichnet 512 × 288 Pixel, „Share Stats“ kopiert Text (`game.js:25574–25582,25606–25613,25716,30323–30337,9329,9466–9481,35941–35952`). Daraus entsteht noch kein direkt teilbarer 12-s-Clip mit Ton und HUD. **Fix** – Zuerst eine Hochformat-Schnitthilfe und einen Zeitstempel für den besten Kill anbieten. Einen optionalen Videoexport erst nach einem Framezeitvergleich mit und ohne Aufnahme bauen.

### 5c · Konkreter 12-Sekunden-Schnitt als Test

| Zeit | Bild und Ton |
|---|---|
| 0–0,5 s | Mitten im seitlichen Wallrun einsteigen. Der Gegner feuert von oben, Tracer und Ziel liegen im mittleren Drittel. |
| 0,5–2 s | Grapple zieht über die Dachkante, Rail-Treffer vor Sekunde zwei. Kurzer Marker, Killton und genau ein bestätigter Trick-Stempel. |
| 2–6 s | Den Anlauf aus einer zweiten Perspektive zeigen. Die sichtbare Flugbahn erklärt, wie der Treffer möglich war. |
| 6–10 s | Zweiter Gegner, Bumerang-Rückflug und zeitgenauer „Perfect Crit“. Den vorhandenen Timing-Ring im Ausschnitt halten. |
| 10–12 s | Kurzer Flex und harter Schnitt auf die Diagonale aus dem ersten Bild. Das Logo passt auf den letzten Frame. |

Die Szenen lassen sich aus getrennten Takes schneiden. Vorhandene Bausteine sind Wallrun und Grapple (`game.js:42256–42263,24062–24075`), der Bumerang-Abschluss (`game.js:23761–23771,43495–43509`) und die Kill-Pose (`game.js:39791–39796`). **Test** – Zwei ansonsten gleiche Schnitte mit Wallrun oder direktem Treffer als erstem Bild vergleichen. Nach zwei Sekunden stumm stoppen und unvorbereitet fragen, was passiert ist. Bei Veröffentlichung die Zuschauerbindung nach zwei Sekunden und vollständige Wiedergaben vergleichen. Trailer-Boni bei Aussagen zur Spielbalance kenntlich machen.

## Nächste Umsetzung in drei Schritten

1. **Spielerstände und Eingaben absichern.** Map-Limit, Löschen, Sprungwiederholung und Burst-Pause korrigieren. Trailer-Wertung trennen, EN/DE-Fälle schließen und den FPS-Zähler berichtigen. Abnahme mit 24 belegten Slots, einem Lösch-/Neustarttest, gehaltenem Space, pausierter Salve und unverändertem Profil nach der Aufnahme.
2. **Kampf und Netzwerk gemeinsam testen.** Schussklang, Treffer-ID, bestätigte Todesfolgen, Bewegungsproben, Punkte und Startzeit verbinden. Mit zwei unterschiedlich eingestellten Sprachclients und einem dritten Beobachter Schildtreffer, Kreuzfeuer, Raumwechsel und späten BR-Beitritt prüfen. Pro Kill genau eine korrekte Wertung in beiden Sprachen. Parallel die K.O.-Messreihe aus 2b durchführen und den größten belegten Engpass zuerst beheben.
3. **Den tatsächlich auszuliefernden Build abnehmen.** Career-Zeilenumbrüche, Startmotiv, Replay-Banner und F9-Rückkehr fertigstellen. Das frisch gepackte ZIP gegen den Arbeitsstand prüfen. Im itch.io-iframe mit kaltem Cache bis zum zweiten Match spielen, inklusive Tonfreigabe, Pointer-Lock, Pause und Neustart. Danach beide 12-s-Schnitte anfertigen und den verständlicheren Einstieg auswählen.
