# FLEXSTAX//07 – Master-Roadmap (Autopilot)

## Phase 1: Fundament, Fixes, Steuerung & Trap-Soundtrack
- [x] **Sicht- & Kamera-Bugfixes + Sprint-Modus:** Prüfe und fixe alle Kamera-Übergänge (1st-Person, Wall-Salto, 3rd-Person-Emotes, Ice-Flex-Zoom, Deathscreen, Respawn), damit die Kamera niemals klemmt, clippt oder schief bleibt. Implementiere einen sauberen, spürbaren **Sprint-Modus** (`Shift` / Controller L3) mit leichtem FOV-Boost und Sprint-Animation.
- [x] **Controller-Support & nahtloser Input-Wechsel:** Implementiere volle Gamepad-API-Unterstützung (Sticks, Aim mit Deadzone, Schießen, Sprinten, Springen, **Grapple Hook**, Waffenwechsel, Emotes, Bumerang-2-Klick) inkl. automatischem, nahtlosem Umschalten zwischen Maus/Tastatur, Controller und Touch-Steuerung (inkl. angepasster Button-Prompts im HUD).
- [x] **Düsterer Trap- & Street-Hip-Hop-Soundtrack (Arenen + Emotes):** Baue eine vollwertige WebAudio-Beat-Engine für durchgängige, atmosphärische **düstere Trap- & Street-Hip-Hop-Beats** (808-Subbass, Hi-Hat-Rolls, Snares, dunkle Synth-Chords) in Lobby, Arenen und Bossfight sowie individuelle, pumpende Beats für **jedes Tanz- und Flex-Emote** (inkl. Musik-/SFX-Lautstärkeregler im Menü).

## Phase 2: Arenen-Overhaul, Zufallsmodus & Grüne Wolf-Map
- [x] **Geerdeterer Casual-Look, Map-Mechaniken & Zufallsmodus:** Reduziere übertriebenes Neon auf allen bestehenden Maps zugunsten geerdeterer, realistischerer Street-/Casual-Texturen mit gezielten Lichtakzenten. Baue **Zero-Gravity-Zonen** auf `retro` und den periodischen, **Schaden verursachenden Solar-Strahl** (mit Vorwarnung) auf `solar` ein. Setze **Zufallsmap (`random`)** als Standard im Menü.
- [x] **Neue 5. Map „GREEN ZONE / WILDERNESS“ + Wolf-Angriff & Boden-Pistolen-Konter:** Erstelle die grüne Natur-/Wald-Arena (`wild`, inkl. Map-Karte im Menü und Support für `assets/map-wild.jpg`) mit Bäumen, Felsen, Lichtungen und KI-Wölfen/Wildtieren. Implementiere den **Wolf-Ansprung**: Wenn ein Wolf den Spieler erreicht, wirft er ihn in eine kurze **Boden-Animation**, drückt dem Spieler automatisch eine **Notfall-Pistole** in die Hand, und der Spieler muss den Wolf schnell abschießen, um zu überleben und wieder aufzustehen.

## Phase 3: Waffen-Shop, Aufsätze & Paketdienst-Raritäten
- [x] **Waffen-Shop mit Vorschau-Grafiken & Waffen-Aufsätzen:** Baue einen eigenen Waffen-Shop-Tab im Menü mit automatisch gerenderten **Grafik-Karten/Icons** für jede Waffe und alle Aufsätze (Visiere, Schalldämpfer, Extended Mag, Griff, Laser, Finishes). Ausrüstbare Aufsätze müssen sich sichtbar am 3D-First-Person-Waffenmodell zeigen und spürbar die Waffenwerte (Recoil, Magazin, Präzision) verbessern.
- [x] **LKW-Paketdienst Upgrade (Farbige Raritäts-Pakete) & Streetwear-Shop:** Erweitere den LKW-Paketdienst um klar unterscheidbare **Paketfarben je Rarität** (Grau = Common, Blau = Rare, Lila = Epic, Gold/Holo = Mythic) mit gesteigertem Spannungs-Sound beim Auswurf. Ergänze reguläre & LKW-Items wie **Sturmhauben (Balaclavas)**, **Court-4-Sneaker** (Jordan-4-inspirierte Silhouette), **futuristische Sunglasses** (teils auch direkt im Shop nach Rarität kaufbar) sowie als neue Mythic-Exclusives den **Hologramm-Mantel** (stiehlt Opfer-Farbe bei Kill) und **Cyber-Shades** (zeigt Gegner-Spuren kurz durch Wände).

## Phase 4: Social-Media-Handy, Zuschauer-Eingriffe & Sponsor-Ice-Flex
- [x] **In-Game Social-Media-Handy (`P`) & aktive Zuschauer-Eingriffe:** Baue ein stylisches Smartphone-Overlay (Menü + Lobby + kurz abrufbar) mit Follower-/Fame-Währung, Clip-Feed, Fan-Kommentaren, Sponsor-DMs und aktiver High-Roller-Übersicht. Lass Zuschauer im Match live eingreifen: **High-Roller-Kopfgeld** auf den Spieler mit dem teuersten Drip (fetter Fame-/Cash-Bonus für den Eliminator) sowie **Live-Chat-Votes** für Arena-Events (Tornado, Zero-G-Phase, Wolf-Rudelangriff).
- [x] **Sponsor-Schmuck (Silber/Gold/Iced-Out), Namensketten & Multi-Flex-System:** Erweitere das Sponsor-/High-Roller-System um ikonische Uhren-Silhouetten (Rolex- & AP-inspiriert), massive Armbänder und **Custom-Halsketten mit dem eigenen Spielernamen als 3D-Anhänger** in **Silber, Gold und Iced-Out** je nach freigeschaltetem Sponsor. Baue gezielte Flex-Aktionen für **Uhr, Armband, Namenskette und Sunglasses** mit sauberem Kamera-Close-up, Bling-Effekt und Online-Sync.
## Phase 5: Freestyle-Style-Meter, Custom Kill-Effekte & Parkour-Lab
- [x] **Freestyle Style-Rank & Trick-Combo-System (D bis SSS):** Baue ein dynamisches Style-Meter wie bei Arcade-Actionspielen ein. Verknüpfte Aktionen (z. B. Vertikaler Wallclimb -> Wall-Salto -> Grapple-Swing -> Luft-Headshot oder Bumerang-Finisher) erhöhen den Style-Multiplikator (`D -> C -> B -> A -> S -> SS -> SSS`), geben massiven Bonus-Fame, pushen den Trap-Beat leicht hoch und lösen gehypte Live-Kommentare im Social-Media-Handy aus.
- [x] **Custom Kill-Effekte & Finisher-Shop:** Ergänze im Shop ausrüstbare **Eliminierungs-Effekte**, die bei jedem eigenen Kill am Gegner auslösen (z. B. *Cash-Rain-Explosion*, *Comic-Glitch-Freeze*, *Neon-Blitz-Einschlag*, *Iced-Out-Diamant-Splittern*), inkl. Vorschau im Shop und Sync im Online-Multiplayer.
- [x] **Freestyle-Parkour- & Trick-Lab („FLOW LAB“):** Füge im Menü einen eigenen Übungsmodus hinzu (ohne Zeitlimit), in dem man frei Wallruns, Wall-Saltos, Grapple-Lines, Bumerang-Kurven um Wände, Zielscheiben (auch springende Bots auf Knopfdruck) und alle Emotes/Flexes testen kann.

## Phase 6: High-Roller-Duelle, Ranked-Ligen & 24/7-Release-Polish
- [x] **Ranked-Ligen & Live-Leaderboard:** Implementiere ein Rang-System (*Street -> Prospect -> Headliner -> Icon -> Legend*) basierend auf Fame, Kills und Style-Rank, sichtbar als Rang-Badge neben dem Namen in der Lobby, im Social-Media-Handy und im Online-Scoreboard – inklusive exklusiver Kronen-/Aura-Freischaltung ab *Icon*.
- [x] **High-Roller-Duell / Wager-Modus (1v1):** Füge einen schnellen 1v1-Modus (gegen Elite-Bot oder Online-Gegner) hinzu, bei dem man vor Matchbeginn Cash/Fame als Einsatz setzt. Zuschauer-Chat kommentiert die Runden live, und der Gewinner kassiert den doppelten Pot plus einen „UNDEFEATED“-Streak-Zähler.
- [x] **Finaler 60-FPS-, Mobile- & Bug-Audit:** Prüfe `game.js`, `multiplayer.js`, `style.css` und `index.html` komplett auf Konsolenfehler, Memory-Leaks (nicht entsorgte Partikel/Timer), kaputte Touch-Buttons auf kleinen Handy-Bildschirmen und fehlerhafte Kollisionen auf allen 5 Maps – optimiere alles sauber für den 24/7-Netlify-Link.
## Phase 7: Apex-Style Character-Overhaul, Adaptive Musik & THE FINALS-Kommentator
- [x] **Apex-Style Character- & Skin-Qualitäts-Overhaul (Schluss mit Klotz-Optik!):** Überarbeite `makeHumanoid(...)` und die Wolf-Modelle in `game.js` grundlegend auf High-Detail-Niveau:
  - **Athletische Proportionen (Apex-Silhouette):** Weg von einfachen Box-Torsos und dünnen Zylindern. Baue eine markante, heroische Silhouette mit breiten Schultern, schmaler Taille, geformter Brust-/Rückenpartie, abgewinkelten Unterarmen, muskulösen Oberschenkeln, taktischen Stiefeln/Court-4-Sneakern und sauber anliegenden Mänteln/Jacken (kein Clipping durch die Beine!).
  - **Hochwertige Prozedurale PBR-/Comic-Texturen (keine leeren weißen Flächen):** Erstelle gecachte Canvas-Texturen für Kleidung und Gear mit sichtbaren Stoff-Falten, Nähten, Reißverschlüssen, Techwear-Straps, taktischen Taschen, Knieschonern, Carbon-Akzenten und dezenten Schattenverläufen (Ambient Occlusion direkt in der Textur), kombiniert mit `MeshStandardMaterial` (Metalness/Roughness für Leder, Metall, Visier-Glas) + feinen Konturen.
  - **Detaillierte Köpfe & Gear:** Sauber geformte Köpfe mit markanter Kinnlinie, realistischeren Haaren/Sturmhauben, hochstehenden Techwear-Krägen, leuchtenden Visieren/Shades und erkennbaren Gesichtszügen.
  - **Bessere Wölfe:** Überarbeite das Wolf-Modell weg von grauen Klötzen hin zu einer schlanken, aggressiven Silhouette mit spitzer Schnauze, angewinkelten Läufen, Fell-Textur und leuchtenden Augen.
  - **GLB-Skin-Support vorbereiten:** Binde `GLTFLoader` (passend zur Three.js-Version) optional sauber ein, sodass eigene `.glb`-Charaktermodelle aus `assets/models/` später nahtlos als Skins geladen werden können, mit automatischem Fallback auf die neuen High-Detail-Modelle.
- [x] **Spannendere, dynamische Musik-Engine (Adaptive Trap & Arena-Hype):** Upgrade die WebAudio-Musik so, dass sie sich nicht mehr nach einem monotonen Loop anhört, sondern **live auf das Match reagiert**:
  - **Mehrere Song-Parts:** Wechselnde 8-Bar- und 16-Bar-Patterns mit echten **Build-ups (Snare-Rolls, Riser)**, harten **Drop-Kicks**, tiefen gleitenden **808-Slides**, düsteren Brass-/Synth-Stabs und wechselnden Hi-Hat-Rhythmen.
  - **Dynamische Intensität:** Ruhiger, gespannter Beat beim Suchen -> aggressiver Drop-Layer bei Gefechten, Killstreaks (`Style-Rank A–SSS`), Tornado-Event, Boss-Enrage oder in den letzten 30 Sekunden eines Matches.
- [x] **THE FINALS-Style Arena-Kommentator (Hype, aber NICHT nervig!):** Implementiere einen stylischen Show-Kommentator über die Browser `SpeechSynthesis` API (plus kurzem Stadion-Jingle/Funk-Klick vor jedem Spruch über WebAudio):
  - **Anti-Nerv-Regeln (strikt!):** Maximal 1 kurzer, knackiger Spruch (2–4 Sekunden) mit mindestens **20–25 Sekunden Cooldown** dazwischen – niemals Spam bei jedem normalen Kill!
  - **Nur bei echten Highlights:** Triggert gezielt bei *Match-Start*, *First Blood*, *Triple/Multi-Kill*, *High-Roller-Kopfgeld ausgesetzt*, *Tornado/Solar-Event*, *Wolf-Konter überlebt*, *Boss-Phase* und *Match-Sieg*.
  - **Eigener Menü-Schalter:** Lautstärke-Regler und An/Aus-Toggle für den Kommentator direkt neben Musik & SFX im Menü (inkl. dezenter Broadcast-Untertitel oben im HUD, falls der Browser-Ton aus ist).
  ## Phase 8: Cloud-Spielstände (Benutzername + Passwort) & Next-Level Kommentator mit Stadion-Publikum
- [x] **Cloud-Account & Spielstand-Speicherung per Benutzername + Passwort (Firebase RTDB, ohne E-Mail!):**
  - Baue oben im Hauptmenü / Profil eine cleane **Account-Leiste** mit **Registrieren**, **Anmelden**, **Speichern** und **Abmelden** (Gast-Spielen ohne Login bleibt weiterhin sofort möglich).
  - **Sichere Speicherung in Firebase Realtime Database (`accounts/<usernameKey>`):**
    * Speichere Passwörter NIEMALS im Klartext – hashe sie clientseitig mit `crypto.subtle.digest('SHA-256', ...)` + Salt, bevor sie in Firebase gespeichert oder verglichen werden.
    * Bei **Registrieren**: Prüfe, ob der Benutzername frei ist; falls ja, lege den Account mit Passwort-Hash an und lade den aktuellen lokalen Spielstand (`save`-Objekt inkl. Cash, Fame, Kronen, Skins, Uhren/Ketten, Waffen-Aufsätze, Sponsoren, Rang & Stats) sofort in die Cloud.
    * Bei **Anmelden**: Prüfe Benutzername + Passwort-Hash; bei Erfolg wird der Cloud-Spielstand sofort geladen und lokal übernommen (inkl. sauberes Merge mit Defaults für Rückwärtskompatibilität).
    * **Auto-Cloud-Sync:** Wenn ein Spieler eingeloggt ist, wird sein Spielstand nach jedem Match, Shop-Kauf, LKW-Drop oder Sponsor-Unlock automatisch im Hintergrund in Firebase aktualisiert (inkl. kleinem „☁️ Gespeichert“-Indikator im Menü).
    * Klare, kurze Fehlermeldungen (z. B. „Name bereits vergeben“, „Falsches Passwort“, „Offline – lokal gespeichert“).
- [x] **Bessere KI-Kommentator-Stimme (Broadcast-Qualität statt Roboter):**
  - Verbessere die Stimmenauswahl der `SpeechSynthesis` API massiv: Durchsuche `speechSynthesis.getVoices()` (inkl. `onvoiceschanged`-Listener) gezielt nach hochwertigen **Natural / Neural / Online / Google**-Stimmen (z. B. `Microsoft Guy/Aria/Ryan/Conrad Online (Natural)`, `Google US English` oder `Google Deutsch`) statt der monotonen Standard-Systemstimme.
  - Füge in den Einstellungen eine **Kommentator-Stimmen-Auswahl** (z. B. *Hype English (THE FINALS-Style)* vs. *Deutsch* + Auswahl aus den besten gefundenen Browser-Stimmen + Test-Button) hinzu.
  - **Broadcast-Feeling & Audio-Ducking:** Sobald der Kommentator spricht, senke Musik und Hintergrund-Lärm für die 2–4 Sekunden weich ab (**Audio-Ducking**), spiele einen kurzen, modernen Arena-Broadcast-Chime davor/danach und halte weiterhin den strengen **20–25s Anti-Nerv-Cooldown** ein.
- [x] **Dynamische Zuschauer-Geräusche & Stadion-Atmosphäre (WebAudio):**
  - Erzeuge über WebAudio (gefiltertes Pink/Brown-Noise mit mehreren modulierten Formant-Bandpass-Filtern und weichen LFOs – ganz ohne schwere MP3-Dateien) eine lebendige **Arena-Zuschauer-Kulisse**, die im Hintergrund atmet, ohne den Trap-Beat zu übertönen.
  - **Reaktive Crowd-Swells:**
    * *Normaler Kampf:* Dezentes, räumliches Stadion-Murmeln im Hintergrund.
    * *Multi-Kill / Headshot / Style-Rank S–SSS / Wolf-Konter überlebt:* Spürbarer **Jubel-Schub (Crowd Roar & Applaus-Textur)**, der 2–3 Sekunden anschwillt und weich abklingt.
    * *High-Roller-Kopfgeld / Tornado / Solar-Strahl:* Kurzes kollektives Aufraunen / Spannungs-Build-up der Menge.
    * *Match-Sieg / Highlight-Clip:* Großer Arena-Jubel beim „TRENDING CLIP“.
  - Füge im Einstellungsmenü einen eigenen Regler/Toggle für **Publikum / Arena-Atmosphäre** hinzu.
  ## Phase 9: 7-Tage-Geschenke, Schild-Inventar, Waffen-Balancing, Drohnen-Surf & Online-Bots
- [x] **7-Tage-Willkommensgeschenke (Daily Login-Streak):**
  - Baue ein stylisches **7-Tage-Belohnungs-Popup / Menü-Tab** ein (rückwärtskompatibel im `save`-Objekt + Firebase-Cloud-Sync gespeichert, prüft das Kalenderdatum).
  - Steigende Belohnungen für Tag 1 bis Tag 7 (z. B. Tag 1: Start-Cash, Tag 2: Fame-Boost, Tag 3: Exklusive Sunglasses/Sturmhaube, Tag 4: Waffen-Aufsatz-Freischaltung, Tag 5: Fettes Cash-Paket, Tag 6: Silber-/Gold-Accessoire, **Tag 7: 1x gratis Epic/Mythic LKW-Paket + Exklusiver „OG“-Titel**).
  - Kleiner leuchtender Indikator im Hauptmenü, wenn das heutige Geschenk abholbereit ist.
- [x] **Inventar-Slot-Wechsel & Taktisches Schild-System (Start-Schild + Seltene Lootdrops):**
  - Erweitere die HUD-Inventarleiste um einen eigenen **Schild-Slot** (wechselbar per Taste `Q` / Slot `6` / Mausrad / Controller-D-Pad), sodass man jederzeit sauber zwischen **Waffe** und **Schild** wechseln kann.
  - **Anfangsschild:** Jeder Spieler startet beim Spawn mit einem leichten Start-Schild (z. B. 35–40 Schild-HP oder kurzer Block-Energie), damit man nicht sofort im ersten Sekundensplitter umfällt.
  - **Seltene Lootdrops in der Arena:** Spawne gelegentlich (mit gut sichtbarem Lichtstrahl & Fallschirm/Drop-Pod) **seltene Schild-Lootdrops** (Rare / Epic / Mythic Aegis-Schild), die den Schild-Slot massiv upgraden oder aufladen.
  - *Extra-Polish:* Spürbares **Schild-Crack-Feedback** (knackiger Glas-/Energie-Bruch-Sound + blaue/goldene Splitter-Partikel), sobald man das Schild eines Gegners bricht.
- [x] **Waffen-Balancing (Bumerang & Firework-Shotgun) + Einzigartige Waffensounds:**
  - **Smart-Bumerang Nerf / Skill-Upgrade:** Entferne den automatischen One-Shot nach dem Heranziehen (`F`). Stattdessen macht der Nahkampf-Hit ca. 65–75 Schaden – **oder** es erscheint für ~0,35 Sekunden ein enges **Skill-Timing-Fenster (goldener Ring)**: Nur wer exakt im richtigen Moment drückt, landet den schweren Crit-Finisher.
  - **Firework-Shotgun Nerf:** Reduziere den Direktschaden spürbar und mache die Feuerrate langsamer (längerer Pump-/Nachlade-Cooldown zwischen den Schüssen), damit sie stark auf kurze Distanz bleibt, aber nicht alles dominiert.
  - **Komplett individuelle Waffensounds (WebAudio):** Jede Waffe muss unverwechselbar klingen:
    * *Pulse SMG:* Schneller, trockener, metallischer Takt.
    * *Firework-Shotgun:* Tiefer, wuchtiger Bass-Boom + verzögertes Feuerwerks-Knistern.
    * *Railgun:* Kurzer elektrischer Charge-Up + scharfe Überschall-Peitsche.
    * *Smart-Bumerang:* Futuristisches Rotations-Surren/Whoosh + harter Einschlag.
    * *Bio-Root-Pistole:* Organisches Zischen/Ploppen + wachsendes Ranken-Knacken.
    * *Notfall-Pistole (Wolf-Konter):* Knackiger, lauter Pistolen-Knall.
- [x] **Drohnen-Overhaul (Surfbar + Homing-Explosion), Flexiblere Zipline & Seltenere Wölfe:**
  - **Weniger, aber geilere Drohnen:** Reduziere die Anzahl der Drohnen in der Arena deutlich (damit es nicht überladen wirkt). Mach die obere Kollision sauber begehbar, sodass Spieler **auf Drohnen draufspringen und kurz mitsurfen** können (gibt Bonus-Punkte fürs Style-Meter!).
  - **Homing-Crash & Große Explosion:** Wenn eine Drohne abgeschossen wird, stürzt sie nicht einfach senkrecht ab, sondern **trudelt brennend Richtung nächstem Gegner** und detoniert beim Einschlag mit einer **deutlich größeren Explosions-Schockwelle** und gutem Flächenschaden.
  - **Flexiblere, langsamere Zipline / Grapple:** Reduziere die Zipline-/Grapple-Geschwindigkeit leicht für bessere Kontrolle, ermögliche freieres Umschauen/Schießen während der Fahrt und lass den Spieler jederzeit per **Sprung** mit einem smoothen Momentum-Boost abspringen (perfekt für Wall-Salto-Combos).
  - **Wölfe seltener machen:** Reduziere Spawn-Rate und Maximalanzahl der Wölfe auf der `wild`-Map deutlich und füge einen Cooldown nach einem Wolf-Angriff hinzu, damit die Boden-Konter-Animation ein spannendes Highlight bleibt und nicht nervt.
- [x] **Optionale KI-Bots in Online-Fights (Lobby-Schalter):**
  - Füge in der **24/7 Online-Lobby** einen klaren Schalter/Auswahl-Button für den Raum-Host hinzu: **„KI-Bots im Match: Aus / +2 / +4 / +6“** (standardmäßig `Aus`, nur aktiv wenn gewünscht).
  - Wenn aktiviert, spawnt der Host die gewählte Anzahl Bots und synchronisiert deren Positionen, HP und Kills sauber über Firebase, sodass auch 2 Freunde zusammen eine volle, actionreiche Lobby spielen können.
- [x] **Noch spannendere Musik & knackigeres Global-SFX-Upgrade:**
  - Erweitere die WebAudio-Musik-Engine um packendere **Melodie-Hooks** (dunkle Synth-Leads, tiefere 808-Slides, dramatischere Übergänge vor dem Drop), damit sich Matches deutlich epischer anfühlen.
  - Verfeinere generelle Spiel-Sounds (Hitmarker, Headshot-Ping, Schild-Break, Lootdrop-Landung, Drohnen-Explosion, Daily-Reward-Jingle) für maximales Treffer-Feedback.
  ## Phase 10: Flüssiges ADS-Anvisieren & Schwarze-Krähen-Fähigkeit
- [x] **Butterweiches Anvisieren (ADS / Right-Click & Controller L2):**
  - Überarbeite das Anvisieren aller Waffen in `game.js` komplett mit sauberer Interpolation (`lerp` / `damp` statt hartem Umschalten):
  - **Smooth Weapon-Align:** Die 3D-Waffe gleitet flüssig in die Bildschirmmitte (echtes Kimme-&-Korn- bzw. Visier-Feeling pro Waffe), während der Kamera-FOV weich heranzoomt.
  - **Präzision & Steuerung:** Reduziere die Maus-/Stick-Empfindlichkeit beim Anvisieren automatisch leicht (feineres Zielen), verringere Waffen-Streuung/Recoil spürbar und blende das normale Fadenkreuz weich in einen präzisen Visier-Punkt um.
- [x] **Neue taktische Fähigkeit: „SCHWARZE KRÄHEN“ (Recon + Sturzflug-Finisher):**
  - Baue eine neue, visuell starke Fähigkeit (Taste `E` oder eigener Fähigkeits-Slot mit Cooldown-Anzeige im HUD + Controller-Button):
  - **1. Auslösen (Aufklärungs-Schwarm):** Der Spieler lässt einen Schwarm aus 8–12 animierten **schwarzen 3D-Krähen** (flatternde Flügel + dunkle Feder-Partikel + Krächz-Sound über WebAudio) in die Luft steigen. Solange sie über der Arena kreisen (ca. 8–10 Sekunden), **decken sie alle Gegner im Umkreis live auf der Minimap auf** (inkl. Radar-Ping).
  - **2. Erneut drücken (Sturzflug-Angriff):** Drückt der Spieler die Taste ein zweites Mal (während der Schwarm aktiv ist und ein Gegner im Sichtfeld/Fadenkreuz ist), **sammeln sich alle Krähen** kurz in der Luft und stürzen sich im **Sturzflug** auf das Ziel:
    * Verursacht hohen Schaden (drückt volle Gegner richtig low, z. B. ~65–75 % HP-Schaden, kein unfairer Instant-Kill bei vollem Schild).
    * **Sicht-Einschränkung (Blind-Effekt):** Beim Opfer schwindet für ~3 Sekunden die Sicht (schwarze Vignette, flatternde Federn am Bildschirmrand, leichte Unschärfe), sodass man den Gegner sauber finishen kann.

## Phase 11: Waffen-Progression, Bauplan-Drops & Duales 3D-Drucker-System
- [x] **Waffen-Freischaltung & Match-Bauplan-Drops:**
  - Starte neue Accounts NICHT mehr mit allen Waffen freigeschaltet! Zum Start besitzt man nur die **Basis-Ausrüstung** (z. B. *Pulse SMG* + *Notfall-Pistole*). Alle anderen Waffen (*Firework-Shotgun*, *Railgun*, *Smart-Bumerang*, *Bio-Root-Pistole*) sind anfangs gesperrt.
  - **Bauplan-Drops in Matches:** Gegner-Kills, Boss-Phasen, seltene Arena-Kisten und Match-Abschlüsse droppen leuchtende **Waffen-Baupläne** (3D-Pickup-Icon + Notification: z. B. *„Railgun-Bauplan 2/3“*) sowie **Aufsatz-Teile**.
  - Speichere gesammelte Baupläne und freigeschaltete Waffen rückwärtskompatibel im `save`-Objekt + Firebase-Cloud-Sync.
- [x] **3D-Drucker-Menü für Waffen (Cyber-Fabrikator):**
  - Ersetze den alten, statischen Waffen-Kauf durch ein eigenes **„3D-DRUCKER (WAFFEN)“**-Menü:
  - Zeigt pro Waffe die benötigten **Baupläne** (z. B. `3/3`) + **Cash-Kosten**.
  - Sobald man auf **„DRUCKEN“** klickt, läuft eine stylische **3D-Druck-Animation** (Laser-Scan-Linie baut die Waffe Schicht für Schicht von unten nach oben in der 3D-Vorschau auf, begleitet von WebAudio-Servo-/Laser-Sounds), bevor die Waffe dauerhaft im Inventar freigeschaltet ist.
- [x] **Separater 3D-Drucker für Waffen-Aufsätze:**
  - Baue direkt daneben (als eigenen Tab/Station) einen **separaten „3D-DRUCKER (AUFSÄTZE)“** für Visiere, Schalldämpfer, erweiterte Magazine, Laser und Griffe.
  - Auch hier werden Aufsätze mit gesammelten **Aufsatz-Bauplänen/Teilen + Cash** sichtbar im 3D-Drucker hergestellt und können danach flexibel auf freigeschaltete Waffen montiert werden.

## Phase 12: Sinnvolles Handy-System & Charakter-/Cosmetic-Overhaul
- [x] **Handy-System (`P`) komplett sinnvoll überarbeiten (echter Gameplay-Nutzen!):**
  - Entferne unnützen Deko-Ballast im Smartphone-Overlay und mache das Handy zu einem echten **Taktik- & Progressions-Tool** mit 4 klaren Apps:
    1. **„AUFTRÄGE“ (Live-Contracts):** 3 aktive Mini-Missionen (z. B. *„3 Kills nach ADS-Aim“*, *„2 Gegner mit Krähen blenden“*, *„1 Drohnen-Surf“*), die direkt **Baupläne & Cash** auszahlen.
    2. **„TACTICAL DROP“ (In-Match-Bestellung):** Im Match kurz per Handy gegen verdientes Match-Fame eine **Schild-Kapsel**, **Munitions-Refill** oder einen **Bauplan-Scanner** anfordern (mit Cooldown).
    3. **„DRUCK-STATUS“:** Schnelle Übersicht, wie viele Baupläne noch für die nächste Waffe/den nächsten Aufsatz fehlen.
    4. **„LIVE-FEED & SPONSOREN“:** Kompakte Übersicht über Rang, Sponsor-Boni und aktive High-Roller-Kopfgelder.
- [x] **Charakter-, Skin- & Cosmetic-Overhaul (Qualität + echter Effekt):**
  - Überarbeite die **Charakter-Auswahl & Garderobe** so, dass man seinen Charakter groß, drehbar und gut ausgeleuchtet in 3D sieht (mit deutlich saubereren Proportionen, schärferen Techwear-Details, stimmigen Farben und ohne Clipping).
  - **Cosmetics mit echtem Nutzen (kein Pay-to-Win, aber spürbarer Sinn):** Gib Outfits/Cosmetics klare, faire **Style- & Progressions-Vorteile** – z. B. *+10 % Fame-Boost*, *schnellerer Style-Rank-Aufbau*, *exklusive Krähen-Farbe/Partikel* (z. B. Neon-Krähen bei Cyber-Skins) oder *eigener Spawn-/Eliminierungs-Effekt*, sodass es sich wirklich lohnt, Skins freizuschalten und zu wechseln.
  Ergänze in Phase 11 (Bauplan-Drops) noch echte, periodische **Bauplan-Loot-Drops in der Arena**:
- Alle 45–60 Sekunden landet an einer zufälligen, gut erreichbaren Stelle der Map ein leuchtender **Bauplan-Drop-Pod** (mit hohem cyan/goldenem Lichtstrahl in den Himmel, Fall-Animation, Aufprall-Sound und eigenem Icon auf der Minimap + kurzer HUD-Meldung „BAUPLAN-DROP GELANDET!“).
- Wer ihn zuerst einsammelt (drüberlaufen oder kurz `E`/Interagieren), bekommt 1 zufälligen Waffen-Bauplan oder 1–2 Aufsatz-Teile für den 3D-Drucker.
- Im Online-Multiplayer wird der Drop über Firebase synchronisiert, sodass alle Spieler denselben Drop sehen und darum kämpfen können.
## Phase 13: Final-Kill-Slowmo, Interaktive Arena-Gadgets & Sieger-Podium
- [x] **Final-Kill-Slowmo & Comic-Impact-Frame („CLIPPED!“):**
  - Sobald der entscheidende letzte Kill eines Matches (oder ein Style-Rank `SSS`-Finisher) passiert, verlangsame die Spielzeit für ~2 Sekunden weich auf `0.3x` (Slow-Motion) inkl. kurzem, stylischem Comic-Impact-Overlay (*„CLIPPED!“* / *„FINAL KO!“*) und gedämpftem Bass-Drop.
  - Zeige direkt auf dem Match-Endscreen einen **„Match-Highlight / Stats teilen“**-Button, der die besten Match-Werte (Kills, höchster Style-Rank, längster Drohnen-Surf) sauber als kompakte Card anzeigt.
- [x] **Interaktive Arena-Gadgets für mehr Freestyle-Combos:**
  - **Neon-Jump-Pads:** Platziere 2–3 leuchtende Sprung-Pads pro Map, die Spieler hoch in die Luft katapultieren – perfekt kombinierbar mit **Wall-Salto**, **Grapple-Swing**, **Drohnen-Surf** und der **Krähen-Fähigkeit** für massiven Style-Bonus.
  - **Schießbare Plasma-Fässer:** Strategisch platzierte, gut erkennbare Neon-Fässer, die bei Beschuss mit kurzer Kettenreaktion explodieren und Gegner aus der Deckung sprengen.
  - **Hack-Terminals (Mini-Objective):** 1–2 interaktive Terminals pro Arena (kurz `E` halten), die lokal ein kurzes EMP-Signal auslösen (Gegner-Schilde kurz stören) und Bonus-Cash/Fame geben.
- [x] **3D-Sieger-Podium & Taktik-Ping (`G` / Mausrad-Klick):**
  - **Sieger-Podium nach Match-Ende:** Zeige am Ende jedes Matches die **Top 3 Spieler** in ihren ausgerüsteten 3D-Skins + Cosmetics auf einem beleuchteten Cyber-Podium (der 1. Platz führt automatisch seinen ausgerüsteten Emote/Ice-Flex aus).
  - **Quick-Ping-System:** Per Taste `G` oder Mittelklick einen 3D-Marker in die Welt setzen (z. B. *„Gegner hier“* oder *„Bauplan-Drop“*), sichtbar im HUD und synchronisiert über Firebase.

## Phase 14: Online-Smoothness, Grafik-Presets & itch.io-Polish
- [x] **Multiplayer-Interpolation & Live-Ping-Anzeige:**
  - Glätte die Bewegung aller Online-Gegner, Bots und Krähen-Schwärme in `multiplayer.js` / `game.js` mit sauberer Positions- und Rotations-Interpolation (`lerp` / `slerp`), damit Spieler auch bei schwankendem Internet nicht ruckeln oder teleportieren.
  - Zeige oben klein den aktuellen **Ping (ms)** und optional einen **FPS-Zähler** im HUD an.
- [x] **Grafik-Presets (Low / Mittel / Hoch) für PC & Handy:**
  - Ergänze in den Einstellungen einen einfachen Schalter für **Grafik-Qualität (`LOW` / `MEDIUM` / `HIGH`)**, der automatisch `renderer.setPixelRatio`, Partikel-Menge und Licht-Effekte anpasst – damit `NeonFight2077` auf itch.io auch auf schwächeren Laptops und älteren Handys flüssig mit 60 FPS läuft.
- [x] **Finaler Bug- & Edge-Case-Check:**
  - Prüfe alle neuen Systeme aus Phase 10–13 (ADS-Zoom, Krähen-Fähigkeit, Bauplan-Drops, beide 3D-Drucker, Handy-Apps, Jump-Pads, Podium) auf Konsolenfehler, doppelte Event-Listener und sauberen Reset beim Map-Wechsel.
  ## Phase 15: Neue Arena „DEEP METRO“ (Unterirdische Cyber-U-Bahn) & Zug-Loot-Event
- [x] **Futuristische Tiefen-U-Bahn-Arena (`metro`):**
  - Baue eine komplett unterirdische, mehrstöckige Cyber-U-Bahn-Station, die **nicht an die Oberfläche führt, sondern nur noch weiter in die Tiefe geht** (tiefe Betonschächte, Rolltreppen/Rampen nach unten, düstere Neon-Röhren, Ticket-Gates, dunkle Gleistunnel und tiefe Abgründe/Lüftungsschächte).
  - **Map-Flow:** Gestalte das Layout so, dass alle Laufwege, oberen Galerien und Seitengänge gezielt auf den **zentralen Hauptbahnsteig + Gleisbereich** zulaufen – dort spielt sich der Großteil der Action ab.
  - Füge `DEEP METRO` sauber in die Arena-Auswahl (inkl. Karte/Vorschau) und in die Zufallsmap-Rotation ein.
- [x] **Periodisches Zug-Event (Alle 2 Minuten) & 20-Sekunden-Loot-Drop:**
  - **Ankunft (alle 120 Sekunden):** 10 Sekunden vorher blinken Warnlichter am Bahnsteig, ein tiefes Zug-Horn/Rumpeln ertönt über WebAudio und im HUD erscheint *„ZUG TRIFFT EIN – GLEIS 1“*. Ein futuristischer, beleuchteter Cyber-Zug fährt sichtbar aus dem Tunnel in die Station ein und hält genau am zentralen Punkt *(wer beim Einfahren auf den Gleisen steht, wird weggeschleudert / eliminiert)*.
  - **1-Minute-Zeitfenster (60s):** Sobald der Zug hält, öffnen sich die Türen und in der Mitte des Waggons/Bahnsteigs erscheint der **Große Zug-Loot-Drop** (goldener/cyanfarbener Tresor-Container mit Lichtstrahl & Minimap-Symbol). Ein sichtbarer **60-Sekunden-Countdown** läuft herunter, bevor der Zug wieder abfährt.
  - **20-Sekunden-Eroberung:** Spieler können den Loot-Drop öffnen, indem sie im Radius stehen / interagieren (**20 Sekunden** Öffnungszeit mit gut sichtbarem Fortschrittsbalken für alle). Wird der Spieler eliminiert oder verlässt den Bereich, pausiert/verlangsamt der Fortschritt; stehen beide Teams drin, ist der Drop **„UMKÄMPFT“**.
  - **Belohnung:** Wer die 20 Sekunden voll bekommt, knackt den Drop und erhält für sich/sein Team direkt **seltene Waffen-Baupläne (für den 3D-Drucker) + fettes Cash-Paket**, begleitet von Crowd-Jubel und Kommentator-Callout. Nach 60 Sekunden schließen sich die Türen und der Zug rauscht wieder ab in den Tunnel.

## Phase 16: Metro-Modus-Regeln (Barrikaden-Fähigkeit, längerer Respawn & 15-Kills-Sieg)
- [x] **Taktische Barrikaden-Fähigkeit (für jeden Spieler im Metro-Modus):**
  - Gib jedem Spieler auf der `metro`-Map zusätzlich eine **Barrikaden-Fähigkeit** (eigener HUD-Slot/Taste, z. B. `C` oder `V` + Controller-Button), mit der man vor sich eine halbhohe **Cyber-Energie-Barrikade** aufstellen kann.
  - Perfekt als schnelle Deckung am offenen Bahnsteig, während das eigene Team den 20-Sekunden-Zug-Drop öffnet.
  - **Balancing:** Jede Barrikade hält eine faire Menge Schaden aus (zerstörbar mit Riss-/Schild-Effekt), hat einen Cooldown (z. B. 15–20s) und pro Spieler können maximal 2 gleichzeitig stehen (älteste verschwindet automatisch).
- [x] **Längerer Respawn-Timer & 15-Kills-Siegbedingung:**
  - **Erhöhter Respawn-Timer:** Erhöhe die Respawn-Zeit in diesem Modus spürbar (z. B. auf **8 Sekunden** mit klarem Countdown im HUD), damit ein erfolgreicher Team-Wipe dem siegreichen Team wirklich genug Zeit verschafft, den 20-Sekunden-Zug-Drop sicher zu öffnen.
  - **Siegbedingung:** Gewonnen hat am Ende weiterhin das Team, das **als Erstes 15 Kills** erreicht (klarer Team-Kill-Counter `0 / 15` oben im HUD).
- [x] **Online-Synchronisation (Firebase) & Bot-Support:**
  - Synchronisiere Zug-Timer, Zug-Position, 20-Sekunden-Loot-Fortschritt und platzierte Barrikaden sauber über Firebase (`multiplayer.js`), damit alle Online-Spieler exakt denselben Zug und dieselbe Deckung sehen.
  - Lass KI-Bots im Metro-Modus aktiv zum Bahnsteig rotieren, sobald der Zug einfährt, damit auch Runden mit Bots richtig intensiv werden.
  ## Phase 17: 1v1-Taktik-Modus „NEON GULAG“ (Warzone-Style Duell-Arena)
- [x] **Enge, symmetrische Taktik-Arena (`gulag`):**
  - Baue eine kompakte, düstere Cyber-Gefängnis-/Beton-Arena im Warzone-Gulag-Stil: **100 % symmetrisch** (faire Startpunkte auf beiden Seiten), enge Sichtlinien, hohe Betonpfeiler, kniehohe Deckungen, schmale Flankengänge und kleine Peek-Winkel.
  - **Sound-Fokus:** Gedämpfte, hallende Beton-Akustik und **gut hörbare Gegner-Schritte**, damit richtiges Taktik- und Audio-Mindgame entsteht.
- [x] **Gulag-Regeln (Pure Skill, Best-of-5 & Overtime-Flagge):**
  - **Identisches Runden-Loadout:** Beide Spieler starten jede Runde mit exakt derselben zufällig gewählten Waffe (z. B. Runde 1: *Notfall-Pistole*, Runde 2: *Pulse SMG*, Runde 3: *Firework-Shotgun*, Runde 4: *Railgun*) + kleinem Start-Schild – reiner Skill-Vergleich ohne Gear-Vorteil.
  - **Best-of-5 (First to 3):** Nach jeder Runde kurzer Seitenwechsel + 3-Sekunden-Countdown mit sichtbarem Runden-Score (`2 : 1`) oben im HUD.
  - **Overtime-Flagge (Anti-Camping):** Wenn nach **30 Sekunden** noch niemand gefallen ist, spawnt exakt in der Mitte eine leuchtende **Overtime-Flagge** (mit Alarm-Sound & HUD-Hinweis). Wer sie **3 Sekunden** hält oder den Gegner vorher eliminiert, gewinnt die Runde.
  - **Belohnung & Online/Bot-Support:** Siege bringen hohes Cash, Fame & eine **Gulag-Win-Streak**-Anzeige. Funktioniert sowohl **1v1 Online über Firebase** (eigene schnelle 1v1-Lobby) als auch sofort gegen einen taktischen **1v1-Elite-Bot**.

## Phase 18: Waffen-Meisterschaften (Mastery-Camos) & Season Pass (Season 1)
- [x] **Waffen-Meisterschaften & Freischaltbare Tarnungen (Mastery Camos):**
  - Tracke pro Waffe dauerhaft die persönlichen **Kills & Headshots** im `save`-Objekt (rückwärtskompatibel + Firebase-Cloud-Sync).
  - **Meisterschafts-Stufen pro Waffe (im Waffen-/3D-Drucker-Menü anwählbar):**
    * *Stufe 1 (10 Kills):* **Carbon-Matt** (taktischer dunkler Look)
    * *Stufe 2 (25 Kills):* **Liquid Chrome / Gold** (starker Metallic-Glanz auf dem 3D-Waffenmodell)
    * *Stufe 3 (50 Kills):* **Animiertes Neon-Plasma / Glitch-Platin** (pulsierender, animierter Emissive-Effekt direkt auf der 3D-Waffe + besonderer Kill-Feed-Glanz)
  - Zeige beim Freischalten einer Meisterschaft ein fettes Popup im Match/Endscreen (*„MEISTERSCHAFT FREIGESCHALTET!“*).
- [x] **Kostenloser Season Pass – „SEASON 1: NEON UNDERGROUND“ (20 Stufen):**
  - Baue oben im Hauptmenü einen eigenen Tab **„SEASON PASS“** mit einer horizontal scrollbaren 20-Stufen-Leiste, aktuellem Level, XP-Fortschrittsbalken und **„ABHOLEN“**-Buttons.
  - **Season-XP verdienen:** Jedes Match, jeder geknackte Metro-Zug-Drop, jeder Gulag-Sieg und jeder abgeschlossene Handy-Auftrag gibt automatisch Season-XP.
  - **20 abwechslungsreiche Belohnungen** (100 % erspielbar, kein Echtgeld):
    * Gemischte Stufen mit **Cash-Paketen**, **Waffen-Bauplänen**, **Aufsatz-Teilen** (für die 3D-Drucker), exklusiven **Accessoires/Brillen** und **Titeln**.
    * *Stufe 10:* Exklusiver **Krähen-Effekt-Skin („Red-Eye Glitch Crows“)** für die Schwarze-Krähen-Fähigkeit.
    * *Stufe 15:* Exklusiver **Sieg-Emote** fürs 3D-Podium.
    * *Stufe 20 (Hauptpreis):* **Mythic „UNDERGROUND KING“-Skin + animiertes „S1 OG“-Abzeichen** (mit kleinem Fame-Boost).
  - Alles sauber im `save`-Objekt und in der Firebase-Cloud gespeichert.
  ## Phase 19: Modus-Feinschliff (Gulag-Regeln & Heal), Interaktiver Zug-Drop & Hologramm-Baupläne
- [x] **3D-Sieger-Podium & Arena-Events sauber pro Modus trennen:**
  - **Kein 3er-Podium im 1v1-Gulag:** Zeige das 3D-Sieger-Podium nur in Mehrspieler-/Bot-Matches mit 3+ Teilnehmern. Im **1v1-Gulag** erscheint stattdessen ein cleaner **1v1-Duell-Endscreen** (Sieger-Pose + Runden-Score, z. B. `3 : 1`, und Win-Streak).
  - **Kein Sturm / keine Groß-Events im Gulag:** Deaktiviere Sturm, Tornado, Solar-Strahl, Drohnen-Schwärme und zufällige Groß-Events auf der kleinen `gulag`-Map komplett, damit der Fokus zu 100 % auf dem engen Taktik-Duell bleibt.
- [x] **Taktischer Heal im 1v1-Gulag:**
  - Gib beiden Spielern im `gulag`-Modus eine taktische Heil-Option: entweder **1x Med-Stim pro Runde** (z. B. Taste `H` / eigener HUD-Button, heilt über 2 Sekunden ~40 HP mit kurzem Sound-Cue, sodass der Gegner das Heilen hören und pushen kann) **oder** ein einzelnes, neutrales **Heal-Pack** auf einer riskanten Seiten-Lane pro Runde.
- [x] **Kontext-Button am Metro-Zug-Drop (Geräte-abhängig):**
  - Sobald ein Spieler in `DEEP METRO` nah genug am **Zug-Loot-Drop** steht, erscheint ein klarer, dynamischer **Interaktions-Hinweis passend zum aktuellen Eingabegerät**:
    * **PC (Maus & Tastatur):** `[E] LOOT-DROP ÖFFNEN`
    * **Controller:** `[X] / [□] LOOT-DROP ÖFFNEN`
    * **Handy / Touch:** Direkt antippbarer, gut sichtbarer **„ÖFFNEN“**-Touch-Button im HUD.
  - Nach Aktivierung läuft der **20-Sekunden-Öffnungs-Fortschritt** sauber an (inkl. Fortschrittsbalken & Firebase-Sync).
- [x] **Blaue 3D-Hologramm-Baupläne & gestaffelte 3D-Drucker-Kosten:**
  - **Visuelles Drop-Feedback:** Sobald der Zug-Drop (oder ein Arena-Bauplan-Drop) aufgeht, schweben daraus leuchtende **blaue 3D-Hologramm-Baupläne** (rotierendes Cyan-/Blau-Wireframe-Hologramm mit Licht-Partikeln) heraus, die eingesammelt werden können.
  - **Klare Bauplan-Staffelung im 3D-Drucker:** Stelle sicher, dass man für **jede** freischaltbare Waffe **mindestens 2 gleiche Baupläne** braucht – und für stärkere/krassere Waffen deutlich mehr:
    * *Standard-Waffen (z. B. Bio-Root-Pistole / Aufsätze):* **2 Baupläne** + Cash
    * *Starke Waffen (z. B. Firework-Shotgun):* **3 Baupläne** + Cash
    * *High-Tier / Krassere Waffen (z. B. Railgun, Smart-Bumerang):* **4–5 Baupläne** + Cash
  - Zeige den genauen Fortschritt (z. B. `2 / 4 Baupläne`) direkt beim Einsammeln der blauen Hologramme und im 3D-Drucker-Menü an.
  ## Phase 20: Grafik-Overhaul, Aufgeräumtes Top-Menü & Visual-Upgrade (Season Pass + 7-Tage-Rewards)
- [x] **Next-Level 3D-Grafik-Upgrade (Three.js, unter Einhaltung der Grafik-Presets LOW/MED/HIGH):**
  - **Licht & Atmosphäre:** Aktiviere sauberes `ACESFilmicToneMapping`, füge gerichtetes Rim-Lighting auf Charakteren/Waffen, dezente volumetrische Neon-Lichtkegel, tiefere Raum-Atmosphäre (Exponential-Fog passend pro Map) und dynamische Mündungsfeuer-PointLights beim Schießen hinzu.
  - **Prozedurale PBR-Texturen (Canvas-Maps, keine externen Bild-Abhängigkeiten):** Erzeuge beim Laden scharfe Canvas-Texturen mit Bump-/Roughness-Maps für Beton, nassen Cyber-Asphalt (leichte Reflexionen), geriffeltes Metall und Neon-Gitter – damit Wände und Böden nicht mehr nach glatten Plastik-Blöcken aussehen.
  - **Combat-Juice & Kamera-Gefühl:** Füge fliegende Patronenhülsen, glühende Funken-Streifen, weichen Waffen-Sway beim Umschauen, leichten Kamera-Tilt beim Sliden/Wallrun und einen spürbaren Lande-Impakt nach hohen Sprüngen hinzu.
- [x] **Übersichtliches, modernes Top-Menü (UI-Redesign):**
  - Räume die obere Menüleiste komplett auf: Ersetze überladene Einzel-Buttons durch eine cleane, übersichtliche **Haupt-Navigation mit 5 klaren Tabs**: **`SPIELEN`**, **`ARSENAL & DRUCKER`**, **`SEASON PASS`**, **`SHOP & DRIP`** und **`PROFIL / SETTINGS`**.
  - Zeige Cash, Fame, Rang und Account-Status kompakt und sauber ausgerichtet in einer schlanken Status-Leiste an, ohne dass Elemente auf kleineren Bildschirmen oder Handys überlappen.
- [x] **Season Pass & 7-Tage-Willkommensgeschenke grafisch massiv aufwerten:**
  - **Season Pass mit echten Grafiken statt reinen Zahlen:** Rendere für jede der 20 Stufen hochwertige, individuelle **SVG-/Canvas-Belohnungs-Illustrationen** (z. B. stilisierte 3D-Waffen-Silhouetten, leuchtende Bauplan-Hologramme, Gold-/Chrom-Camos, Krähen-Emblem, Cash-Stacks, Mythic-Skin-Vorschau), klare Seltenheits-Farben (Rare Blau, Epic Lila, Mythic Gold mit laufendem Glanz-Effekt) und animierte Claim-Partikel.
  - **7-Tage-Belohnungen als edle Reward-Cards:** Baue das 7-Tage-Popup optisch komplett um mit schicken Karten, animierten Icons pro Tag, klar hervorgehobenem aktuellem Tag, extra großer **Tag-7-Jackpot-Karte** und einem sauberen Konfetti-/Neon-Burst beim Abholen.

## Phase 21: Wager-Matches (1v1, 2v2, 3v3) mit High-Roller-Einsätzen
- [x] **Team-Größen & Wager-Lobby (1v1, 2v2, 3v3):**
  - Erweitere den Duell-/Wager-Bereich so, dass Spieler nicht nur **1v1**, sondern auch **2v2** und **3v3** (Online über Firebase oder mit auffüllbaren KI-Bots) mit echtem Cash-Einsatz spielen können.
  - **Einsatz-Stufen (inkl. High-Roller):** Wählbare Einsätze pro Spieler: **`0 (Free)`**, **`250`**, **`1.000`**, **`2.500`**, **`5.000`**, **`10.000`** und **`25.000 Cash`** (Prüfung, ob der Spieler genug Cash besitzt; gesperrte Stufen klar markiert).
- [x] **Escrow-Logik, Live-Pott-Anzeige & faire Auszahlung:**
  - Beim Match-Start wird der Einsatz sicher vom Konto abgebucht und als goldener **„GESAMT-POTT: X.XXX CASH“** oben im Match-HUD angezeigt (z. B. 60.000 Cash Pott bei 3v3 mit 10.000 Einsatz).
  - Das Siegerteam erhält den gesamten Pott fair aufgeteilt (inkl. fettem Cash-Regen-Effekt auf dem Endscreen). Wer vorzeitig leavt, verliert seinen Einsatz (Anti-Abuse).

## Phase 22: Destruktible Maps, Schusslöcher & Ferngesteuerter iPad-Rocket-Launcher
- [x] **Persistente Schusslöcher (Bullet Decals) & Treffer-Effekte:**
  - Hinterlasse beim Beschuss von Wänden, Säulen und Deckungen saubere **3D-Einschusslöcher** (Brandrand + dunkler Einschlagskern, je nach Waffe klein bei SMG, groß/verkohlt bei Shotgun & Railgun) samt kurzem Staub-/Funken-Puff.
  - Nutze ein **Ring-Buffer-Pool-System (z. B. max. 100 aktive Decals)**, damit die Performance dauerhaft bei 60 FPS bleibt.
- [x] **Zerstörbare Wände & Deckungen auf den Standard-Maps:**
  - Mache ausgewählte Zwischenwände, Beton-Deckungen, Glas-Paneele und Brüstungen auf den normalen Arenen **destruktibel** (erkennbar an subtilen Struktur-Rissen / schwächeren Segmenten).
  - Jedes destruktible Wand-Segment hat eigene HP: Bei 50 % erscheinen sichtbare Risse, bei 0 % zerbirst die Wand mit krachendem WebAudio-Sound in fliegende 3D-Trümmerbrocken, sodass dauerhaft **neue Durchgänge und Sichtlinien** entstehen (Zustand über Firebase synchronisiert).
- [x] **Mittelpunkt-Event / Modus: Ferngesteuerter iPad-Rocket-Launcher:**
  - Ab einer festen Match-Zeit (z. B. nach **75 Sekunden**, mit HUD-Countdown & orangenem Lichtstrahl) spawnt in der **Mitte der Map** ein schwerer **Tactical-Rocket-Launcher** (auch als eigener wählbarer Modus **„ROCKET CONTROL“** mit regelmäßigem Nach-Spawn spielbar).
  - **iPad-Steuerung:** Sobald ein Spieler ihn aufnimmt und auslöst, hebt sein Charakter ein **futuristisches 3D-iPad** vors Gesicht *(sein Körper steht währenddessen real und angreifbar auf der Map!)*.
  - **Live-Raketen-Kamera:** Die Ansicht wechselt in eine taktische **iPad-Display-Optik** (Scanlines, Zielkreuz, Treibstoff-/Entfernungs-Anzeige). Der Spieler steuert die **bewusst eher langsame, träge Rakete** live mit Maus/Stick um Ecken und durch Gänge.
  - **Counterplay & Zerstörung:** Gegner hören das anfliegende Raketen-Pfeifen, sehen die rote Leuchtspur und können ausweichen oder die Rakete abschießen. Beim Einschlag reißt die massive Explosion **destruktible Wände und Deckungen im großen Radius weg** und richtet schweren Flächenschaden an.

## Phase 23: Smarter Event-Director, Erdbeben-Event & Kletternde Spinnenroboter (Comeback-System)
- [x] **Event-Director (Mehr Abwechslung – nicht jede Runde dasselbe!):**
  - Baue einen zentralen **Match-Event-Director**, der dafür sorgt, dass **Wölfe, Tornados, Solar-Strahl und Erdbeben NICHT mehr in jeder einzelnen Runde** spawnen.
  - Stattdessen wechselt das System intelligent (z. B. nur in jeder ~2. Runde ein Groß-Event, oder max. 1 zufälliges Haupt-Event pro Match aus einem rotierenden Pool, nie zweimal direkt hintereinander dasselbe).
- [x] **Neues Arena-Event: ERDBEBEN:**
  - Kündigt sich kurz mit tiefem Grollen und HUD-Warnung (**„SEISMISCHE AKTIVITÄT – ERDBEBEN!“**) an.
  - Für ~12–15 Sekunden: Starker, wummernder Sub-Bass über WebAudio, spürbares **Kamera-Beben**, herabrieselnder Staub/Geröll von oberen Ebenen, leichte Physik-Erschütterungen ( erschwertes Zielen), aufreißende Riss-Decals am Boden und vereinzelt herabstürzende Trümmerteile, die neue Deckung bilden.
- [x] **Kletternde Spinnenroboter (Anti-Snowball / Comeback-Mechanik):**
  - **Auslöser & Spawn-Luken:** Sobald ein Team im Match **stark führt** (z. B. ab +4 Kills Vorsprung), öffnen sich an den **Seitenwänden der Map kleine eigene Robot-Luken/Schächte**, aus denen 2–3 mechanische **3D-Spinnenroboter** krabbeln.
  - **Bewegung & Ziel-Logik:** Die Spinnenroboter sind **deutlich langsamer als Wölfe**, können aber mit animierten 3D-Beinen **an Wänden, Säulen und Deckungen hochklettern** (inkl. metallischem Klicken) und jagen **primär das führende Team**.
  - **Face-Hug & Button-Mash-Konter (`X`):**
    * Springt ein Spinnenroboter einen Spieler an, klammert er sich direkt **aufs Gesicht**: Die Sicht wird komplett verdeckt (dunkler Bildschirm mit animierten Spinnenbeinen direkt vor der Linse + rotes Alarm-HUD).
    * Ein pulsierendes Quick-Time-Event erscheint: **Ganz schnell hintereinander `[X]` drücken** (Geräte-abhängig: `[X]` auf PC/Controller, großer schneller Tap-Button auf Handy), um eine Kraft-Leiste zu füllen, bevor der Roboter schweren Schaden macht.
    * Bei Erfolg startet eine wuchtige **First-Person-Arm-Animation**: Der Spieler reißt den Roboter mit bloßer Armkraft vom Gesicht und **schmettert ihn hart auf den Boden**, wo er mit Funken und Metall-Knall zerspringt!
- [x] **Sichtbare Kampf-Animationen für alle anderen Spieler (Wolf & Spinnenroboter):**
  - Wenn ein Spieler gerade von einem **Wolf** zu Boden gedrückt wird oder gegen einen **Spinnenroboter im Gesicht** kämpft, ist das ab sofort **für alle Gegner und Teammates in 3D klar sichtbar**:
    * Der betroffene Charakter zeigt außen eine deutliche **Kampf-/Ring-Animation** (am Boden gegen den Wolf / mit beiden Armen vor dem Gesicht gegen die angeklammerte 3D-Spinne kämpfend),
    * Ein gut erkennbares **3D-Warn-Icon** schwebt über ihm + Kampf-Funken,
    * Vollständig über **Firebase (`multiplayer.js`)** synchronisiert, sodass Gegner die Situation erkennen oder Teammates den Roboter/Wolf runterschießen können.
    ## Phase 24: iPad-Raketen-Airburst, 3 Wählbare Spezial-Fähigkeiten & Freestyle-Combo-System
- [x] **iPad-Rocket-Launcher: Manuelle Luft-Sprengung (Airburst) & Not-Abbruch:**
  - **Vorzeitige Detonation:** Während der Spieler die Rakete übers iPad steuert, kann er jederzeit per **Linksklick / `Leertaste` / Controller-Trigger** (Handy: eigener „SPRENGEN“-Button) die Rakete **mitten in der Luft zünden** – perfekt, um Gegner hinter Deckungen, auf Drohnen oder im Sprung wegzusprengen.
  - **Sofortiger Not-Abbruch:** Per **`E` / `Rechtsklick` / `ESC`** bricht der Spieler die iPad-Steuerung sofort ab, klappt das iPad weg und zieht direkt wieder seine normale Waffe (die Rakete fliegt noch kurz geradeaus weiter und detoniert beim nächsten Kontakt).
  - **Körper-Gefahrensensor:** Nähert sich ein Gegner dem real stehenden Körper des Spielers auf unter 10 Meter, blinkt im iPad-Display ein roter Warnrahmen (**„ACHTUNG: GEGNER NAHE!“**) samt Alarm-Piepen.
- [x] **Fähigkeiten-Loadout (3 wählbare Taktik-Skills vor dem Match):**
  - Baue im **Arsenal**-Menü eine klare Auswahl für die aktive Spezial-Fähigkeit (Taste `E` / Fähigkeits-Slot) ein, sodass Spieler ihren eigenen Spielstil wählen können:
    1. **Schwarze Krähen** *(bestehend: Minimap-Aufklärung + Sturzflug-Blind)*
    2. **Phantom-Blink (Phasen-Dash):** Blitzschneller Cyber-Dash in Blickrichtung mit Neon-Nachbildern und kurzem Ausweich-Fenster – lässt sich nahtlos direkt in **Wallruns, Slides, Jump-Pads und Wall-Saltos** verketten.
    3. **Holo-Köder (3D-Klon):** Sendet einen laufenden 3D-Klon im exakten eigenen Skin + Cosmetics nach vorne. Schießt ein Gegner auf den Klon, zerspringt er in Glitch-Partikel und **markiert den Angreifer 4 Sekunden lang rot** (sichtbar im HUD & auf der Minimap).
- [x] **Freestyle-Trick-Combo-System (Movement-Chains für Style-Rank & Fame):**
  - Erkenne verknüpfte Parkour- und Kampf-Aktionen automatisch (z. B. *Wallrun → Wall-Salto → Drohnen-Surf → ADS-Air-Kill* oder *Zipline-Absprung → Phantom-Blink → Railgun-Hit*).
  - Zeige unten im HUD eine stylische, hochzählende **Trick-Combo-Leiste** mit Namen der Kette und Multiplikator (`x2`, `x3`, `x4`), die direkt Bonus-Fame und einen spürbaren Style-Rank-Schub gibt – inklusive knackigem Combo-Abschluss-Sound.

## Phase 25: Custom-Lobby „CHAOS-REGELN“ & Tracer-/Eliminations-Cosmetics
- [x] **Chaos-Regeln für Online- & Bot-Lobbies (Host-Menü):**
  - Ergänze im Lobby-Setup einen ausklappbaren Bereich **„CHAOS-REGELN“**, in dem der Host frei kombinierbare Fun-Modifikatoren aktivieren kann (sauber über Firebase an alle Spieler im Raum synchronisiert):
    * **Low Gravity:** Halbe Schwerkraft für verrückte Luft-Duelle und riesige Sprünge.
    * **Turbo-Parkour:** 1,4x Laufgeschwindigkeit, längere Wallruns und stärkerer Zipline-Boost.
    * **Nur Railgun & Grapple:** Alle starten nur mit Railgun, Grapple und Schild – pure Speed-Action.
    * **Fähigkeiten-Overdrive:** 50 % kürzere Cooldowns für Krähen, Blink, Holo-Köder & Barrikaden.
    * **Spinnen-Invasion:** Kletternde Spinnenroboter spawnen unabhängig vom Punktestand regelmäßig aus den Seitenluken.
  - Zeige aktive Chaos-Regeln beim Match-Start als kompakte Neon-Badges oben im HUD.
- [x] **Anpassbare Schuss-Tracer & Eliminations-Effekte (Drip & Flex):**
  - Füge im Arsenal/Drip-Menü zwei neue Cosmetic-Kategorien hinzu, die über **Waffen-Meisterschaften, Season Pass und Cash** freischaltbar sind:
    * **Schuss-Tracer-Farben:** z. B. *Standard*, *Cyber-Cyan*, *Toxisch-Grün*, *Gold-Funken* und *Blutrot-Glitch* (sichtbare Leuchtspuren bei jedem Schuss).
    * **Eliminations-Effekte:** Besiegte Gegner lösen sich je nach ausgerüstetem Effekt in *Neon-Pixelblöcke*, *fliegende Gold-Münzen*, *schwarze Krähenfedern* oder *Plasma-Ringe* auf.
  - Alles rückwärtskompatibel im `save`-Objekt und über Firebase-Cloud-Sync speichern sowie im Multiplayer für alle Spieler sichtbar rendern.
  ## Phase 26: Realistisches Waffen-Audio-Overhaul & Dark Cyberpunk/Trap-Soundtrack (Kein Retro-Piepsen!)
- [x] **Master-Audio-Engine mit Studio-DSP (`WebAudio`):**
  - Baue eine zentrale Audio-Signalkette mit **`DynamicsCompressorNode`** (harter Punch ohne Übersteuern), dezentem **`WaveShaperNode`** (Soft-Clip/Sättigung für aggressiven Druck) und einem prozedural erzeugten **`ConvolverNode`-Reverb** (echter Beton-/Hallen-Nachhall statt trockener Pieps-Töne).
  - Passe den Hall-Anteil automatisch an die Map an (tighter, harter Beton-Hall in `DEEP METRO` & `NEON GULAG`, breiterer Stadt-Slapback in `Neo-Shibuya` & `Shenzhen`).
- [x] **Fast-echte, mehrschichtige Waffensounds (4-Layer-Synthese statt „Laser-Pew“):**
  - Überarbeite **alle** Waffensounds komplett mit 4 synchronisierten Audio-Layern pro Schuss + leichter zufälliger Pitch-/Filter-Variation (`±4 %`), damit Dauerfeuer lebendig und niemals roboterhaft klingt:
    1. **Supersonic Crack (Transient):** Ultrakurzer, hochgefilterter White-Noise-Peitschenschlag (15–25 ms) für das realistische Knallen.
    2. **Pulver-Druck (Body/Punch):** Schneller Sub-Bass-Pitch-Drop (`180 Hz -> 45 Hz`) + gesättigtes Bandpass-Noise für spürbaren Wumms.
    3. **Mechanik & Hülsen:** Metallisches Verschluss-Klacken (`20–40 ms` verzögert) und zeitversetztes, helles **Patronenhülsen-Klirren** auf Beton/Metall.
    4. **Arena-Hall (Tail):** Abklingender Schuss-Nachhall über den Reverb-Bus.
  - **Individueller Realismus pro Waffe:**
    * *Pulse SMG:* Trockener, giftiger MP7-/Vector-Taktik-Snap (kein Sci-Fi-Laser!).
    * *Firework-Shotgun:* Brutaler Bass-Donner + mechanisches **Pump-Action-Durchladen (`Chk-Chk`)** nach jedem Schuss + knackiges Splitter-Prasseln.
    * *Railgun:* Tiefes elektromagnetisches Lade-Brummen gefolgt von einem massiven Überschall-Peitschenknall und metallischem Nachklingen.
    * *Notfall-Pistole:* Lauter, scharfer 9mm-/Desert-Eagle-Knall mit knackigem Schlitten-Snap.
    * *Smart-Bumerang & Bio-Root:* Realistisches, sattes Carbon-Luftschneiden bzw. schweres pneumatisches Zischen statt Cartoon-Effekten.
  - **Taktik- & Treffer-SFX:** Scharfer, trockener **Hitmarker-Tick** (CoD/Apex-Style), satter **Headshot-Crunch/Dink**, realistische Nachlade-Klicks (Magazin raus/rein + Verschluss), klirrender **Schild-Bruch** und dumpfe, realistische Schritte auf Beton/Metall.
- [x] **Komplett neuer Soundtrack (Dark Cyberpunk / Aggressive Trap & Industrial – KEIN Minecraft-Gedudel!):**
  - Entferne alle simplen, fröhlichen oder blockigen Retro-/Chiptune-Melodien restlos.
  - Erzeuge stattdessen einen düsteren, modernen **Dark-Trap / Rage-Cyberpunk-Beat** (Moll-/Phrygisch-Skalen, *John Wick / Cyberpunk 2077 / Dark Drill*-Atmosphäre):
    * **Schwerer, angezerrter 808-Sub-Bass** mit sauberen Pitch-Slides.
    * **Knackige Trap-Drums:** Druckvolle Kick (mit leichtem Sidechain-Ducking auf den Synths), scharfe Snare/Rimshot und dynamische 16tel/32tel-**Hi-Hat-Rolls**.
    * **Düstere Reese-Bass- & Industrial-Texturen:** Tiefpass-gefilterte, breite Synth-Flächen ohne nerviges Gedudel.
  - **Dynamische Intensität:** Im Hauptmenü nur düsterer Sub-Bass + atmosphärische Spannung; im Match knallt der volle Beat rein; im **1v1-Gulag (Overtime)** oder beim **Metro-Zug-Countdown** zieht der Filter dramatisch an.
  - Füge in den Einstellungen eine **Musik-Auswahl (`Dark Trap` / `Cyber-Industrial` / `Aus`)** sowie getrennte Lautstärkeregler für **Waffen-SFX** und **Musik** hinzu.
  ## Phase 27: Neue Mega-Arena „MACAU VEGAS STRIP“ (Größte Map, Hotels, Fontänen, Gondeln & Betretbarer Stripclub)
- [x] **Riesige Macau × Las Vegas Mega-Map (`macau_vegas`):**
  - Baue die **bisher größte Arena im Spiel** als luxuriösen Nacht-Boulevard, der **Macau und den Las Vegas Strip** verschmilzt:
    * **Ikonische Casino-Hotels:** Ein goldener, beleuchteter Lotus-Wolkenkratzer (Grand-Lisboa-Macau-Vibe), ein weiß-goldenes Luxus-Palace-Hotel mit Säulen, riesige animierte Neon-Werbetafeln (englische & chinesische Neon-Schriftzüge), Palmen-Alleen und leuchtende Brücken/Skywalks zwischen den Hotel-Ebenen.
    * **Freestyle- & Taktik-Flow:** Durch die Größe gezielt Ziplines, Jump-Ströme und mehrere Ebenen (Straßen-Strip, Hotel-Balkone, Dächer) einbauen, damit man trotz Mega-Größe extrem schnell von Fight zu Fight kommt.
    * Füge `MACAU VEGAS STRIP` in die Arena-Auswahl (inkl. Vorschau-Karte) und Map-Rotation ein.
- [x] **Periodische Hotel-Fontänen (Wasserstrahl-Katapult):**
  - Platziere vor dem großen Haupt-Hotel ein weitläufiges, beleuchtetes **Fontänen-Becken** (Bellagio-/Wynn-Macau-Style).
  - **Dynamische Wasser-Zyklen:** Alle ~15–20 Sekunden kündigen sich die Düsen kurz durch aufleuchtendes Bodenlicht und Blubbern an, bevor kraftvolle **3D-Wasserstrahlen** (animierte Wasser-Säulen + Gischt-Partikel + WebAudio-Wasserrauschen) meterhoch in die Luft schießen.
  - **Katapult-Physik:** Steht oder springt ein Spieler auf eine aktive Fontäne, wird er vom **Wasserstrahl hoch in die Luft geschleudert** – perfekt, um direkt auf Hotel-Balkone zu fliegen oder den Boost mit **Wallruns, Grapple, Drohnen-Surf und Freestyle-Combos** zu verketten.
- [x] **Gondeln (Venetian-Kanal-Gondeln & Sky-Gondeln):**
  - **Kanal-Gondeln:** Baue entlang der Hotel-Promenade einen beleuchteten türkisen Kanal im Venetian-Macau/Vegas-Stil, auf dem mehrere stilisierte **3D-Gondeln** ruhig entlangfahren. Spieler können direkt auf die fahrenden Gondeln springen und sie als bewegliche Plattform/Deckung nutzen.
  - **Sky-Gondeln (Seilbahn):** Spanne zusätzlich hoch über dem Strip eine leuchtende **Casino-Seilbahn mit fahrenden Glas-Gondeln** (Wynn-Palace-Macau-Style) von Hotel zu Hotel – Spieler können per Zipline/Fontäne darauf landen oder aus der Höhe sneaken.
- [x] **Komplett betretbarer Stripclub („VELVET NEON CLUB“):**
  - Baue direkt am Strip ein auffälliges, **vollständig betretbares Gebäude** mit leuchtendem Pink-/Violett-Neonschild, rotem Teppich, Samt-Absperrungen und **mindestens 3 taktischen Zugängen** (Haupteingang, Hintergassen-Tür, oberer VIP-Balkon), damit niemand den Raum unfair abcampen kann.
  - **Innenraum-Atmosphäre & Details:**
    * Hauptfläche mit erhöhter **Leucht-Bühne, Tanzstangen und animierten, stilisierten Club-Tänzerinnen** (menschliche 3D-Modelle im Pink-/Magenta-Spotlight, passend zum Street-Luxury-Stil wie in GTA/Cyberpunk).
    * Lange **Cocktail-Bar** (mit zerstörbaren Glas-Flaschen/Trennscheiben), abgerundete **rote Samt-VIP-Lounges** als enge Nahkampf-Deckung, Neon-Röhren an der Decke und spürbare Club-Atmosphäre (gedämpfter Bass, der beim Betreten der Tür satt hochfährt).
    * Integriere im VIP-Bereich einen gelegentlichen **Cash-/Bauplan-Spawn**, sodass sich Kämpfe im Club richtig lohnen.
- [x] **Performance-Absicherung für die Mega-Map:**
  - Nutze `InstancedMesh` für sich wiederholende Hotelfenster, Straßenlaternen und Palmen sowie sauber abgestimmtes Fog-/Cull-Distance-Management, damit auch diese größte Map in allen Grafik-Presets (`LOW`/`MED`/`HIGH`) stabil flüssig läuft.

## Phase 28: Human-Like Charakter- & Skin-Overhaul (Weg vom Roboter-Look!)
- [x] **Menschliche 3D-Anatomie & Gesichter (Kompletter Rig-Umbau):**
  - Überarbeite das 3D-Basismodell für **alle Spieler-Charaktere, Multiplayer-Avatare, Bots und das Sieger-Podium** grundlegend, sodass sie klar **menschlich statt nach eckigen Robotern** aussehen:
    * **Athletische menschliche Proportionen:** Sauber geformter Oberkörper mit ausgeprägter Schulter-/V-Form, sichtbarer Hals, abgerundete Ober-/Unterarme, echte Hände (statt Block-Klauen) und natürlich proportionierte Beine.
    * **Menschliche Köpfe & Gesichter:** Geformter Kopf mit Kinnpartie, Ohren, Hauttönen (mehrere wählbare/Skin-abhängige Hautfarben), Augen, Augenbrauen und klaren **Frisuren** (z. B. *Taper Fade*, *Braids/Dreads*, *Messy Hair*, *Slick Back*, *Ponytail*, *Beanie/Cap*) – keine dauerhaften Roboter-Helme oder Blech-Visiere mehr!
- [x] **Streetwear- & Luxus-Mode statt Sci-Fi-Blechpanzer:**
  - Verwandle die vorhandenen Skins und neuen Outfits in stylische, **menschliche Street- & Casino-Mode** (z. B. *Oversized Hoodies*, *Bomber- & Lederjacken*, *Lässiger Macau-High-Roller-Anzug mit offenem Kragen*, *Techwear-Cargohosen*, *detaillierte Sneaker*, optional *Sonnenbrillen, Ketten, Uhren*).
  - Bestehende freigeschaltete Skins (inkl. Season-Pass- & Mythic-Skins) bleiben rückwärtskompatibel im `save`-Objekt erhalten, nutzen aber ab sofort das neue, hochwertige **Human-Modell** (z. B. stylische leuchtende Nähte, Gold-Ketten oder Designer-Brillen statt klobiger Roboter-Rüstung).
- [x] **Flüssigere menschliche Animationen & 3D-Garderoben-Preview:**
  - Verbessere Lauf-, Sprint-, Sprung-, Slide-, ADS-Ziel- und Kampf-Animationen (inkl. Wolf-/Spinnen-Abwehr), sodass Gelenke (Schultern, Ellbogen, Knie, Torso-Drehung) natürlich und kraftvoll wirken.
  - Beleuchte den Charakter in der **Garderobe / Charakter-Auswahl** wie ein echtes Fashion-Lookbook mit weichem Front- & Rim-Light und Zoom-Option (Ganzkörper + Gesicht/Oberkörper).
  ## Phase 29: Komplettes Bug-Fixing, 60-FPS-Performance-Audit & Stabilitäts-Polish
- [x] **Null-Fehler-Audit & Saubere Match-Resets (Keine Abstürze / Ghost-States):**
  - Prüfe `index.html`, `game.js`, `multiplayer.js` und `style.css` systematisch auf alle Konsolenfehler, `undefined`-Zugriffe, Race-Conditions und doppelte Event-Listener.
  - **100 % sauberer Reset bei Match-Ende, Tod & Map-Wechsel:** Stelle sicher, dass beim Neustart oder Zurückkehren ins Menü **alle** laufenden Timer, Intervalle, Overlays und Zustände sauber beendet werden (z. B. Slow-Mo-Zeitlupe zurück auf `1.0x`, iPad-Raketen-Kamera zurück zum Spieler falls man beim Steuern stirbt, Spinnen-Face-Hug-QTE, Krähen-Schwärme, Erdbeben-Shake, Barrikaden, Metro-Zug-Timer und Fontänen-Zyklen).
- [x] **60-FPS-Performance-Boost & Speicherleck-Beseitigung (Three.js + WebAudio):**
  - **Memory-Leaks schließen:** Räume beim Map-Wechsel und beim Despawnen von Trümmern, Projektilen, Krähen, Spinnen und Partikeln alle nicht mehr genutzten Three.js-Geometrien, Materialien und Texturen sauber auf (`dispose()`) oder nutze konsequentes **Object-Pooling**.
  - **Mikroruckler (GC-Spikes) eliminieren:** Ersetze häufige `new THREE.Vector3()` / `new THREE.Raycaster()` / `new THREE.Box3()`-Erzeugungen innerhalb der Render-Schleife (`animate`/`update`) durch wiederverwendbare Temp-Objekte.
  - **GPU- & Licht-Optimierung:** Begrenze gleichzeitig aktive dynamische `PointLight`s (Mündungsfeuer/Explosionen/Neon), prüfe `InstancedMesh`-Nutzung besonders auf der großen **`MACAU VEGAS STRIP`**-Map und **`DEEP METRO`**, und stelle sicher, dass die Grafik-Presets (`LOW` / `MEDIUM` / `HIGH`) Pixel-Ratio, Schatten, Sichtweite und Partikelmenge spürbar entlasten.
  - **WebAudio-Stabilität:** Begrenze maximale gleichzeitige Sound-Stimmen und trenne beendete Audio-Nodes sauber (`disconnect()`), damit der Sound auch nach 15+ Minuten Dauerspielen nicht knackst, verzögert oder abstürzt.
- [x] **Gameplay-, Kollisions- & Modus-Check (Alle Kern-Systeme):**
  - **Destruktible Wände & Map-Kollisionen:** Prüfe, dass zerstörte Wand-Segmente auch wirklich ihre Kollisions-Hitbox entfernen (man muss sauber durchlaufen und durchschießen können), niemand im **Stripclub**-Eingang, auf **Gondeln**, an **Barrikaden** oder auf **Fontänen** festbuggt und man nicht durch den Boden fällt.
  - **Hitbox-Abgleich:** Gleiche Kopf- und Körper-Hitboxen exakt an die neuen **Human-Like Charaktermodelle** an (faire, knackige Treffer-Registrierung).
  - **Modus-Sonderregeln prüfen:**
    * *1v1 Gulag:* Kein Sturm, kein 3er-Podium, Heal & Overtime-Flagge funktionieren zuverlässig.
    * *Wager-Matches (1v1/2v2/3v3):* Kein doppelter Cash-Abzug, korrekte Pott-Auszahlung an Gewinner, sauberer Verlust bei vorzeitigem Leave.
    * *Deep Metro:* Kontext-Button (`[E]` / `[X]` / Touch) am Zug-Drop, 20s-Fortschritt, blaue Hologramm-Baupläne und 15-Kill-Sieg funktionieren fehlerfrei.
    * *3D-Drucker & Progression:* Bauplan-Anforderungen (2–5 Stück), Aufsatz-Drucker, Waffen-Meisterschaften, Season Pass, 7-Tage-Rewards und Save-Rückwärtskompatibilität prüfen.
- [x] **Multiplayer-Sync (Firebase), Steuerung & UI-Feinschliff:**
  - **Netzwerk-Throttling:** Begrenze Firebase-Positions-Updates sauber (z. B. auf ~15–20 Updates/Sek. statt 60/Sek.) mit flüssiger Client-Interpolation, damit Online-Matches nicht laggen oder Firebase überlasten, und räume verlassene Spieler sauber über `onDisconnect()` auf.
  - **Eingaben & itch.io-Iframe:** Prüfe Pointer-Lock-Wiederaufnahme (`ESC` → Weiter), Maus-ADS, Controller-Mapping und Mobile-Touch-Buttons auf saubere Reaktion ohne hängenbleibende Tasten.
  - **UI-Überlappungen fixen:** Stelle sicher, dass Top-Menü, HUD-Anzeigen, Wager-Pott, Trick-Combo-Leiste, Spinnen-QTE und Handy-Overlay auf `1280×720` (itch.io), Vollbild und Mobilgeräten sauber lesbar bleiben und sich nirgends überlappen.
  ## Phase 30: Gunplay- & Sicht-Overhaul, CoD-Minimap, Ducken & Kreatur-Limits
- [x] **Waffen-Balancing & offenere ADS-Visiere:**
  - **Mehr Damage für Pistolen & SMG:** Erhöhe den Basisschaden (und leichten Headshot-Multiplikator) der *Notfall-Pistole*, *Bio-Root-Pistole* und *Pulse SMG* moderat um ca. **+15–20 %**, damit sie im Nah- und Mittelkampf knackig und konkurrenzfähig sind.
  - **Visiere mit deutlich mehr Sicht:** Überarbeite alle 3D-Visier-Modelle beim Anvisieren (ADS) – mache Rahmen, Gehäuse und Kimme/Korn spürbar schlanker und offener (feiner Leuchtpunkt / klares Holo-Glas ohne dicke schwarze Balken), damit das Sichtfeld rund ums Ziel frei bleibt.
- [x] **CoD-Style Minimap oben rechts & Grafik-Feinschliff:**
  - **Minimap oben rechts:** Positioniere die Minimap fest in der **oberen rechten Ecke** im klassischen Call-of-Duty-Stil (kompaktes Quadrat mit feinem Neon-Rahmen, klarer Spieler-Blickrichtungs-Kegel, deutliche Gegner-Pings bei Schüssen/Krähen und **Höhen-Pfeile `▲` / `▼`** für Gegner auf anderen Ebenen). Verschiebe kollidierende HUD-Elemente (wie Kill-Feed/Timer) sauber, sodass nichts überlappt.
  - **Grafik-Lesbarkeit:** Verbessere Kontrast, Beleuchtungs-Tiefe und Textur-Schärfe (saubere Schatten-Kanten, weniger verwaschener Nebel auf kurzen Distanzen) bei stabilen 60 FPS.
- [x] **Bodenständigeres Movement & Ducken-Mechanik (Crouch):**
  - **Weniger hohe Standard-Jumps:** Reduziere die normale Sprunghöhe spürbar (realistischer, taktischer – Jump-Pads und Fontänen behalten ihren hohen Boost).
  - **Ducken (`Strg` / `C` / Controller `B`/`○` / Mobile-Button):** Baue eine saubere Ducken-Mechanik (Toggle oder Hold) ein: Kamera senkt sich weich ab, Spieler-Hitbox wird kleiner (man passt durch niedrige Schächte und kaputte Wandlöcher), Schrittgeräusche werden deutlich leiser und die Waffen-Streuung verringert sich leicht.
- [x] **Strengeres Kreatur-Limit & Tornado-Fix:**
  - **Weniger Spinnenbots & Wölfe (Globales Cap):** Begrenze die maximale Gesamtzahl gleichzeitig aktiver Kreaturen deutlich (z. B. maximal **1–2 Wölfe** oder **1–2 Spinnenroboter** insgesamt auf der Map gleichzeitig, längere Spawn-Pausen), damit Kämpfe taktisch bleiben und nicht überladen wirken.
  - **Tornado-Kamera & Map-Grenzen fixen:** Wenn ein Spieler vom Tornado erfasst wird oder ihn nutzt, reduziere die dichte Staub-/Partikelwand direkt vor der Kamera drastisch (klarere Rundumsicht beim Fliegen) und füge eine harte **Playable-Bounds-Begrenzung** hinzu, damit der Tornado den Spieler **niemals aus der Map** schleudert.

## Phase 31: Strategischer 32-Spieler Battle Royale – „BACKROOMS PROTOCOL“ (Mehr-Ebenen-Architektur)
- [x] **Neuer Spielmodus: 32-Spieler Battle Royale (`battle_royale`):**
  - Ergänze im Hauptmenü den Modus **„BACKROOMS ROYALE (32)“**: 1 Leben (kein Respawn), letzter Überlebender gewinnt.
  - **32 Teilnehmer (Online + Taktik-Bots):** Fülle freie Plätze automatisch auf volle **32 Spieler** mit strategischen KI-Bots auf (die looten, Ebenen wechseln, Deckung nutzen, schleichen und nicht alle blind auf einen Punkt rennen).
  - **Entspanntes, taktisches Pacing:** Verteile alle 32 Spawns weitläufig über die gesamte riesige Map, sodass die ersten Minuten bewusst ruhig, spannend und strategisch ablaufen (Looten, Positionieren, Schritte abhören) statt sofortigem Spawn-Chaos.
  - **Ground-Loot & Kisten:** Verteile Waffen, Munition, Schilde, Med-Stims, Barrikaden und seltene Baupläne logisch in Regalen, Nebenräumen und versteckten Schächten.
- [x] **Riesige Mehr-Ebenen-Map: Backrooms × Lagerhallen × Gulag (`backrooms_complex`):**
  - Baue eine große, verwinkelte, aber klar lesbare Indoor-Mega-Struktur über **4 miteinander verbundene Stockwerke**:
    * **Ebene 0 (Tiefkeller & Versorgungsschächte):** Enge Beton-Wartungsgänge, Rohre, niedrige Kriech-Schächte (nur geduckt passierbar) und düstere Lager-Gewölbe.
    * **Ebene 1 (Industrie-Lagerhallen & Gulag-Trakt):** Hohe Lagerhallen mit Metallregalen, Containern, Pfeilern und rauen, taktischen Beton-Sektionen im Gulag-Stil.
    * **Ebene 2 (Klassischer Backrooms-Sektor):** Weitläufige, unheimliche Liminal-Korridore und Zwischenräume mit abgenutzten Wänden, flackernden Leuchtstoffröhren und langen Sichtachsen.
    * **Ebene 3 (Obere Galerien, Catwalks & Dach-Zwischendecke):** Offene Metallstege mit Blick hinunter in die Lagerhallen und vielen vertikalen Flankier-Wegen.
  - **Kaputte Wände überall & viele Treppen:** Durchbrich regelmäßig Wände und Zwischendecken (Risse, Durchbrüche, eingestürzte Durchgänge zum Durchducken oder Durchschießen) und verbinde alle Stockwerke über **zahlreiche Treppenhäuser, offene Metalltreppen, Leitern und Luftschächte**.
  - **Performance-Absicherung:** Nutze `InstancedMesh` für Wände, Pfeiler, Regale und Leuchten sowie kluges Sichtweiten-/Raum-Culling, damit alle 4 Ebenen und 32 Spieler stabil mit 60 FPS laufen.

## Phase 32: 3D-Zone (Von Oben, Unten & Überall) + Gruselige Zonen-Monster (Ohne Zonen-Schaden)
- [x] **Dreidimensionale Schrumpf-Zone (Kommt von oben, unten und allen Seiten):**
  - Statt einer klassischen 2D-Kreiszone schrumpft die sichere Zone in `BACKROOMS ROYALE` als **3D-Box / 3D-Kugel** aus allen Richtungen gleichzeitig – **von oben (Decke), von unten (Keller) und von allen vier Seiten** – auf einen zufälligen End-Sektor auf einer bestimmten Ebene zusammen.
  - **Klare Orientierung:** Zeige die 3D-Zonengrenzen sichtbar als düstere, flimmernde Nebel-/Schattenwand im Raum an, markiere die sichere Zone auf der CoD-Minimap oben rechts und blende einen klaren **Ebenen-Indikator** im HUD ein (z. B. *„SICHERE ZONE: EBENE 2 ▲ TREPPE HOCH“*), damit man immer weiß, ob man hoch oder runter muss.
- [x] **Kein Zonen-Schaden – stattdessen tödliche, gruselige Backrooms-Monster:**
  - **0 direkter Zonen-Schaden:** Wer sich außerhalb der sicheren 3D-Zone aufhält, verliert **keine HP durch Gas oder Sturm**.
  - **Horror-Atmosphäre außerhalb der Zone:** Sobald man die sichere Zone verlässt, beginnen die Deckenlampen unheimlich zu flackern oder fallen aus, die Umgebung wird kälter/dunkler (leichte Vignette), und räumliche Horror-Sounds (fernes Kratzen, tiefes Atmen, metallisches Knacken über WebAudio) setzen ein.
  - **Gruselige Zonen-Entitäten (High-Damage Stalker):**
    * Nach wenigen Sekunden außerhalb der Zone spawnen in den dunklen Gängen unheimliche **3D-Backrooms-Monster** (überlange, dürre, schattenhafte Gestalten mit zuckenden Bewegungen, unnatürlich langen Armen und schwach glühenden Augen im Dunkeln).
    * Sie verfolgen Spieler außerhalb der Zone über Treppen und durch kaputte Wände, machen **sehr hohen Nahkampf-Schaden** (2–3 Treffer sind tödlich, begleitet von Schock-Sound und kurzem Kamera-Zucken) und zwingen Spieler mit echtem Nervenkitzel zurück in die sichere Zone.
    * **Taktik & Counterplay:** Man kann sie kurz durch Beschuss zurückstoßen/verlangsamen oder wegsprinten – aber sie sind extrem zäh und verschwinden erst wieder im Schatten, sobald man die sichere Zone erreicht.
  - **Firebase-Sync & Bot-Verhalten:** Synchronisiere die 3D-Zonen-Koordinaten, Ebenen-Phasen und Monster-Spawns sauber über Firebase und lasse die 32-Spieler-Bots aktiv Treppen hoch/runter in die sichere Zone rotieren, um den Monstern zu entkommen.
  ## Phase 33: Fortnite-Style Belohnungs-Enthüllung (Sequenzielle Post-Match-Rewards)
- [x] **Doppelte Belohnungs-Zeilen zusammenfassen & Endscreen entschlacken:**
  - Ersetze die überladene 6-Zeilen-Textwand auf dem Sieges-/Match-Endscreen (in allen Modi inkl. 1v1 Gulag, Metro, Battle Royale & Standard) durch eine cleane, zweistufige Belohnungs-Präsentation.
  - **Keine doppelten Werte mehr:** Summiere alle erhaltenen Werte eines Matches sauber zu jeweils **einem** Gesamtbetrag (z. B. Match-Cash + Gulag-Bonus = ein einziger `+$2.398 CASH`-Wert; ebenso bei Fame und Season-XP), optional mit kleinem Hinweis-Untertitel.
- [x] **Schritt 1 – Animierter Währungs- & Season-Pass-Zähler (Tick-Up):**
  - Nach Match-Ende zählen **Cash**, **Fame** und **Season-XP** zuerst kurz und knackig animiert von `0` auf den verdienten Betrag hoch (mit schnellem WebAudio-Tick-Sound und sattem Abschluss-Ping).
  - Zeige darunter eine breite, animierte **Season-Pass-Fortschrittsleiste**, die sich sichtbar füllt und bei einem Stufenaufstieg kurz golden aufblitzt (**„STUFE ERREICHT!“**).
- [x] **Schritt 2 – Fortnite-Style Einzel-Enthüllung („BELOHNUNG ERHALTEN!“):**
  - Baue eine **Reward-Queue (Warteschlange)**, die alle besonderen Freischaltungen aus dem Match **nacheinander einzeln** als große, stylische Showcase-Karte in der Bildschirmmitte präsentiert (mit drehendem Seltenheits-Strahlenkranz, Pop-In-Animation, Partikel-Burst und eigenem WebAudio-Fanfare-Sound je nach Seltenheit):
    * **Waffen-Baupläne:** Leuchtende blaue Hologramm-Karte mit Fortschrittsbalken (z. B. `4 / 3`) – ist die Waffe voll, knallt ein großes **`DRUCKBEREIT!`**-Badge drauf.
    * **Neue Titel / Zuschauer-Spitznamen:** Edle Banner-Karte (z. B. *„PYRO TRENDSETTER“*).
    * **Waffen-Meisterschaften / Camos:** Metallic-/Neon-Karte mit Vorschau der neuen Tarnung.
    * **Season-Pass-Stufen / Gulag-Rekord-Streak:** Eigene Highlight-Karte mit Hinweis auf abholbare Stufen.
  - **Komfortable Bedienung (Kein Feststecken):**
    * Jede Karte hat einen klaren **`WEITER`**-Button (auch per `Klick`, `Leertaste` oder Controller `A`/`✕` weiterschaltbar) sowie eine kleine Fortschrittsanzeige (`1 / 4`).
    * Oben/unten in der Ecke gibt es jederzeit einen **`ALLE ÜBERSPRINGEN (SKIP)`**-Button, der sofort zur kompakten End-Übersicht springt.
- [x] **Schritt 3 – Kompakte End-Übersicht & Schnell-Aktionen:**
  - Sobald alle Belohnungen durchgegangen (oder übersprungen) wurden, erscheint eine aufgeräumte, kompakte Gesamt-Übersicht (nur 1–2 cleane Icon-Zeilen statt Textwand) zusammen mit den Aktions-Buttons (`ICE FLEX`, `STATS TEILEN`, `INS MENÜ`, `3D SHOP`, `RANGLISTE`).
  - Falls mindestens ein Bauplan **`DRUCKBEREIT`** ist oder Season-Pass-Belohnungen abholbar sind, zeige einen kleinen leuchtenden Schnell-Button (**`ZUM 3D-DRUCKER`** / **`PASS ABHOLEN`**).
  ## Phase 34: Battle-Royale-Map-Ausbau (6 Ebenen, Fenster, Verbarrikadierbare Loot-Häuser & Boden-Waffen)
  > *Prüfstand: Abgehakte Punkte sind per Code-Review + Editor-Diagnose geprüft. Der Spieltest im Browser (Konsole, FPS, Online-Sync) steht noch aus.*
- [x] **Ausbau auf 6 Stockwerke (`backrooms_complex`):**
  - Erweitere die Battle-Royale-Mega-Struktur von 4 auf **6 voll bespielbare Ebenen (Ebene 0 bis Ebene 5)** mit klaren architektonischen Unterschieden zur Orientierung (z. B. *0: Tiefkeller/Schächte*, *1: Lagerhallen*, *2: Klassische Backrooms*, *3: Gulag-Zellentrakt*, *4: Büro-/Wartungs-Labyrinth*, *5: Hohe Dach-Galerien & Glas-Atrium*).
  - Verbinde alle 6 Stockwerke über noch mehr **Treppenhäuser, versetzte Metalltreppen, kaputte Wanddurchbrüche und Kriech-Schächte**.
- [x] **Mehr Fenster & vertikale Sichtlinien zwischen den Ebenen:**
  - Baue gezielt **Fenster, Glas-Brüstungen, Boden-Gitter, offene Lichtschächte und große Decken-/Wand-Fenster** zwischen benachbarten Ebenen ein (Glas-Scheiben sind **zerschießbar**!).
  - Spieler können dadurch aktiv von einer Ebene auf die Ebenen **darüber und darunter** spähen, Gegner spotten und vertikale Winkel für Hinterhalte nutzen.
- [x] **Kleine geschlossene Häuser / Hütten auf manchen Ebenen (High-Tier-Loot & Verbarrikadierbare Türen):**
  - Platziere auf mehreren Ebenen (besonders in den größeren Lagerhallen, Backrooms-Hallen und Dach-Sektoren) **kleine, komplett geschlossene Häuser / Liminal-Kabinen** (mit Dach, zerschießbaren Fenstern und **interaktiver Tür** zum Öffnen/Schließen per `[E]` / `[X]` / Touch).
  - **Verbarrikadierbare Türen (Kurzzeit-Deckung):** Ist eine Haustür geschlossen, kann der Spieler sie von innen **verbarrikadieren** (z. B. per `[F]` oder kurzem Gedrückthalten von `[E]` / `[X]` / Touch-Button „VERBARRIKADIEREN“). Sichtbare Metall-/Holz-Querstreben klappen mit schwerem Riegel-Sound vor die Tür.
  - **Zerstörbarkeit & Counterplay:** Verbarrikadierte Türen haben eine **begrenzte Haltbarkeit** (mit Riss-/Funken-Feedback) – gegnerische Spieler können sie mit wenigen Salven/Explosionen aufschießen oder durch die Hausfenster einsteigen.
  - **Garantierter starker Loot:** Im Inneren der Häuser liegen seltene Waffen, volle Schilde, Med-Stims und Baupläne – das Öffnen/Verbarrikadieren ist deutlich hörbar und sorgt für spannende Belagerungen.
- [x] **Verschiedene sichtbare 3D-Waffen als Boden-Loot (Ground-Loot):**
  - Verteile über alle 6 Ebenen (auf Böden, Regalen, Kisten und in den kleinen Häusern) echte **3D-Waffenmodelle direkt am Boden** mit dezentem farbigem Seltenheits-Leuchten und passender Munition daneben:
    * *Häufig:* Notfall-Pistole, Bio-Root-Pistole, Pulse SMG
    * *Selten:* Firework-Shotgun, Med-Stims, taktische Barrikaden
    * *Episch / Legendär (v. a. in geschlossenen Häusern & tiefen Räumen):* Railgun, Smart-Bumerang, blaue Hologramm-Baupläne
  - **Sauberes Aufheben/Tauschen:** Sobald man auf eine Boden-Waffe schaut, zeigt das HUD Namen + Seltenheit und den geräteabhängigen Taste-Hinweis (`[E]` / `[X]` / Touch-Button) zum direkten Aufnehmen oder Tauschen gegen die aktuelle Waffe.
- [ ] **60-FPS-Performance bei 6 Ebenen:** Nutze `InstancedMesh` für Wände, Fensterrahmen, Treppen und Häuser-Module sowie aktives Ebenen-/Distanz-Culling, damit die größere Map stabil flüssig läuft.
  - *Stand: InstancedMesh-Batches + Ebenen-/Distanz-Culling sind eingebaut. Offen: FPS im Browser messen (v. a. im Atrium, dort sind alle 6 Ebenen sichtbar), erst danach abhaken.*

## Phase 35: Battle-Royale-Pacing (5–6 Bots/Ebene, 1 Respawn, Langsameres Tempo, Schnellere Zone & Monster-Belagerung)
  > *Prüfstand: Per Code-Review + Editor-Diagnose geprüft, Spieltest im Browser steht noch aus. Offen: Online laufen die BR-Bots nur beim Host, andere Clients sehen sie nicht (bestand schon vor Phase 35).*
- [x] **Gleichmäßige Spawn-Verteilung über alle 6 Ebenen (5–6 Bots pro Ebene):**
  - Passe die Spawn-Logik im `battle_royale`-Modus so an, dass alle **32 Teilnehmer (Spieler + Bots)** strikt gleichmäßig auf **alle 6 Ebenen** verteilt starten (**exakt 5–6 pro Ebene** mit maximalem Abstand zueinander).
  - Bots looten sofort aktiv Boden-Waffen auf ihrer Start-Ebene, suchen geschlossene Häuser auf, kämpfen durch Fenster und navigieren sauber über Treppen zwischen allen 6 Ebenen.
- [x] **Exakt 1 Respawn pro Spieler („ZWEITE CHANCE“):**
  - Jeder Spieler (und optional auch Bots) startet im Battle-Royale-Modus mit genau **1 Respawn** (klar im HUD als `RESPAWN: 1 / 1` angezeigt).
  - **Beim 1. Tod:** Kurzer 4-Sekunden-Countdown (*„ZWEITE CHANCE – REDEPLOY...“*), danach spawnt der Spieler sicher innerhalb der aktuellen 3D-Zone auf einer freien Ebene (mit Basis-Pistole, leichtem Start-Schild und kurzem 2s-Spawnschutz), und der Zähler springt auf `0 / 1`.
  - **Beim 2. Tod (oder sobald nur noch die letzte kleine Final-Zone aktiv ist):** Endgültiges Ausscheiden (*„ELIMINIERT“* + Platzierung & Reward-Screen). Sauber über Firebase synchronisiert.
- [x] **Langsamere, taktischere Bewegungsgeschwindigkeit (nur im Battle-Royale-Modus):**
  - Reduziere Lauf-, Sprint- und Luft-Tempo **ausschließlich im `battle_royale`-Modus** spürbar (ca. **75–80 %** der normalen Arena-Geschwindigkeit), damit sich Positionierung, Deckung, Ducken, Schritte-Abhören und Fenster-Peeks deutlich strategischer anfühlen *(alle anderen Arena-Modi behalten ihr volles Tempo!)*.
- [x] **Schnellere 3D-Zone & Monster vs. verbarrikadierte Türen (Kurzzeit-Schutz):**
  - **Schnellere 3D-Zone:** Verkürze die Pausen zwischen den Zonen-Phasen und erhöhe das Schrumpf-Tempo der 3D-Zone moderat (**+25–30 % schneller**), mit klarem Ziel-Ebenen-Hinweis im HUD (z. B. *„SICHERE ZONE: EBENE 3 ▲“*).
  - **Monster durchbrechen verbarrikadierte Türen nach kurzer Zeit:** Wenn die 3D-Zone ein geschlossenes Haus umschließt, hält eine verbarrikadierte Tür die Backrooms-Monster **kurz auf (nur ca. 6–8 Sekunden bzw. 3–4 wuchtige Schläge)** – gerade genug Zeit für einen hektischen Med-Stim, schnelles Nachladen oder die Flucht durchs Fenster, aber **niemals zum dauerhaften Campen**.
  - **Horror-Feedback & Sync:** Während die Monster von außen dagegen schlagen, zittert die Tür sichtbar, Risse/Funken platzen auf und dumpfes Hämmern + Kratzen dröhnt über WebAudio, bevor die Barrikade krachend zersplittert und die Monster hineinstürmen (Tür- & Barrikaden-Zustände sauber über Firebase synchronisiert).
  ## Phase 36: Gulag-Taktik-Upgrade (Wählbare Profi-Bots & 5-Sekunden-Auto-Heilung)
  > *Prüfstand: Per Code-Review + Editor-Diagnose geprüft, Spieltest im Browser (Konsole, Balancing, Online-1v1) steht noch aus. Geheilt wird bis zum Gulag-Maximum von 75 HP (+25 Schild = 100), nicht bis 100 HP.*
- [x] **Wählbare Bot-Schwierigkeit im Gulag (z. B. „Standard“, „Taktik“, „Elite“):**
  - Füge im Gulag-Menü (bei Bot-Duellen) eine klare **Schwierigkeits-Auswahl** hinzu, damit Spieler die Bots auf Wunsch deutlich stärker stellen können:
    * **Standard:** Bisheriges faires Level zum Aufwärmen.
    * **Taktik (Stark):** Schnellere Reaktion, präziseres Zielen, aktives Nutzen von Deckungen und Flanken.
    * **Elite (Brutal / Versteck-Pflicht):** Sehr scharfes Aim, sofortiges Bestrafen von offenem Herumrennen, aktives **Pre-Aiming auf Ecken**, Reagieren auf laute Schritte/Schüsse, kurzes Zurückziehen bei wenig HP und gezieltes Flankieren. Man *muss* Deckung nutzen, sich gut verstecken, geduckt schleichen und sauber peeken, um zu gewinnen.
  - **Belohnungs-Anreiz:** Siege gegen stärkere Gulag-Bots geben einen kleinen Bonus-Multiplikator auf Cash & Fame (`1.25x` bei Taktik, `1.5x` bei Elite), sichtbar im Menü und auf dem Endscreen.
- [x] **Automatische, langsame Heilung nach 5 Sekunden ohne Schaden (Auto-Regen im Gulag):**
  - Sobald ein Spieler im Gulag **5,0 Sekunden lang keinen Schaden** erhalten hat, startet automatisch eine **langsame HP-Regeneration** (z. B. **+7 HP pro Sekunde** bis 100 HP).
  - **Sofortiger Reset bei Treffer:** Jeder eingehende Treffer stoppt die Heilung augenblicklich und setzt den 5-Sekunden-Timer wieder auf 0 – perfekt passend zum Versteck- und Deckungsspiel.
  - **Klares visuelles & akustisches Feedback:** Dezentes Pulsieren/Aufleuchten an der Lebensleiste (und optional kleiner `+`-Indikator) sowie ein sehr leiser Regenerations-Sound, sobald die Heilung nach 5 Sekunden einsetzt.
  - **Faires Duell-Balancing:** Auch starke Gulag-Bots (ab *Taktik/Elite*) nutzen diese Mechanik fair – wenn ein Bot angeschlagen ist, versucht er kurz hinter Betonpfeilern abzutauchen, um sich nach 5 Sekunden ebenfalls langsam hochzuheilen (zwingt den Spieler zu taktischem Druck statt endlosem Abwarten).
  - **Firebase-Sync:** Stelle sicher, dass die 5-Sekunden-Auto-Heilung auch in Online-1v1-Gulag-Matches sauber und synchron für beide Spieler funktioniert.
  ## Phase 37: Interaktive Macau-Casino-Automaten (Low-Stake Mini-Boosts, Anti-Pay2Win, Ohne Tresor)
  > *Prüfstand: Per Code-Review + Editor-Diagnose geprüft, Spieltest im Browser (Konsole, FPS, Online-Sync) steht noch aus. Reserve-Munition ist im Spiel unbegrenzt, Quick-Reload füllt daher die Magazine aller Waffen.*
- [x] **Interaktive 3D-Slot-Machines auf `MACAU VEGAS STRIP` (Kein Tresor):**
  - Platziere 4–6 stylische, leuchtende **3D-Spielautomaten** an gut erreichbaren, aber riskanten Spots auf der `macau_vegas`-Map (z. B. Hotel-Eingangshalle, Promenade am Fontänen-Becken und im VIP-Bereich des *Velvet Neon* Stripclubs).
  - **Klare Interaktion:** Schaut man auf einen Automaten, erscheint der geräteabhängige Hinweis (`[E]` / `[X]` / Touch-Button: **„SPIN – $25“**).
- [x] **Striktes Anti-Pay2Win-System (Niedriger Einsatz & Cooldown):**
  - **Winziger Einsatz:** Ein Spin kostet nur **$25 Cash** – so günstig, dass wirklich jeder Spieler sofort mitmachen kann. Hat ein Spieler weniger als $25 auf dem Konto, bekommt er automatisch einen **Gratis-Chip ($0)**, damit niemand ausgeschlossen ist.
  - **Anti-Spam-Cooldown:** Jeder Spieler hat nach einem Spin einen eigenen **30-Sekunden-Cooldown** (sichtbar als kleines Timer-Display direkt am Automaten). Niemand mit viel Cash kann sich dauerhaft durchbuffen.
  - **Taktisches Risiko:** Der Spin dauert ca. **2 Sekunden** mit animierten Walzen, Blinklichtern und gut hörbarem **WebAudio-Casino-Klimpern** – Gegner in der Nähe hören dich und können dich beim Zocken überraschen.
- [x] **Ausgewogene Mini-Boosts (Keine OP-Items!):**
  - Jeder Spin liefert ein faires, leichtes Ergebnis (keine unbesiegbaren Schilde, kein Damage-Boost, keine One-Shot-Waffen):
    * **Flow-Kick (~25 %):** Leicht erhöhtes Lauf- & Parkour-Tempo (**+15 % für 8 Sek.**) – ideal für schnelle Flanks oder Sprünge.
    * **Kleiner Top-Up (~25 %):** Stellt moderat **+25 HP** (oder +25 Schild, falls HP voll) wieder her.
    * **Quick-Reload (~20 %):** Füllt das aktuelle Magazin & Reserve-Munition sofort auf.
    * **Mini-Ping (~15 %):** Zeigt den nächsten Gegner auf der Minimap für kurze **3 Sekunden** an.
    * **Niete / „PECH GEHABT“ (~10 %):** Kurzes lustiges Tröten + kleine Funken am Automaten – kein Effekt.
    * **Style-Jackpot (~5 %):** Goldener Konfetti-Regen über dem Automaten + **+$100 Bonus-Cash** (oder +1 zufälliger Bauplan-Fortschritt) – cooles Highlight ohne unfairen Kampfvorteil im laufenden Match.
- [x] **60-FPS-Performance & Firebase-Sync:**
  - Nutze leichtgewichtige, wiederverwendbare Geometrien/Materialien (keine neuen `PointLight`s pro Automat) und synchronisiere Spin-Animation sowie Jackpot-Sound/Konfetti sauber über Firebase.
  ## Phase 38: Bot-vs-Bot-Kämpfe, Clever Montierte Kameras & Betretbare Gondeln (Macau Vegas)
  > *Prüfstand: Per Code-Review + Editor-Diagnose geprüft, Spieltest im Browser (Konsole, FPS, Mitfahren, Online-Sync) steht noch aus. Die Standard-Arenen zählen Punkte für Blau/Rot, dort kämpfen Bots daher gegen das andere Team; jeder gegen jeden gilt im Battle Royale.*
- [x] **Bots kämpfen und killen sich gegenseitig (Bot-vs-Bot AI):**
  - Erweitere die Bot-Zielerfassung in allen Solo-/Free-For-All-Modi (Standard-Arenen, Offline-Matches, Online mit Bot-Fill, Deep Metro, Macau Vegas & Battle Royale) so, dass Bots nicht mehr nur auf den Spieler fixiert sind, sondern **aktiv den nächsten sichtbaren Gegner** (egal ob Spieler oder anderer Bot) angreifen.
  - **Team- & Modus-Schutz:** In Team-Modi (z. B. 2v2/3v3 Wager) greifen Bots natürlich nur gegnerische Teams an; im 1v1 Gulag bleibt es beim reinen Duell.
  - **Echte Bot-Kills & Scoreboard:** Wenn ein Bot einen anderen Bot eliminiert, funktionieren Schaden, Hit-Effekte, Tod/Respawn (bzw. Ausscheiden im BR), **Kill-Feed-Einträge** (`[Bot A] 🔫 [Bot B]`) und die **Scoreboard-/Kill-Zähler** komplett korrekt – die Map fühlt sich dadurch richtig lebendig an.
- [x] **Clever platzierte, fest montierte Map-Kameras (Kein Schweben mehr!):**
  - Überarbeite die Positionierung aller Überwachungs-/Map-Kameras (besonders auf `MACAU VEGAS STRIP` und allen anderen Arenen), sodass **keine Kamera mehr frei in der Luft schwebt**.
  - **Realistische Montage & Winkel:** Befestige jede Kamera sauber mit einer kleinen **Wand- oder Deckenhalterung** direkt an Gebäudeecken, Eingängen (z. B. *Velvet Neon*-Eingang, Hotel-Lobby, Haupt-Promenade, Treppenaufgänge, Choke-Points) oder Lichtmasten – mit sinnvollem Blickwinkel auf stark frequentierte Laufwege und ohne dass Wände das Sichtfeld blockieren.
- [x] **Vollständig betretbare Gondeln auf `MACAU VEGAS STRIP` (Sky- & Kanal-Gondeln):**
  - **Betretbare Sky-Gondeln (Seilbahn-Kabinen):**
    * Baue die schwebenden Glas-Gondeln zu **echten betretbaren Kabinen** mit offenem Einstieg / breiten Türöffnungen und begehbarem Innenboden + umlaufendem Glas-Rahmen um (man kann von innen heraus- und hineinschießen, inkl. zerschießbarer Glas-Scheiben).
    * **Einstiegs-Stationen & Mitfahr-Physik:** Ergänze an den beiden Endpunkten (Hotel-Dach / Strip-Plattform) klare **Gondel-Stationen**, an denen jede Kabine kurz **~3–4 Sekunden hält/abbremst**, damit Spieler bequem hinein- und herauslaufen können (oder per Fontänen-Boost / Grapple direkt aus der Luft hineinspringen).
    * **Sauberes Mitbewegen:** Steht ein Spieler (oder Bot) in einer Sky- oder Kanal-Gondel, wird die exakte Positionsänderung der Gondel pro Frame sauber auf den Spieler übertragen – kein Abrutschen, kein Herausglitch-Bug.
    * **Jederzeit abspringen:** Man kann während der Fahrt über die offene Türseite direkt mitten über dem Strip abspringen (perfekt für Überraschungs-Drops oder Freestyle-Wallrun-Combos).
  - **Betretbare Kanal-Gondeln:** Stelle ebenso sicher, dass man sauber in die fahrenden Kanal-Boote am Strip hineinsteigen, darin in Deckung gehen (inkl. Ducken) und flüssig mitfahren kann.
  ## Phase 39: Charakter-Nametags über der Health-Leiste & Klare Team-Unterscheidung
  > *Prüfstand: Per Code-Review + Editor-Diagnose geprüft, Spieltest im Browser (Konsole, FPS, Lesbarkeit, Online-Teams) steht noch aus. Team-Farben gelten immer relativ zum eigenen Team: eigenes Team cyan/blau, Gegner rot – auch wenn man in Team ROT spielt.*
- [x] **Spieler- & Bot-Namen direkt über der 3D-Health-Leiste:**
  - Zeige über jedem Charakter (Online-Spieler und KI-Bots) den jeweiligen **Namen klar lesbar direkt über der Lebensleiste** an (immer zur Kamera gedrehtes Billboard mit dunkler Text-Umrandung / halbtransparentem Pill-Hintergrund für perfekten Kontrast auf hellen und dunklen Maps).
  - **Fairness & Anti-Wallhack-Regel:**
    * **Gegner:** Name + Health-Leiste erscheinen **nur bei direkter Sichtlinie** (oder kurz nach einem Treffer / beim Anvisieren) innerhalb einer sinnvollen Kampfreichweite – man sieht Gegner also *nicht* durch Wände oder Ebenen hindurch (wichtig für Gulag & Backrooms Battle Royale!).
    * **Eigene Teammates:** Name + kleines Team-Symbol bleiben auch auf größere Distanz und dezent durch Wände hindurch sichtbar, damit man sein Team im Kampf nie verliert.
  - **Cleanes Styling:** Keine überladene Schrift – bei Bots optional ein winziges `[BOT]`-Kürzel, bei Spielern der echte Username.
- [x] **Sofortige Team-Unterscheidung (2v2 / 3v3 Wager & Team-Modi vs. FFA):**
  - **Eindeutige Team-Farben:**
    * **Eigenes Team (Allies):** Klares **Neon-Cyan / Blau** für Namen, Health-Leiste und ein festes kleines **Team-Dreieck (`▼` / Schild-Icon)** über dem Kopf.
    * **Gegnerteam / Gegner in FFA & BR:** Klares **Signal-Rot / Orange** für Namen und Health-Leiste.
  - **Team-Farben direkt am 3D-Charaktermodell:** Ergänze an den Human-Like Charaktermodellen gut sichtbare, aber stilvolle **Team-Leuchtakzente** (z. B. farbige Neon-Schulterstreifen, Arm-LEDs oder dezenter Farb-Rim am Oberkörper in Team-Blau vs. Gegner-Rot), damit man Freund und Feind selbst im schnellen Nahkampf sofort erkennt, ohne dass der eigene Skin/Drip verloren geht.
  - **Minimap- & Fadenkreuz-Abgleich:**
    * Auf der CoD-Minimap oben rechts erscheinen eigene Teammates dauerhaft als **blaue/türkise Richtungs-Pfeile**, Gegner bei Schüssen/Recon als **rote Pings**.
    * Zeigt das Fadenkreuz auf einen eigenen Teammate, färbt sich der Zielpunkt kurz **blau/türkis** (verhindert unnötiges Draufballern im Getümmel).
- [x] **60-FPS-Performance (Canvas-Caching):**
  - Erzeuge die Nametag-Canvas-Textur pro Charakter **nur einmal beim Spawn** (und update die HP-Leiste nur, wenn sich die HP tatsächlich ändern – niemals 60x pro Sekunde neu zeichnen). Beim Despawn sauber `dispose()` aufrufen.
  ## Phase 40: Freestyle-Movement – Rückwärts-Hechtsprung (Back-Dive & Durch-die-Beine-Schießen)
  > *Prüfstand: Per Code-Review + Editor-Diagnose geprüft, Spieltest im Browser (Konsole, FPS, Kollisionen, Online-Sync) steht noch aus. Auf dem Handy gibt es dafür einen neuen SPRINT-Haltebutton.*
- [x] **Trigger & Steuerung (PC, Controller & Mobile):**
  - Drückt der Spieler am Boden gleichzeitig **Rückwärts + Sprint** (`S` + `Shift` am PC, linker Stick zurück + `L3` am Controller, oder Joystick zurück + Sprint-Button am Handy), löst das statt normalem Rückwärtslaufen einen dynamischen **Rückwärts-Hechtsprung (Back-Dive)** aus.
  - **Fairer Cooldown:** Kurzer **2,2-Sekunden-Cooldown** (dezente Anzeige am Movement-/HUD-Indikator), damit der Move sich flüssig in Combos einfügt, aber nicht unendlich gespammt werden kann.
- [x] **Physik, Rücken-Slide & Kollisions-Schutz:**
  - **Absprung & Landung:** Schneller Rückwärts-Impuls mit flachem Bogen (~0,35 s in der Luft), gefolgt von einem kurzen, geschmeidigen **Rücken-Slide** (~0,65 s) auf dem Boden mit Funken-/Staub-Partikeln und passendem WebAudio-Slide-/Aufprall-Sound.
  - **Niedrige Hitbox:** Während des Sprungs und Slides sinkt die Spieler-Hitbox auf tiefes Liege-/Duck-Niveau – perfekt, um unter Headshots wegzutauchen oder rückwärts hinter Deckung zu rutschen.
  - **Wand- & Map-Schutz:** Rückwärtiger Kollisions-Check verhindert, dass Kamera oder Charakter beim Rückwärts-Dive in Wände hineinclippen (prallt sauber ab bzw. stoppt an der Wand). Im Battle Royale wird die Dive-Distanz proportional zum langsameren Modus-Tempo (~80 %) skaliert.
  - **Sauberes Aufstehen:** Nach dem Slide richtet sich der Charakter weich wieder auf – hält der Spieler **Ducken** (`C`/`Strg`) gedrückt, bleibt er kurz tief; drückt er **Vorwärts/Sprung**, bricht er die End-Animation flüssig ab.
- [x] **First-Person-Ansicht: Sichtbare Beine & Durch-die-Beine-Schießen:**
  - **Kamera-Gefühl:** Kamera senkt sich weich fast auf Bodenhöhe ab mit leichtem filmischem Tilt/FOV-Kick, während **Aiming und Fadenkreuz zu 100 % präzise und normal steuerbar bleiben** (kein nerviges Verdrehen der Steuerung).
  - **3D-Beine im Blickfeld:** Während des gesamten Back-Dives und Slides werden die eigenen **3D-Beine, Knie und Sneaker** (passend in den Farben des ausgerüsteten Skins/Outfits) leicht angewinkelt links und rechts unten im Sichtfeld eingeblendet. Die Waffe liegt sauber in der Mitte dazwischen, sodass man buchstäblich **durch die eigenen Beine hindurch zielen, ADS nutzen und schießen** kann – ohne dass die Beine das Fadenkreuz oder Visier verdecken.
  - **Volle Feuerkraft:** Schießen, Nachladen und Anvisieren bleiben während des gesamten Sprungs und Rücken-Slides durchgehend aktiv.
- [x] **3rd-Person-Animation, Final-Kill-Style & Firebase-Sync:**
  - Synchronisiere den `backDive`-Zustand sauber über Firebase, sodass Gegner und Zuschauer das Human-Like Charaktermodell tatsächlich **rückwärts auf den Rücken hechten und zwischen den Beinen hindurchfeuern** sehen (inkl. voller Unterstützung in der Final-Kill-Slow-Mo!).
  ## Phase 41: Cinematic Final-Kill-Overhaul (1s-Dark-Transition, Längere Action-Kamera & Arena-Feuerwerk)
  > *Prüfstand: Per Code-Review + Editor-Diagnose geprüft, Spieltest im Browser (Konsole, FPS, Kamera, Audio, Online) steht noch aus. Bewusst ohne „FINAL KILL“-Banner: nur der Sieger-Name klein am unteren Rand.*
- [x] **1-Sekunden-Dramatik-Übergang („FINAL MOMENT“ – 0,0 s bis 1,0 s):**
  - Sobald der spielentscheidende letzte Kill fällt (in Arena, 1v1 Gulag, Wager, Deep Metro, Macau Vegas & Battle Royale), startet ein markanter **~1-Sekunden-Spannungs-Übergang**:
    * **Alles wird dramatisch dunkler:** Die Umgebung dimmt weich ab (starke Kino-Vignette + abgesenkte Szenen-Helligkeit + schmale Kino-Balken oben/unten), sodass der Fokus komplett auf dem entscheidenden Treffer liegt.
    * **Mikro-Hit-Stop & Audio-Sog:** Die Zeit bremst sofort tief ab (~0,08x Slow-Mo), alle normalen Kampfgeräusche werden dumpf gefiltert und ein tiefer **WebAudio-Sub-Bass-Drop / Herzschlag-Sog** baut spürbare Spannung auf.
- [x] **Längere, actionreiche Final-Kill-Sequenz (Gesamt ca. 5,5–6,5 Sekunden):**
  - **Phase A – Impact & Action-Orbit (1,0 s bis 3,8 s):**
    * Mit einem satten **Bass-Knall & Impact-Flash** schaltet die Sequenz in filmische Action-Slow-Mo (~0,2x).
    * **Dynamische Action-Kamera:** Statt starrer Ansicht schwenkt und kreist die Kamera aktiv nah am Geschehen (kurzer **Bullet-/Projektil-Follow** oder schneller Zoom-Punch auf den Einschlag, leichter **Camera-Shake** beim Treffer, deutlich sichtbare Leuchtspur, Funken- & Neon-Partikel-Explosion).
    * **Volle Style-Präsentation:** Spezial-Moves des Schützen (wie **Back-Dive**, Wallrun, Grapple oder ADS-Flick) bleiben sauber im Bild sichtbar, während das besiegte Ziel dramatisch zu Boden geht.
  - **Phase B – Sieger-Hero-Shot (3,8 s bis 6,2 s):**
    * Die Verdunklung lichtet sich weich, die Kamera gleitet in einem coolen **Low-Angle-Hero-Shot** um den Match-Sieger herum und blendet kurz ein knackiges Kino-Banner ein (`FINAL KILL // [NAME]` + Waffe / ggf. Style-Tag wie `BACK-DIVE`).
- [x] **Großes Feuerwerk von außerhalb der Arena:**
  - Sobald der finale Treffer sitzt und der Sieger gefeiert wird, starten **außerhalb der Arena-Grenzen** (hinter der Skyline, über dem Strip, den Hotels oder der Wüste) gestaffelt **6–10 leuchtende 3D-Feuerwerks-Raketen** hoch in den Himmel.
  - **Visuelle Salven:** Jede Rakete zieht einen goldenen/neonfarbenen Funken-Schweif nach oben und explodiert hoch am Himmel in großen, bunten Kugel- oder Ring-Salven (Cyan, Magenta, Gold, Neon-Grün) mit langsam herabregnenden Glitzer-Funken.
  - **Sound-Design:** Gestaffeltes WebAudio-Zischen beim Aufstieg + räumlich leicht verzögerter, dumpf hallender Feuerwerks-Knall und feines Knistern.
  - **Indoor-Map-Support (`backrooms_complex`, `deep_metro`):** Bei geschlossenen Decken steigen die Feuerwerks-Salven sichtbar außerhalb durch das Dach-Atrium/Lichtschächte auf und werden zusätzlich durch kleine Pyro-Funkenfontänen rund um den Sieger ergänzt.
- [x] **Nahtloser Übergang, 60 FPS & Bug-Schutz:**
  - **60-FPS-Performance:** Nutze wiederverwendbare/gepoolte Partikel-Meshes bzw. `THREE.Points` für alle Feuerwerks-Salven (keine neuen `PointLight`s pro Explosion).
  - **Sauberer Reset:** Nach den ~6 Sekunden (oder per manuellem Skip) blendet alles direkt in die **Fortnite-Style Belohnungs-Enthüllung** über. Alle Dimmungs-Overlays, Kino-Balken, Audio-Filter, Time-Scales und Feuerwerks-Partikel werden beim Match-Ende/Neustart garantiert auf 0 zurückgesetzt.
  - [x] **Cleanes HUD – `SSS` / `CLIPPED` / Style-Popups aus der Bildmitte & ohne Text:**
  - **Sichtfeld & Fadenkreuz 100 % frei halten:** Verschiebe alle Style-Rank-, Combo- und Kill-Popups (`SSS`, `SS`, `CLIPPED`, Trick-/Streak-Meldungen etc.) komplett aus der Bildschirmmitte an den **äußeren Rand** (klein und dezent z. B. am oberen rechten Rand unter der Minimap oder links am Rand).
  - **Kein Text-Spam:** Entferne alle Untertitel, Beschreibungen und Zusatztexte aus diesen Popups komplett (im schnellen Kampf ohnehin unlesbar) – zeige maximal ein kleines, cleanes Rang-Symbol/Badge (z. B. nur `S` / `SSS` oder ein kompaktes Icon), das kurz aufblitzt und nach ~1,2 Sekunden wieder verschwindet.
  - **Minimalistischer Final-Kill:** Auch während der Final-Kill-Sequenz keine vollen Textboxen in der Bildmitte – nur sauberes Kino-Bild (maximal dezent den Sieger-Namen klein am unteren Rand).
  ## Phase 42: Paketdienst-Overhaul (Zugängliches UI, 10er-Pack-Kauf & Großer Item-Pool)
  > *Prüfstand: Per Code-Review + Editor-Diagnose geprüft, Spieltest im Browser (Konsole, 60 FPS, Mobile/PC, Online) steht noch aus. Stufen: Street-Drop $1.200 / Cyber-Express $2.500 / VIP-Lieferung $6.000; 10x = 9-facher Preis + 1× Episch+ garantiert. Drops werden nicht mehr automatisch angelegt („AUSRÜSTEN“-Button).*
- [x] **Zugänglicheres & interessanteres Paketdienst-Menü:**
  - **Direkter 1-Klick-Zugang:** Platziere einen gut sichtbaren **„PAKETDIENST“**-Button direkt im Hauptmenü (neben Shop / 3D-Drucker) sowie als Schnell-Button auf dem Post-Match-Endscreen, sobald genug Cash für mindestens ein Paket vorhanden ist (mit dezentem Benachrichtigungs-Punkt bei abholbaren/leistbaren Paketen).
  - **Hochwertige Paket-Präsentation:** Statt schlichter Textliste bekommt der Paketdienst ein stylisches **Liefer-Terminal-Design** (z. B. animierte 3D-/Hologramm-Paketbox in der Mitte, klare Seltenheits-Wahrscheinlichkeiten per Info-Leiste, schwebende **Highlight-Vorschau** der seltensten Items und sauberer Kontostand-Anzeige oben).
  - **Interessantere Paket-Auswahl:** Zeige klar die Paket-Stufen (z. B. *Street-Drop*, *Cyber-Express*, *VIP-Lieferung*) mit eindeutiger Vorschau, was man daraus ziehen kann – ohne komplizierte Untermenüs.
- [x] **10 Pakete auf einmal kaufen & öffnen (`1x` vs. `10x` Multi-Drop):**
  - Ergänze neben dem normalen **`1x KAUFEN`**-Button direkt einen auffälligen **`10x KAUFEN`**-Button (mit kleinem Bundle-Anreiz, z. B. **10 % Rabatt** oder **mindestens 1 Episch/Legendär garantiert** – klar sichtbar als Badge am Button).
  - **Saubere 10er-Enthüllung (Schnell & Befriedigend):**
    * Beim 10er-Kauf startet eine knackige Liefer-Animation (Drohne/Kurier-Drop mit WebAudio-Sound), danach erscheinen alle **10 Karten als übersichtliches 2×5-Raster** (nacheinander schnell aufklappend mit Seltenheits-Glow und gestaffeltem Sound).
    * **Highlight-Moment:** Legendäre/Mythische Ziehungen blitzen mit extra Fanfare und Gold-/Neon-Strahlen kurz größer auf.
    * **Kein Klick-Stress:** Ein **`ALLE SOFORT AUFDECKEN`**-Button und ein **`NOCHMAL 10x`**-Button machen das Öffnen extrem flüssig.
    * **Duplikat-Schutz:** Bereits besessene Skins/Titel werden automatisch fair in **Bonus-Cash oder Bauplan-Fortschritt** umgewandelt (klar auf der Karte als `DUPLIKAT → +$...` markiert).
- [x] **Deutlich größerer, abwechslungsreicher Item-Pool (Rückwärtskompatibel im Save):**
  - Erweitere den Item-Pool massiv über alle Seltenheitsstufen (**Standard, Selten, Episch, Legendär, Mythisch**) mit echten, im Spiel nutzbaren und ausrüstbaren Inhalten:
    * **Waffen-Camos & Finishes (10+ neue):** z. B. *Carbon Matte*, *Chrome Mirror*, *Acid Graffiti*, *Tokyo Rain*, *Liquid Gold*, *Glitch VHS*, *Sakura Cyber*, *Lava Cracks*, *Obsidian Neon*, *Hologram Prismatic*.
    * **Outfit- / Drip-Styles (8+ neue):** Streetwear- & Cyber-Colorways für das Human-Like Charaktermodell (z. B. *Techwear All-Black*, *White-Gold VIP*, *Neo-Tracksuit*, *Midnight Racer*, *Backrooms Hazmat*, *Velvet Strip-Boss*, *Ghost Phantom*, *Chrome Runner*).
    * **Waffen-Baupläne & Aufsätze:** Direkt droppende Bauplan-Teile für Waffen sowie seltene Visier-/Mündungs-Aufsätze.
    * **Movement- & Kill-Effekte (6+ neue):** Eigene **Slide-/Back-Dive-Spuren** (z. B. Neon-Funken, Lila Rauch, Gold-Blitze, Ice-Kristalle) und **Kill-Effekte** (Pixel-Zerfall, Blitz-Burst, Konfetti-Pop).
    * **Zuschauer-Spitznamen / Titel & Profil-Badges (10+ neue):** Stylische Titel (z. B. *DRIP ARCHITECT*, *GULAG GHOST*, *BACKROOMS SURVIVOR*, *AIRTIME KING*, *HIGH ROLLER*, *MIDNIGHT FREESTYLER*) + kleine Icons.
    * **Bonus-Drops:** Gelegentliche Cash-Bündel, Season-XP-Boosts oder Gratis-Lieferchips.
  - **Sofort Ausrüsten & Save-Sicherheit:** Jedes neu gezogene Item kann direkt im Paketdienst-Ergebnisbildschirm per **`AUSRÜSTEN`**-Button angelegt werden und bleibt 100 % abwärtskompatibel zu bestehenden Accounts/Saves (alte Spielstände gehen nicht verloren).
  ## Phase 43: Battle-Royale-Ausbau (Klar sichtbare 3D-Zone, Größere Map, Mehr Loot & Doppelte Rundenlänge)
  > *Prüfstand: Per Code-Durchsicht + Editor-Diagnose geprüft, der Spieltest im Browser (Optik, Kollisionen, FPS, Online) steht noch aus. Map jetzt 154 × 154 m (+36 %), 14 Loot-Häuser, 60 Treppen, 6 Zonen-Phasen mit zusammen 256 s (vorher 128 s).*
- [x] **3D-Zone im Battle Royale deutlich besser erkennbar machen:**
  - **Hochkontrastige 3D-Zonenwände (Seiten, Decke & Boden):** Ersetze den zu unauffälligen Nebel durch klar lesbare, halbtransparente **Neon-Schatten-/Scanline-Wände** (z. B. tiefes Karmesinrot/Violett mit langsam wanderndem Gitternetz und deutlich leuchtenden **Schnittkanten**, wo die Zone Böden, Wände oder Decken schneidet). So erkennt man auf einen Blick auf jeder Ebene exakt, wo innen und außen ist.
  - **Sichtbare Zonen-Grenze von oben & unten:** Ziehe auf der Decken- und Boden-Ebene der 3D-Zone ebenfalls ein deutliches, leicht pulsierendes Energie-Gitter ein, damit man sofort merkt, wenn die Zone von **oben** oder **unten** auf das eigene Stockwerk drückt.
  - **Klarere Orientierung (HUD & Minimap):**
    * Zeige auf der CoD-Minimap oben rechts sowohl die **aktuelle 3D-Zone** (kräftige Linie) als auch die **nächste sichere Ziel-Zone** (gestrichelte weiße/türkise Vorschau) an.
    * Ergänze am oberen HUD-Rand einen gut sichtbaren **Richtungs- & Ebenen-Kompass** zur sicheren Zone (z. B. Richtungspfeil + `SICHERE ZONE: EBENE 3 ▲ • 64m`) sowie eine eindeutige Bildschirmrand-Warnung, sobald man sich der Grenze nähert oder sie verlässt.
- [x] **Größere Backrooms-Map (`backrooms_complex`, ~35–45 % mehr Fläche pro Ebene):**
  - Erweitere die Grundfläche aller **6 Ebenen** spürbar (mehr verbundene Lagerhallen-Sektionen, zusätzliche Backrooms-Flügel, weitere Gulag-/Büro-Räume, zusätzliche Treppenhäuser/Schächte und **3–4 weitere geschlossene, verbarrikadierbare Loot-Häuser**).
  - Skaliere die **32 Start-Spawns** (weiterhin gleichmäßig 5–6 pro Ebene) sowie die Bot-Patrouillen- und Rotations-Punkte sauber auf die neue, größere Map-Fläche mit.
  - **60-FPS-Schutz:** Behalte `InstancedMesh` sowie striktes Ebenen- und Distanz-Culling konsequent bei, damit die größere Grundfläche keine Frame-Drops verursacht.
- [x] **Deutlich mehr Loot & Looting-Tiefe:**
  - Erhöhe die Anzahl der **Ground-Loot-Spawns, Loot-Regale, Vorratskisten und versteckten Schacht-Verstecke** über alle 6 Ebenen deutlich (~+60–80 % mehr Spawns, passend zur größeren Map).
  - Verteilte Loot-Mischung: Mehr verschiedene 3D-Bodenwaffen, Munitions-Packs, Schild-Batterien, Med-Stims, taktische Barrikaden, Waffen-Aufsätze und seltene blaue Baupläne – mit spürbar höherer Tier-Qualität in geschlossenen Häusern, tiefen Kellerräumen und schwer erreichbaren Dach-Galerien.
- [x] **Etwa doppelte Rundenlänge durch größeres Map-Pacing:**
  - Passe die **3D-Zonen-Phasen** so an die größere Map an, dass eine vollständige Battle-Royale-Runde im Schnitt **etwa doppelt so lang** dauert wie bisher:
    * Längere Anfangs- und Zwischen-Pausen zum entspannten, strategischen Looten, Erkunden und Positionieren.
    * Langsameres, weitläufigeres Schrumpfen über zusätzliche Zwischenstufen (z. B. 6 statt 4 Zonen-Phasen), sodass Kämpfe sich organisch über die größere Map verteilen und der 1 Respawn („Zweite Chance“) sinnvoll nutzbar bleibt.
    * Die Monster außerhalb der Zone bleiben genauso gefährlich, sodass man trotzdem rechtzeitig rotieren muss, aber nie unfair gehetzt wird.
    ## Phase 44: Battle-Royale-Polish (Anti-Wall/Dach-Clipping, Smartere Zonen-Bots, Mehr Verstecke & Online-Spectator-Modus)
  > *Prüfstand: Per Code-Durchsicht + Editor-Diagnose geprüft, der Spieltest im Browser (Kamera, Bot-Wege, FPS, Online-Sync, Zuschauer-Modus) steht noch aus. Bekannte Grenze: Wer mitten in ein laufendes Online-BR einsteigt und dabei zum Host wird, startet Bots & Zone neu.*
- [x] **Kein Durch-Wände- oder Durch-Dächer-Schauen mehr (Kamera-Anti-Clipping):**
  - **Decken- & Sprung-Schutz:** Füge einen strikten oberen Kopf-/Decken-Kollisionscheck ein – wenn der Spieler **springt**, sprintet, auf Kisten klettert oder unter niedrigen Rohren/Zwischendecken unterwegs ist, stoppt die Kamera sauber mit Sicherheitsabstand *unter* der Decke, sodass man niemals in das Stockwerk darüber blicken kann.
  - **Wand- & Ecken-Schutz:** Verhindere beim **Sprinten**, Ducken, ADS-Zielen, Back-Dive oder engen Anlehnen an Wände/Türen/Säulen, dass die Kamera-Near-Plane durch Wand-Polygone clippt (sauberer Spieler-Kollisionsradius > Kamera-Near-Plane + ggf. Mini-Ray/Sphere-Pushback von Wänden weg).
- [x] **Smartere Battle-Royale-Bots (Sterben deutlich seltener in der 3D-Zone):**
  - **Frühzeitige 3D-Zonen-Rotation:** Bots warten nicht mehr, bis die Zone sie verschluckt, sondern berechnen rechtzeitig vor jeder Schrumpf-Phase, ob ihre Position (inkl. ihrer **aktuellen Ebene 0–5**) außerhalb der nächsten sicheren 3D-Zone liegt – und rotieren frühzeitig los.
  - **Zuverlässige 6-Ebenen-Treppen-Navigation:** Wenn die sichere Zone auf einem anderen Stockwerk liegt, steuern Bots gezielt das nächste erreichbare Treppenhaus bzw. eine freie Rampe an, wechseln sauber die Ebene und priorisieren die **Flucht aus der Zone / vor Monstern** klar über endlose Nebenkämpfe.
  - **Anti-Stuck-Logik:** Bleibt ein Bot länger als ~2,5 Sekunden an einer Ecke, Tür oder Kiste hängen, führt er automatisch ein kurzes Ausweichmanöver (Seitenschritt/Sprung/neues Ziel) aus, statt in der Zone hängen zu bleiben und zu sterben.
- [x] **Deutlich mehr taktische Verstecke auf allen 6 Ebenen:**
  - Ergänze gezielt über die gesamte Backrooms-Map abwechslungsreiche, authentische **Versteck-Spots** (mit sauberer Kollision & `InstancedMesh` für 60 FPS):
    * **Nischen & Unter-Treppen-Verstecke:** Dunkle Hohlräume unter Treppenaufgängen, schmale Wartungs-Nischen und halb geschlossene Lager-Buchten.
    * **Schränke, Spinde & Kisten-Labyrinthe:** Offene/halb geöffnete Industrie-Spinde, dichte Regal-Gassen, Container-Zwischenräume und niedrige Kriech-Ecken (nur **geduckt** erreichbar).
    * **Nebenkammern & dunkle Winkel:** Kleine Abstellräume in den Büro-/Gulag-Trakten sowie bessere Innen-Deckungen in den geschlossenen Loot-Häusern – ideal, um Gegner vorbeilaufen zu lassen, sich vor dem *Lauscher* wegzuducken oder Hinterhalte zu legen.
- [x] **Online-Spectator-Modus nach endgültigem Ausscheiden:**
  - **Nahtloser Einstieg:** Sobald ein Spieler im Online-Battle-Royale endgültig eliminiert wurde (also nach Verbrauch seines 1 Respawns bzw. in der Final-Zone), erhält er neben *„INS MENÜ / BELOHNUNGEN“* direkt die Option **`ZUSCHAUEN (SPECTATE)`** (oder wechselt nach kurzem Delay automatisch in die Spectator-Ansicht, mit jederzeit erreichbarem Exit-Button).
  - **Live-Kamera auf verbleibende Spieler:** Die Kamera folgt flüssig (glatte Interpolation ohne Ruckeln) einem noch lebenden **Online-Spieler** (oder verbleibenden Bot, falls keine anderen Menschen mehr leben) aus einer sauberen Schulter-/3rd-Person- oder First-Person-Perspektive inkl. Blickrichtung aus dem Firebase-Sync.
  - **Durchschalten & Auto-Switch:**
    * Spieler können per **`[A]` / `[D]`**, **Links-/Rechtsklick**, Controller **`LB` / `RB`** oder **Mobile-Pfeilbuttons** jederzeit zwischen allen lebenden Teilnehmern wechseln.
    * Scheidet der beobachtete Spieler aus, schaltet die Kamera automatisch nach ~1,5 Sekunden auf den Killer oder den nächsten Überlebenden weiter.
  - **Cleanes Spectator-HUD:** Kompakter, nicht störender Streifen am unteren Rand mit **`ZUSCHAUER: [NAME]`**, deren HP/Schild, Kills, verbleibenden Spielern (`ÜBRIG: 7 / 32`) und einem klaren **`VERLASSEN & BELOHNUNGEN`**-Button.
  - **Final-Kill & Match-Ende:** Wer bis zum Schluss zuschaut, erlebt den **Final-Kill + Feuerwerk** live mit und landet danach sauber in seiner eigenen Belohnungs-Enthüllung (ohne kaputte Kamera-Zustände im nächsten Match).
  - [x] **Leichter Fallschaden & Lande-Slow nach tiefen Stürzen (exklusiv im `battle_royale`-Modus):**
  - **Fairer Schwellenwert (Parkour-freundlich):** Normale Sprünge und 1 kleines Stockwerk lösen **keinen** Fallschaden aus – alle schnellen Arena-Modi (Neo-Shibuya, Macau Vegas etc.) bleiben komplett ohne Fallschaden.
  - **Moderater Fallschaden ab ~2 Ebenen Fallhöhe:** Fällt ein Spieler im Battle Royale mehrere Ebenen hinunter (z. B. durch Lichtschächte, das Dach-Atrium oder zerschossene Fenster), erhält er gestaffelten, moderaten Fallschaden (z. B. ca. **15–20 HP** ab ~2 Ebenen, steigend bis max. ~**45–50 HP** bei sehr tiefen Stürzen).
  - **Kurzer Lande-Slow („AUFPRALL“):** Nach einem Sturz über mindestens ~2 Ebenen ist der Spieler für ca. **2,0–2,5 Sekunden spürbar verlangsamt** (~55 % Tempo, kein Sprint/Back-Dive während des kurzen Schocks), begleitet von einem dumpfen **WebAudio-Aufprall-Sound**, leichtem **Kamera-Wackler** und kurzem Bildschirmrand-Feedback. Man überlegt sich also zweimal, ob man blind drei Stockwerke hinunterspringt.
- [x] **Stärkere Bot-Waffen & Taktisches Versteck-/Deckungsverhalten im Battle Royale:**
  - **Bessere Waffen-Progression:** BR-Bots laufen nicht mehr nur mit schwachen Basis-Pistolen herum – sie rüsten beim Looten aktiv auf **stärkere Waffen** auf (Pulse SMG, Firework-Shotgun, Railgun, Smart-Bumerang) und tauschen schwache Waffen sauber aus, sodass Gefechte im Mid- und Late-Game spürbar knackiger sind.
  - **Deckungs- & Versteck-KI:** Werden Bots unter Beschuss genommen, sind unter ~50 % HP oder hören Schritte in der Nähe, rennen sie nicht stumpf übers offene Feld, sondern:
    * suchen gezielt nahe **Kisten, Wände, Nischen, Spinde oder offene Loot-Häuser** als Deckung auf,
    * **ducken** sich kurz dahinter, laden in Ruhe nach (oder nutzen ein gefundenes Med-Stim),
    * halten kurz einen **Winkel / Hinterhalt** oder peeken seitlich wieder heraus, statt sich gratis abschießen zu lassen.
    ## Phase 45: Apex-Tactical UI-Overhaul (Vollbild-Layouts, Rollbare Menüs & Radikale Text-Diät)
  > *Prüfstand: Per Code-Durchsicht + Editor-Diagnose geprüft, der Spieltest im Browser steht noch aus.*
- [x] **Neues Apex-Style Design-System (Graphit, Weiß & Signal-Rot):**
  - Ersetze die engen, zentrierten Cyan-Boxen in allen Haupt-Overlays (Shop, Season Pass, 3D-Drucker/Loadout, Paketdienst) durch eine **scharfkantige High-Tech-Wettkampf-Optik**:
    * **Farbpalette:** Mattes tiefes Graphit (`#0d1016` / halbtransparentes `rgba(13,16,22,0.88)` mit leichtem `backdrop-filter: blur`), gestochen scharfe weiße Typografie, **Signal-Rot (`#ff2e43`)** als primärer Aktiv-/CTA-Akzent und dezente `1px`-Stahlrahmen (`rgba(255,255,255,0.14)`). Seltenheitsfarben erscheinen nur noch als schlanke linke/obere Akzent-Leiste an Items.
    * **Geometrie & Header:** Angeschrägte taktische Ecken (`clip-path`), klare einzeilige Top-Bar über die volle Breite (Titel links, Tabs mittig, Währungen + `ZURÜCK`/`FERTIG`-Button sauber rechts – **kein Umbruch in eine zweite Zeile** mehr).
    * **Custom-Scrollbars:** Entferne klobige graue Standard-Scrollbalken komplett zugunsten extrem dünner, dunkler Track-Linien (oder sauberem Drag-/Mausrad-Scrollen).
- [x] **Split-Screen im Shop (3D-Charakter endlich im Vollbild sichtbar):**
  - Baue den Shop von der zentrierten Box auf ein **Apex-Split-Screen-Layout** um:
    * **Links (~42 % Breite):** Schlanke, schwebende Outfit-/Kategorie-Spalte mit horizontal rollbaren Kategorie-Tabs, kompaktem Hautton-/Frisur-Selector und großzügigeren Outfit-Karten.
    * **Rechts (~58 % Breite):** Komplett freies Blickfeld auf den **3D-Charakter** (inkl. sauberer Kameraverschiebung nach rechts, damit nichts mehr verdeckt wird).
  - **Radikale Text-Diät auf Shop-Karten:** Streiche alle 3-zeiligen Bonus-Romane von den Kacheln – jede Outfit-Karte zeigt nur noch eine markante Farb-/Stil-Vorschau, den **Namen** und **Preis / Aktiv-Badge**. Zusatzinfos erscheinen maximal in einer kompakten 1-Zeilen-Leiste am unteren Rand der Auswahl.
- [x] **Vollbild-Karussell im Season Pass (Rollbar + „Alle Abholen“):**
  - Streck den Season Pass auf eine breite, luftige Ansicht mit **flüssig horizontal rollbarem Stufen-Karussell** (Mausrad scrollt horizontal + Drag-to-Scroll + Links/Rechts-Pfeile + sanftes Scroll-Snapping).
  - **Null Text-Ballast:** Entferne Erklär-Absätze unter den Belohnungen komplett – jede Karte zeigt nur Stufe, Seltenheits-Balken, großes klares Icon und den Wert (z. B. `+$1.000`, `METRO GHOST`, `BAUPLAN`). Meilenstein-Stufen (`5, 10, 15, 20`) sind optisch hervorgehoben.
  - **1-Klick-Komfort:** Ergänze direkt neben der Fortschrittsleiste einen prominenten Signal-Roten **`ALLE ABHOLEN`**-Button, wenn mehrere Belohnungen offen sind.
- [x] **Aufgeräumter Cyber-Fabrikator / Loadout (`Waffen`, `Aufsätze`, `Fähigkeiten`):**
  - **Fähigkeiten `[E]` im Apex-Legenden-Look:** Streiche den gelben Erklär-Kasten oben und die Standard-Emojis. Zeige 3 hohe, scharf geschnittene Taktik-Karten mit klaren **Vektor-/SVG-Emblemen**, 1 Rollen-Tag (`RECON` / `MOBILITY` / `TRICKSTER`), maximal 2 kurzen Stat-Pills (`14s CD • 54 DMG`) und 1 knackigen Kurz-Satz.
  - **Rollbare horizontale Leisten statt Karten-Wänden:**
    * Waffen-Auswahl, Waffen-Finishes/Camos und Aufsatz-Kategorien nutzen saubere **horizontal rollbare Streifen** (mit echten Muster-/Farb-Vorschauen bei Camos) statt 15 zusammengequetschter Mini-Boxen.
    * Ersetze grelle gelbe `✓ GEDRUCKT`-Blöcke durch dezente, edle Status-Haken/Dots in der Kartenecke.
- [x] **Funktions- & Kompatibilitäts-Schutz:**
  - Behalte alle bestehenden DOM-IDs, Button-Handler, Save-Daten und Mobile-/Controller-Bedienung zu 100 % funktionstüchtig bei – keine abgebrochenen Shop-Käufe oder kaputten Tab-Wechsel.
  ## Phase 45: Apex-Tactical UI mit Street-Attitude (Vollbild-Layouts, Rollbare Menüs & Radikale Text-Diät)
- [x] **Design-System – Ruhige Apex-Bühne mit Street-Typo (Perfekter Kontrast für 3D-Charaktere):**
  - Ersetze die engen, zentrierten Cyan-Boxen in Shop, Season Pass, Cyber-Fabrikator und Paketdienst durch ein **scharfkantiges Vollbild-UI**:
    * **Farbpalette:** Tiefes Matt-Graphit (`#0d1016` / halbtransparentes `rgba(13,16,22,0.86)` mit `backdrop-filter: blur`), gestochen scharfes Weiß, **Signal-Rot (`#ff2e43`)** als primärer Aktiv-/CTA-Akzent und feine `1px`-Stahlrahmen (`rgba(255,255,255,0.14)`). Seltenheitsfarben erscheinen nur noch als schlanke linke/obere Akzent-Leiste an Items.
    * **Street-Attitude statt steriler Tabelle:** Angeschrägte taktische Ecken (`clip-path`), leicht geneigte, fette Display-Headlines (`skewX(-6deg)` / starker Buchstaben-Kontrast), dezente kleine Koordinaten-/Index-Tags (z. B. `01 // OUTFITS`) und harte, schmale Akzent-Schatten bei aktiven Karten – modern und urban, aber komplett ohne überladene Sticker oder Text-Chaos.
    * **Einzeilige Top-Bar & Custom-Scrollbars:** Überall eine saubere, einzeilige Kopfzeile über volle Breite (Titel links, Tabs mittig, Währungen + `ZURÜCK`/`FERTIG` rechts – **kein Umbruch in Zeile 2**). Graue Standard-Scrollbalken durch hauchdünne dunkle Scroll-Tracks ersetzen.
- [x] **Split-Screen im Shop (Freie 3D-Bühne rechts):**
  - **Links (~42 % Breite):** Schlanke, schwebende Outfit-/Kategorie-Spalte mit horizontal rollbaren Kategorie-Tabs, kompaktem Hautton-/Frisur-Selector und großzügigeren Karten.
  - **Rechts (~58 % Breite):** Komplett freies Blickfeld auf den **3D-Charakter** (Shop-Kamera sauber nach rechts versetzen, sodass der Charakter im Vollbild steht und nichts mehr verdeckt wird).
  - **Radikale Text-Diät:** Streiche alle 3-zeiligen Bonus-Texte von den Outfit-Kacheln – jede Kachel zeigt nur noch eine markante Farb-/Stil-Vorschau, den **Namen** und **Preis / Aktiv-Badge**. Zusatzinfos erscheinen maximal in einer kompakten 1-Zeilen-Statusleiste am unteren Rand.
- [x] **Vollbild-Karussell im Season Pass (Flüssig rollbar + „Alle Abholen“):**
  - Breite, luftige Vollbild-Ansicht mit **horizontal rollbarem Stufen-Karussell** (Mausrad scrollt horizontal + Drag-to-Scroll + Links/Rechts-Pfeile + sanftes Scroll-Snapping).
  - **Null Fülltext:** Entferne Erklär-Absätze unter den Belohnungen komplett – jede Karte zeigt nur Stufe, Seltenheits-Streifen, großes klares Icon und den Wert (`+$1.000`, `METRO GHOST`, `BAUPLAN`). Meilenstein-Stufen (`5, 10, 15, 20`) sind optisch hervorgehoben.
  - **1-Klick-Komfort:** Prominenter Signal-Roter **`ALLE ABHOLEN`**-Button neben der Fortschrittsleiste, sobald mehrere Belohnungen offen sind.
- [x] **Aufgeräumter Cyber-Fabrikator / Loadout (`Waffen`, `Aufsätze`, `Fähigkeiten`):**
  - **Fähigkeiten `[E]` als Apex-Legenden-Karten:** Gelben Erklär-Kasten oben und Emojis entfernen. Zeige 3 hohe, scharf geschnittene Taktik-Karten mit klaren **SVG-Emblemen**, 1 Rollen-Tag (`RECON` / `MOBILITY` / `TRICKSTER`), maximal 2 kurzen Stat-Pills (`14s CD • 54 DMG`) und 1 knackigen Kurz-Satz.
  - **Horizontal rollbare Leisten statt Karten-Wänden:** Waffen-Auswahl, Waffen-Finishes/Camos (mit echten Muster-/Farb-Kacheln) und Aufsatz-Kategorien nutzen saubere, horizontal rollbare Streifen. Grelle gelbe `✓ GEDRUCKT`-Blöcke durch dezente, edle Status-Haken in der Kartenecke ersetzen.
- [x] **Funktions- & Kompatibilitäts-Schutz:**
  - Alle bestehenden DOM-IDs, Button-Handler, Save-Daten und Mobile-/Controller-Eingaben bleiben zu 100 % funktionstüchtig.

## Phase 46: Rebrand FLEXSTAX//07, Visual Identity, Start-Menü & i18n / Chat-Fundament
  > *Prüfstand: Per Code-Durchsicht + Editor-Diagnose geprüft, der Spieltest im Browser steht noch aus. Bewusst unverändert: localStorage-Schlüssel `neon2077_*`, Firebase-URL/Salt und interne IDs wie `btn-offline` / `data-playmode="offline"` (sonst gehen Saves, Cloud-Accounts und Online-Räume verloren).*
- [x] **Rebrand & Visual Identity:** Titel/Meta/Favicon (gestapeltes `FLEX`/`STAX`-Badge mit rotem X), Wortmarke `FLEXSTAX//07` mit rotem `//` und `ELUSIVE. LETHAL.` auf Start-Screen, Hauptmenü und Lobby; Teilen-Texte, Kommentator-Zeilen und Code-Header umbenannt. Farb-Disziplin: Graphit `#111317`/`#1A1D24`, Rahmen `#2A2F3A`, Weiß `#F5F7FA`, Stahlgrau `#9AA3B2`, Signal-Rot `#FF2424` nur für `//`, Play-CTA, Warnungen & Fokus.
- [x] **Start-Screen & Wording:** Keine „Offline“-Texte mehr in der UI (jetzt „SOLO VS BOTS“ / „LOKAL“). Start-Screen über der Live-Arena mit `QUICK START` (rot, startet sofort ein Solo-Bot-Match), `ONLINE MATCH`, `SPONSORS & GEAR` (Vorschau Rookie / Contender / Headline / Icon // 07) und `SETTINGS`. 1-Zeilen-Onboarding beim ersten Spawn.
- [x] **Mehrsprachigkeit (EN Standard, DE voll):** `I18N`-Objekt + `t(key)`-Helfer, `data-i18n`-Attribute, EN/DE-Umschalter auf Start-Screen und in den Einstellungen (in `localStorage` gespeichert). Abgedeckt: Start-Screen, Hauptmenü-Navigation, Profil-Hub, Play-Dock, Einstellungen, Lobby-Kopf, HUD-Hinweise, Quick-Chat und die früheren „Offline“-Systemmeldungen.
  - [ ] *Offen:* Restliche tiefe Spieltexte (Killfeed-Meldungen, Shop-/Item-Beschreibungen, Handy-Apps, Season-/Fabrikator-Texte usw.) sind noch deutsch hartkodiert und müssen schrittweise in `I18N` überführt werden.
- [x] **Quick-Chat & Live-Chat:** `[N]` öffnet das Quick-Chat-Overlay (1–6 senden, Bewegen & Zielen laufen weiter; Touch: 💬-Button), jede Callout bekommt den Ebenen-Tag (`[F05]`). Allianz-Feed links mit Callouts, System- und Textnachrichten (`Enter` tippen, `Esc` abbrechen), online über `NeonNet.sendEvent` nur ans eigene Team; Chat-Filter `ALLE / NUR QUICK / AUS` in den Einstellungen.

## Phase 47: Vertikale 12er-Allianzen, Awareness-Fallen & Team-Hype
  > *Prüfstand: Nur per Code-Durchsicht und Editor-Diagnose geprüft. Im Browser wurde noch nichts getestet. Wie viele Ebenen (F01–F07) belegt werden, hängt von der Geometrie der jeweiligen Map ab: Maps ohne hohe begehbare Flächen erreichen F07 nicht. Bot-Auffüllung in Online-Lobbys auf 12 (`spawnOnlineHostBots`) ist unverändert.*
- [x] **6v6 vertikal (12 Spieler):** Team-Größe `6v6 VERTIKAL (12)`, QUICK START nutzt sie automatisch, Bots füllen auf. Jede Allianz wird in 2–3 Zellen (2/2/2 oder 3/3) aufgeteilt, die auf verschiedenen Ebenen spawnen und respawnen. Die Spawnpunkte werden einmal pro Match aus den Kollisionsflächen berechnet. Das HUD zeigt die Ebene F01–F07, Allianz-Marker zeigen Name + `▲F04`/`▼F02`.
- [x] **Geteilter Allianz-Pool:** Fallen-Teile (◆), Schild-Zellen (⛨) und Medkits (✚). Zufluss über Schild-Drops, Allianz-Kills und Style-Kills. Schild-Zellen und Medkits werden automatisch eingesetzt; online wird der Pool per Event synchronisiert. Munitions-Drops gibt es im Spiel nicht, daher keine im Pool.
- [x] **Awareness-Fallen:**
  - **LASER-WIRE:** 20 Schaden + kurze Verlangsamung. Lässt sich überspringen, unterrutschen oder über den Wand-Anker zerstören.
  - **PULSE-MINE:** Rotes Blinken + leises Summen als Warnung. Löst Knockback und EMP aus (Hook 3s offline).
  - **PING-EYE:** Meldet Gegner auf der Ebene der ganzen Allianz, außer man schießt es vorher ab.
  - Legen mit `[J]`/Touch ◆, Typ wechseln mit `[K]`. Bots legen ebenfalls Fallen.
  - Kontern zeigt `TRAP COUNTERED / FALLE GEKONTERT`, bringt +40 Fans und einen TRAP-PLAY-Killfeed-Eintrag.
- [x] **Hype & Momentum:**
  - `[Y] HYPE` (H ist schon der Medkit; alternativ Quick-Chat 6 oder Tippen auf den Prompt) erscheint bei Ally-Style-Kills und Floor-Clears. Hype schickt Comic-Callout, Sound und Chat-Zeile (online an den Ally).
  - Die Momentum-Leiste füllt sich durch Hype, Style-Kills und Multi-Ebenen-Pushes. Ist sie voll, gibt es 8s Flow-Boost (+8 % Tempo, −15 % Nachladezeit).
  - Killfeed in Graphit/Weiß; Signalrot nur für Eliminierungen und die Tags WALLRUN / BACK-DIVE / FLOOR-DROP / TRAP-PLAY / MID-AIR.
- [x] **i18n:** Alle neuen Texte sind auf EN und DE vorhanden. Hype-Zeilen gelten als Quick-Chat und bleiben im Filter `NUR QUICK` sichtbar; `AUS` blendet sie aus.

## Phase 48: Fans, dynamische Sponsorverträge, Character-Flex & Co-Streaming
  > *Prüfstand: Nur per Code-Durchsicht und Editor-Diagnose geprüft. Im Browser wurde noch nichts getestet. Fans sind weiterhin `save.fame`. `awardFans()` gab es vor dieser Phase noch nicht; der Hook wurde jetzt angelegt, Phase-47-Fallen-Konter laufen darüber.*
- [x] **Fans & Sponsor-Stufen:**
  - Stufen: Ohne Sponsor 0–999, Rookie ab 1.000, Contender ab 5.000, Headline ab 20.000, Icon // 07 ab 50.000.
  - Gespeichert in `localStorage`: `save.sponsorTier` (Standard `-1` = beim ersten Laden still aus den Fans berechnet, keine Meldung für Bestandsspieler), `save.archetype` und `save.coCastBanked`.
  - Fans gibt es für Kills (+10), Style-Plays (+20), Fallen-Konter (+40) und gesicherte Co-Casts.
  - Ein Abgleich alle 0,7s erfasst auch ältere direkte `save.fame`-Änderungen (Shop, Wager, Belohnungen).
- [x] **Leihgabe / Entzug:**
  - Überschreiten einer Schwelle zeigt `CONTRACT SIGNED / VERTRAG UNTERZEICHNET` und legt die Gear sofort an.
  - Fällt man unter das Minimum der aktuellen Stufe, folgt `SPONSOR PULLED GEAR / SPONSOR ZIEHT GEAR EIN` mit Rückstufung.
  - Gekaufte Uhren und Armbänder bleiben im Besitz; die Leihgabe überdeckt sie nur, solange STREET // DRIP aktiv ist.
- [x] **3 Runner-Archetypen** (Auswahl im Menü `SPONSORS & GEAR`, mit Fortschrittsleiste über alle 4 Stufen und Flex-Vorschau je Stufe):
  - **STREET // DRIP:** Sportband → Stahl-Chrono → Bicolor-Uhr + Armband → Iced-Out-Uhr, schweres Armband und Luxus-Handschuhe.
  - **HEAVY // ATHLETIC:** breiterer Körperbau, Tape an Handgelenken und Händen, Performance-Sleeves.
  - **BIO // TECH:** leuchtende Vitalitätslinien, matte Panzerung an Unterarm, Schulter und Torso.
  - Sichtbar an der eigenen Figur, im First-Person-Viewmodel, in der Menü-Vorschau, bei anderen Online-Spielern (`arch`/`spt` im Profil), auf den Lobby-Chips und auf der Death-Card.
- [x] **LIVE CO-CAST:**
  - Team-Modi: nach dem Tod `[C] GO LIVE — CO-CAST` statt Respawn. Die Schulterkamera folgt einem Ally, nach dem Beenden folgt der Respawn.
  - Backrooms Royale: im Zuschauer-Modus auf die beobachtete Person.
  - HUD mit rotem LIVE-Punkt, Zuschauern, Session-Bonus und Fan-Einsatz. Online sieht der Ally `CO-CASTED BY …`.
  - Kills, Style-Plays und je 15s Überleben füllen den Pot; der Ally bekommt einen Fan-Anteil (nur Menschen, Bots haben kein Fan-Konto).
  - Sichern geht nur außerhalb von Kampf, frühestens nach 6s live und mit 8s Cooldown. Am Rundenende wird automatisch gesichert.
  - Stirbt der Ally: Bonus weg plus 18 % des stufenabhängigen Match-Einsatzes (54 / 270 / 720 / 1.440 / 2.160 Fans) und `CO-CAST CRASHED — FANS LOST`. Verlassen mitten im Gefecht zählt wie ein Crash.
- [x] **Co-Cast-Ticker & One-Tap-Reaktionen:** `[1–4]` ICE! / CLEAN! / DON'T DIE! / RISK IT! (DE: NICHT STERBEN! / ALL IN!), auch als Buttons. Sie gehen in den Ticker und als Hype-Cue an die gestreamte Person. `Enter` öffnet den Text-Chat. Chat-Filter: `ALLE` = alles, `NUR QUICK` = nur Reaktionen, `AUS` = Ticker und Reaktionen aus.
- [x] **Phase-49-Hooks:**
  - `fpWatchSparkle.userData.p49Glint`.
  - `playerRig.userData.p48Flex` (Archetyp, Stufe, Materialien).
  - `window.flexstaxP49()` liefert alles für Nähe-Glint (< 12m) und Wrist-Inspect.
  - [ ] *Offen:* Gamepad hat noch keine Taste für Co-Cast und Reaktionen (Buttons per Touch/Maus gehen).

## Phase 49: Signature-Flex, Proximity-Glint, 70/30-Juice, Kill-Card & MVP // F07
  > *Prüfstand: Nur per Code-Durchsicht und Editor-Diagnose (keine Fehler) geprüft. Im Browser wurde noch nichts getestet. Keine neuen `localStorage`-Felder, Save-Kompatibilität unverändert.*
- [x] **[F] = Hook / Flex** (Tastatur, Gamepad-Taste 4, Touch-Hook-Button):
  - Priorität: laufender Flex → abbrechen (und hooken, falls man nach oben auf einen gültigen Punkt zielt) · Boomerang-Finisher · BR-Tür · Flex (nur am Boden, stillstehend, ohne ADS/Feuer; nicht wenn man nach oben auf einen Hook-Punkt zielt, außer im Taunt-Fenster) · sonst Grapple.
  - Abbruch sofort durch Feuer, ADS, Sprint (Shift), Sprung/Luft, Wallrun, Back-Dive, Bewegung – ohne Input-Sperre.
  - **HEAVY // ATHLETIC** (3rd-Person-Orbit, weicher Blend, exakt zurück in First Person): Rookie Most Muscular + Fist-Snap · Contender Front Double Biceps · Headline Planche / Handstand-Freeze mit Kick-up · Icon Human Flag an Wand/Säule (sonst One-Arm-Handstand) + Strict-Muscle-Up-Flourish nach Kanten-Climbs.
  - **STREET // DRIP / BIO // TECH:** First-Person-Viewmodel (Sleeve-Pull → Chrono-Tilt → Bicolor-Shine → Iced-Out-Wrist-Roll bzw. Pulse-Check → Diagnose-Sweep → Vital-Overdrive-Surge), für andere in 3rd Person sichtbar.
  - Synchronisiert über das bestehende Emote-Feld (`p49flex`, `p49flagL/R`); Pose leiten Remote-Clients aus `p48Flex` ab. Bots tragen deterministisch Archetyp/Stufe und taunten gelegentlich.
- [x] **FLEX TAUNT:** [F] innerhalb 2,0s nach einem Kill → `+FLEX TAUNT` (+25 Fans via `awardFans`), Hype-Spike, Co-Cast-Zuschauer ×1,35 und Chat-Reaktionen. Hinweis-Chip mit Ablaufleiste unter dem Fadenkreuz.
- [x] **Proximity-Glint:** Headline/Icon-Uhren und Bio-Linien glinzen bei Gegnern < 12m mit Sichtlinie (8 Hz geprüft); eigener Viewmodel-Glint. Kill < 12m mit Sponsor-Flex-Gear (Headline+) → `CLOSE FLEX` (+20 Fans).
- [x] **70/30-Juice:** dezente periphere Speedlines + Kamera-Tilt bei Wallrun und Floor-Drop · Signalrot-Treffer · ~35ms Lethal-Hitstop mit rotem Fadenkreuz-Flash · schärfere Fallen-Tells (LASER-WIRE-Glare, PULSE-MINE-Blinken + Summen, PING-EYE-Sweep-Kegel) · 3D-Callouts `CLEAN` / `COUNTERED` (DE `GEKONTERT`) über umgangenen/zerstörten Fallen.
- [x] **2s Magazin-Kill-Card** (Opfer): Name, Stufen-Badge (ROOKIE … ICON // 07), Archetyp, Porträt-Snapshot (Fallback Gear-Grafik), rotes Action-Tag (WALLRUN, BACK-DIVE, FLOOR-DROP, TRAP-PLAY, CLOSE FLEX, FLEX TAUNT). Danach weich zurück zu WASTED-Deathscreen / Zuschauer / Co-Cast.
- [x] **MVP // F07:** Top-Fan-Verdiener flext auf dem F07-Penthouse-Dach (Kamera-Orbit, editoriale Typo mit Fans/Stufe/Flex), Klick überspringt; danach die bisherige Siegerehrung und Belohnungen.
- [x] **[F9] Clean-HUD:** blendet alles außer Fadenkreuz/Trefferanzeige aus, 1s Bestätigung unten rechts.
- [x] **Bugfix:** doppelte Deklaration `hexCss` (Syntaxfehler → schwarzer Screen, tote Menü-Buttons) entfernt; `node --check` läuft durch.

## Phase 50: Visual Polish – Post-Match, Podium, Shop-3D & Terminologie
  > *Prüfstand: `node --check` und Editor-Diagnose ohne Fehler; im Browser wurde noch nichts gesichtet (Layout, Podium-Projektion, Shop-Vorschau, Lichtstimmung bitte testen). Keine neuen Save-Felder, interne IDs unverändert.*
- [x] **Post-Match / Rewards im Item-Shop-Look:** Graphit `#111317`/`#1A1D24`, Weiß, Stahl-Linien, Signalrot nur für die Primär-CTA. Keine Emojis und keine Neon-Verläufe mehr (Buttons, Chips, Zähler, Reward-Karten).
- [x] **Aktions-Hierarchie:** eine rote CTA `NEXT MATCH / NÄCHSTES MATCH` (Menü → Schnellstart; Gamepad A). Sekundär in Graphit: `SPONSORS & GEAR`, `ITEM SHOP`, `LEADERBOARD`, `SHARE STATS`, `EMOTE`, `MAIN MENU`; `LOADOUT / 3D PRINTER`, `CLAIM PASS`, `SUPPLY DROPS` nur wenn verfügbar.
- [x] **Kein Abschneiden mehr:** die Karte ist `dvh`-begrenzt, nur der Inhalt scrollt, Button-Leiste (`REVEAL REWARDS` / `SKIP` bzw. Aktionen) bleibt fix unten.
- [x] **FANS statt FAME:** Fans verdient + Sponsor-Stufe mit Fortschrittsleiste (ROOKIE 1K–5K · CONTENDER 5K–20K · HEADLINE 20K–50K · ICON 50K+) als Hero-Metrik im Tick-Up und in der Übersicht; Cash/XP/Kronen sekundär.
- [x] **Podium-Badges:** `#2` links · `#1` Mitte · `#3` rechts, pro Frame per Projektion über die jeweilige Figur gelegt (während des MVP-Flex ausgeblendet).
- [x] **Shop-3D:** Start im 3/4-Heldenwinkel zur Kamera (Drag-Orbit bleibt, gleitet nach 2,5s ohne Drag zurück nach vorn), Materialien werden bei jedem Outfit-Wechsel neu hochgeladen. Header mit Sicherheitsabstand.
- [x] **Silhouette:** V-Form (breitere Schultern, schmalere Taille/Jacke, Arme weiter außen) und Tactical-Visor statt Punkt-Augen (entfällt bei getragener Shades-Brille).
- [x] **Studio-Licht:** Graphit-Raum mit Lamellenwand, kühles Key-Light, Signalrot- und Weiß-Rimlights von hinten (Shop & Podium); Podium-Stufen Weiß/Stahl/Rot.
- [x] **Begriffe (EN/DE):** FAME → FANS, PAKETDIENST → SUPPLY DROPS / DROPS, `Macau High-Roller` → `Noir Executive`, `Velvet Strip-Boss` → `Crimson Director` (nur Anzeige, IDs `macau_roller` / `velvet_boss` bleiben), `ICE FLEX: AN!` → Pill `FLEX FX: ON / OFF`.
  - [ ] *Offen:* Wager-Modus heißt weiter `HIGH-ROLLER WAGER`; ältere Texte in Daily-/Season-Belohnungen nennen teils noch „Fame“. Der Reload-Bug „Outfit bleibt weiß“ konnte ohne Browser nicht reproduziert werden (Material-Refresh ist eine Vorsichtsmaßnahme).
## Phase 51: Lobby-Overhaul, Flex/Zipline-Trennung & Burst-Sprint
- [x] **Lobby:** 4 Tabs (`PLAY`, `LOADOUT`, `SPONSORS & GEAR`, `PROFILE`); Hero-Metrik `FANS // ICON 07` oben rechts + Icons fuer Daily Drop (roter Punkt), `EN / DE`, Settings. Der 7-Tage-Popup oeffnet sich nicht mehr automatisch. LOADOUT-Hub: Waffen/3D-Drucker, Outfits & Runner, Supply Drops, Waehrungen. Season Pass liegt im PROFILE-Hub.
- [x] **Mitte frei:** 3D-Runner auf F07-Plattform (Weiss-/Rot-Ringe, Rim-Lights) vor riesigem `07 / FLEXSTAX`-Wasserzeichen (3D-Textur im Preview-Raum), Idle-Pose + periodischer Flex, `FLEX PREVIEW`-Button. Gruene Debug-Pills ersetzt durch `NET // SYNCED · INPUT // KBM|PAD|TOUCH`.
- [x] **Unten links:** eine Active-Arena-Karte (Thumbnail mit Halftone/Scanlines, `CHANGE ARENA` -> Modal mit allen Arenen). Arena-Texte EN/DE ueber i18n; `Macau Vegas` heisst im UI `NOIR STRIP` (interne ID `macau_vegas` bleibt).
- [x] **Unten rechts:** Segment `QUICK START | ONLINE MATCH`, `PRIVATE / CODE` klappt Code-Eingabe auf, `MORE MODES` Drawer, ein grosser abgeschraegter roter `DEPLOY`-Button.
- [x] **Input:** `[F]` loest nie mehr einen Hook/Zipline aus (nur Flex/Finisher/Tuer). Hook/Zipline = `[E]` (Pad: R3), HUD-Hinweise EN/DE. Auf `[E]` gilt: Interaktion > Zipline loslassen > Hook (nach oben zielen) > Taktik-Faehigkeit.
- [x] **Burst-Sprint (Shift):** ~1.42x Tempo fuer ~2.5s, bricht Flex ab, FOV-Kick + Speedlines, Regen nach 0.5s, 0->100% in ~2s, duenne Stamina-Mikroleiste (rot nur bei leer, blendet bei 100% aus).
  - [ ] *Pruefstand:* `node --check` ok, im Browser NICHT getestet (Menue-Layout bei kleinen Viewports, Hero-Kamera, Hub-Positionen, Plattform-Hoehe unter den Fuessen). Nebenwirkung: Wer nach oben auf eine hakbare Flaeche zielt, bekommt auf `[E]` den Hook statt der Taktik-Faehigkeit.
## Phase 52: Diamanten ◆, Win-Streak, Schmuck-Verkauf, BLACK CARD // 07 & Season-1-Rang-Items
- [x] **◆ + Win-Streak:** Jeder PvP-Sieg (ARENA, 1V1 DUEL, BR; Casual & Ranked) zahlt `min(Serie, 10)` ◆. Niederlage, Self-KO, `LEAVE` oder Tab schließen im Match setzt die Serie auf 0. FLOW LAB, Boss und Rocket zählen nie. Post-Match: ◆-Zähler, `WIN STREAK x3 // +3 ◆`, Kristall-Chime. CASH / ◆ / WIN STREAK im Runner-Dossier.
- [x] **Schmuck verkaufen (SPONSORS & GEAR):** Wert nach Sponsor-Stufe des Items (ROOKIE 5 · CONTENDER 10 · HEADLINE 18 · ICON // 07 25 ◆), Inline-Bestätigung, legt ab und baut den Lobby-Runner neu. Starter- und Elite-Items sind nie verkaufbar.
- [x] **SEASON PASS als Top-Tab:** 20 Stufen in zwei Reihen (STANDARD + `BLACK CARD // 07`). BLACK CARD kostet 100 ◆, vergibt rückwirkend alle Elite-Stufen (808-Fanfare) und gibt +25% Season-XP. Season-XP = Basis + Kills + Sieg + Style-Plays. Elite: PHANTOM // 07, BLACK-CARD-Kill-Card-Rahmen, CHROME CARBON, CRIMSON EDGE (solides PBR), BLACK ICE CUBAN, ELITE FINISHER FX (Gold/Signalrot-Splitter-Pool), ICON ZERO // S01 + V-Sit-Pose auf `[F]`.
- [x] **18 Season-1-Rang-Items (3 Modi × 6 Ränge):** Arena-Visier-Blende, 1v1-Uhr am rechten Handgelenk, BR-Schulterplatte + Rücken-Rig. Freischaltung nach Peak-Rang je Modus (bleibt bei RP-Verlust; Bronze erst nach dem ersten Ranked-Match), Anzeige in SPONSORS & GEAR, PROFILE-Vitrine, Kill-Card. Online synchronisiert (`rki`, `bcf`); ~35% der Bots tragen eins.
- [x] **Save:** neue Felder mit Defaults (`diamonds`, `winStreak`, `seasonPassXp`, `seasonPassTier`, `hasBlackCard`, `claimedFreeTiers`, `claimedEliteTiers`, `unlockedS1RankedItems`, `peakRankByMode`, `equippedKillCardFrame`, `equippedFinisherFx`, `equippedRankedItem`, `equippedFlexPose`). `season1.*` bleibt führend, die neuen Season-Felder spiegeln es. Alle neuen Materialien beim Boot vorkompiliert. Texte EN/DE.
  - [ ] *Pruefstand:* Editor-Diagnose ohne Fehler, im Browser NICHT getestet (Season-Pass-Layout bei 16:9 und kleiner, Position der Rang-Items und Elite-Panels am Rig, V-Sit-Pose, Gold-Splitter). VIP-Schmuck ist nach dem Verkauf nicht wieder erhältlich.

## Phase 53: Wave 1 – First-Person, Pfade, Wall Muscle-Up, Flex-Rad & Post-Kill Flex
- [x] **Strikt First-Person:** 3rd-Person-Toggle (V, Gamepad, Touch) entfernt; Außenkamera nur noch für Flex/Emote und Killer-Cam/MVP.
- [x] **Pfade `MONEY FLEXER` / `CALISTHENICS`:** erste Wahl gratis, Wechsel $25.000 oder 15 ◆ mit Dialog. Fähigkeiten abgeschwächt (EMP 28, Krähen 34 DMG / 1,6s Blind, Schild 35% / 3s, Dash kürzer).
- [x] **CALISTHENICS:** ärmelloser, definierter Körper (3rd-Person-Rig), Wall Muscle-Up auf `[Leertaste]` (Kanten 1,3–3,2 m), schnellere Wallrun-Erholung.
- [x] **MONEY FLEXER:** gepoolte Banknoten, Decoy Toss auf `[V]` (20s, lenkt Fallen ab, Radar-Ping beim Online-Gegner), +$50 pro Style-Kill.
- [x] **Flex-Rad:** `[F]` tippen = Favorit, halten = 6 Slots je Pfad (Auswahl beim Loslassen, Pointer Lock bleibt), 8 Emotes mit eigenem Web-Audio-Sound.
- [x] **Post-Kill Flex:** `AUTO / PROMPT / OFF` unter Settings → Advanced Settings (EN/DE, gespeichert).
  - [ ] *Prüfstand:* nur per Code-Durchsicht und Editor-Diagnose geprüft, im Browser NICHT getestet (Posen, Muscle-Up-Gefühl, Körper-Geometrie, Rad, Sounds, FPS).

## Phase 54: Audio-Audit & Apex-inspiriertes Waffen-/Treffer-Audio
- [x] **Vorgebackene 4-Layer-Sounds** (`P54_DEF` in `game.js`): jeder Sound ist 1 BufferSource, kein Stimmen-Limit verschluckt mehr Layer; ±5% Variation.
- [x] **Alle Waffen neu** inkl. Carbon Blade (Ziehen, Schwung, Kontakt-Schnitt) und SHREDDER-07 (Motor-Loop statt Oszillatoren).
- [x] **Feedback:** Body-Tick, Headshot-Doppel-Ping, Schildbruch, Kill-Thump, Low-Ammo-Klingen, 2-stufiges Nachladen, Waffenwechsel.
- [x] **Mix:** Soft-Clip auch auf dem SFX-Bus, Musik-Ducking 18% / 90ms; neue Standardpegel (gelten nur für neue Spielstände).
- [ ] **Offen:** Schüsse von Gegnern/Bots sind weiterhin stumm (Netz-Event `shot` enthält keine Waffen-ID). UI-/Medaillen-/Casino-Töne nutzen noch Oszillatoren.
- [ ] *Prüfstand:* nur per Code-Durchsicht geprüft, im Browser NICHT gehört oder getestet.

## Phase 55: Wave 2 – Splash, Lobby-Flex, Skins & Extras, Season-Pass-Karten, Neon-Trim & VERDANT // 07
- [x] **Lade-Splash** (Inline-SVG: Grillz + Cash-Fächer) und Lobby-Pose mit Cash-Fächer, Grillz-Glint, treibenden Scheinen.
- [x] **Runner-Details** (Platten, Schnallen, Visier-Schlitz) und **Schwebende Extras** (Splitter, Mikro-Drohne, Holo-Wappen, Funkeln) in Sponsors & Gear; Neon-Ringe/Orbs durch Splitter ersetzt.
- [x] **Season Pass:** Seltenheits-Kopfzeilen, Klick = 3D-Vorschau; BLACK CARD jetzt +50% XP und sofort +3 Stufen.
- [x] **Arenen:** Graphit-Kanten, Leuchtstreifen, Wallrun-Marker, Jump-Pad-Chevrons.
- [x] **VERDANT // 07** (ID `wild`): Megabäume mit 2 Decks, 8 Ziplines (`E`), Instanced-Farne; nur ARENA (nie 1v1).
- [ ] **Offen:** BR läuft weiterhin nur auf den Backrooms; der Wald ist nicht im BR-Pool.
- [ ] *Prüfstand:* nur Editor-Diagnose, im Browser NICHT getestet (Posen, Zipline-Bahnen, Geometrie, FPS).

## Phase 57: Wave 3 – Allianzen & AI Fan Manager
- [x] **PROFILE** mit 3 Reitern (Overview / Alliance / AI Agent), Dossier-Pillen als Schnellzugriff; Top-Bar unverändert.
- [x] **Allianzen:** Gründen ($15.000), offen oder per Code, Kader (befördern/kicken/auflösen), Wochenrang, `[TAG]` in Dossier, Lobby, Namensschild, Kill-Card und MVP; Fan-Synergie (rein kosmetisch/Fans).
- [x] **AI Agent** ($50.000): 50 Fans/h bei vollem Fokus (sinkt bis 50 %), Speicher 1.200; Meta-Trend wechselt alle 16h, danach 0 bis zur neuen Priorität.
- [ ] **Offen:** Firebase-Regeln müssen Lesen/Schreiben unter `alliances/` erlauben, sonst bleibt alles lokal. Online-Daten sind nicht fälschungssicher (Einladungscode nur Komfort, kein Schutz); Geräteuhr bestimmt die AI-Zeit.
- [ ] *Prüfstand:* nur Editor-Diagnose, im Browser NICHT getestet.

## Phase 56: Nur Boden-Spawns & 3-Sekunden-Countdown
- [x] **Boden-Spawns** (`p56Ground` in `game.js`): Spieler- und Bot-Spawns/Respawns nur auf F01, frei von Collidern und Jump-Pads, Blick zur Mitte, 1s Fallschaden-Schutz. Die vertikalen Allianz-Spawns aus Phase 47 sind entfernt (Fallen bleiben auf den Ebenen).
- [x] **BR:** Start und Redeploy nur auf der untersten Ebene (Redeploy: unterste Ebene innerhalb der Zone).
- [x] **Countdown** `3·2·1·GO!/LOS!` mit eigenen Sounds; Bewegung, Schüsse, Fähigkeiten, Fallen und KI gesperrt, Kamera und Waffenwechsel frei.
- [ ] **Offen:** Kein Countdown im FLOW LAB und beim Beitritt zu laufenden Online-Servern; im Online-BR läuft er pro Client (nicht synchronisiert).
- [ ] *Prüfstand:* nur Editor-Diagnose, im Browser NICHT getestet.

## Phase 58: Wave 4 – FLEXPHONE // 07 (In-Match-Kamera) & STAXFEED // 07 (Community-Feed)
- [x] **Taste `[O]`:** `[V]` (Decoy Toss / Barrikade) und `[B]` (Emote-Rad) sind belegt. `[O]` zieht das Querformat-Handy (Graphit, rote Sucher-Ecken, `LIVE CAM`, `MAP // FLOOR // MODE`), die Waffe senkt sich. Mit Handy kein Feuern/Zielen; Laufen, Sprint, Wallrun und Sprung gehen. `[O]`, `[1]`–`[6]`, `[Q]` oder `[V]` stecken es weg. Bei Tod, Match-Ende, Wolf/Spinne, Fernrakete, Flex-Rad oder `[P]`-Handy wird es automatisch weggesteckt. In Settings unter „CONTROLS // FLEXPHONE 07“ gelistet.
- [x] **Aufnahme:** LMB = Foto (Verschluss-Sound per Web Audio, weißer Blitz), RMB = Rück-Cam ⇄ Selfie-Flex (Kamera vor dem Runner, wand-sicher). Das Bild wird direkt nach `renderer.render` im selben Frame aus dem Sucher-Ausschnitt auf eine wiederverwendete 512×288-Leinwand kopiert (kein `preserveDrawingBuffer`) und dann asynchron als WebP 0,65 gespeichert (JPEG als Fallback, Qualität sinkt bei Bedarf, bis die Datei ≤ 60 KB ist). Max. 6 Fotos pro Match, Fotorolle max. 12, gespeichert in IndexedDB (nie im Spielstand).
- [x] **Zugang:** 4. Reiter `PROFILE → STAXFEED`, Dossier-Pille `STAXFEED // NEW SHOTS` (rote Zahl bei ungeposteten Fotos), Post-Match-Button `REVIEW & POST SHOTS (X)`. Top-Bar unverändert.
- [x] **Feed:** Vollbild-Modal `TRENDING | NEW | MY POSTS | CAMERA ROLL`, Raster (auto-fill), Lightbox, ▲/▼ mit Netto-Wert, 1 Stimme pro Spieler und Post (gleiche Taste = entfernen, andere = umdrehen), keine Stimmen auf eigene Posts. Hide / Report (3 Meldungen blenden einen Post für alle aus). Eigene Posts löschbar. Bildunterschrift max. 80 Zeichen (bereinigt) oder Vorlagen. Max. 3 Posts pro Match, 20s Abklingzeit. Automatische Tags: Callsign, `[TAG]`, Map/Etage, Modus, Zeit, Pfad.
- [x] **Fans:** +5 je Netto-Upvote anderer Spieler, max. +150 pro Post. Wird beim Laden und bei jeder Feed-Aktualisierung abgeholt, nach Höchststand (Abwählen nimmt nichts zurück, Umschalten bringt nichts doppelt).
- [x] **Sync:** Firebase RTDB über `NeonNet.stax*` (`multiplayer.js`): `staxfeed/posts`, `staxfeed/img` (≤ 65 KB, geprüft), `staxfeed/votes/<post>/<uid>`, `staxfeed/reports`. Live-Listener nur, solange der Feed offen ist. Ohne Netz oder Rechte: lokaler Feed (IndexedDB) mit 8 prozeduralen Starter-Posts (Label `STARTER`); die Starter werden auch online eingeblendet, solange es weniger als 6 Posts gibt.
- [ ] **Offen – Firebase-Regeln:** `staxfeed/` muss lesbar/schreibbar sein, sonst bleibt alles lokal. Vorschlag:
  `"staxfeed": { ".read": true, "posts": { "$id": { ".write": true, ".validate": "newData.hasChildren(['uid','ts']) || !newData.exists()" } }, "img": { "$id": { ".write": true, ".validate": "!newData.exists() || (newData.isString() && newData.val().length < 90000)" } }, "votes": { "$p": { "$u": { ".write": true, ".validate": "newData.val() === 1 || newData.val() === -1" } } }, "reports": { "$p": { "$u": { ".write": true, ".validate": "newData.val() === true" } } } }`
- [ ] **Offen – Fälschungssicherheit:** Ohne Firebase Auth ist die Spieler-ID (`allianceUid`) nur clientseitig. Wer mehrere Browser/Profile nutzt, kann mehrfach abstimmen, und das Rate-Limit greift nur im Client. Für echten Schutz: Firebase Auth (anonym) + Regeln auf `auth.uid`. Kein Wortfilter für Bildunterschriften (nur Markup/Steuerzeichen werden entfernt).
- [ ] **Offen:** Handy nur per Tastatur/Maus (kein Gamepad-/Touch-Button). Der Feed lädt jedes Mal alle Stimmen unter `staxfeed/votes` (wächst mit der Zeit).
- [ ] *Prüfstand:* nur `node --check` + Code-Durchsicht, im Browser NICHT getestet (Sucher-Ausschnitt, Selfie-Winkel, Bildgröße, Frame-Zeit, Firebase-Rechte).

## Phase 59: Pre-Launch Bug-Sweep & itch.io-Build
- [x] **FLEXPHONE:** Sucher war undurchsichtig (Gehäuse-Hintergrund hinter dem Bildschirm) – behoben; Handy sitzt jetzt mittig, Foto-Ausschnitt = Sucher. Selfie-Cam weicht Wänden seitlich aus und setzt das FOV zurück. Flex-Rad ist mit Handy nutzbar; Mausrad steckt es weg.
- [x] **STAXFEED:** nur die neuesten 40 Posts; Stimmen/Meldungen je Post statt ganzer Baum; beim Start nur die eigenen Posts (`save.staxMine`). Löschen entfernt Post + Bild (votes/reports bleiben verwaist). Raster max. 3 Spalten. Keine Hotkeys hinter dem offenen Feed.
- [x] **Wortfilter** (EN/DE, `p59Filter`) für Bildunterschriften, Allianz-Name/Kürzel/Motto und angezeigte Fremdnamen.
- [x] **Erster Tod:** Freeze von ca. 650 ms auf ca. 175 ms gesenkt (Kill-Card-Render-Target mit sRGB, Namensschilder & Portrait im Countdown vorgewärmt).
- [x] `map-shenzen.jpg`-Verweis korrigiert, fehlenden `map-wild.jpg`-Verweis entfernt; `requestPointerLock`-Ablehnung abgefangen.
- [ ] **Offen:** beim ersten Tod einer Sitzung bleiben ca. 175 ms (Ursache ungeklärt; nicht Lethal-FX, Overlays oder Kill-Card). UI-/Medaillen-/Casino-Töne nutzen weiter Oszillatoren. `NEXT MATCH` startet immer 6v6 ARENA (auch nach BR/1v1).
- [ ] *Prüfstand:* Headless-Edge mit blockiertem Firebase. NICHT geprüft: echtes Pointer-Lock-Gefühl, Ton, echte Firebase-Regeln, itch.io-iframe.
- [x] **Top-Bar:** bei 1280x720 war `PROFILE` abgeschnitten – kompakte Regel unter 1500px; geprüft bei 960 / 1280 / 1366 / 1920, EN und DE.

## Phase 60: Online-Avatare (PROFILE -> AVATARS)
- [x] 17 Inline-SVG-Avatare (Default, Sponsor, Season Pass, Pfad, Erfolg, Ranked x6, Diamant x2), 4-Spalten-Raster, Freischaltbedingungen, Kauf mit ◆ (15 / 30). Zusätzlich zur Vorgabe: `HEADLINER` (Sponsor-Stufe HEADLINE).
- [x] Spielstand: `equippedAvatarId`, `unlockedAvatarIds`, `parkourWins`, `enforcerKills`. Freischaltungen bleiben dauerhaft.
- [x] Anzeige: Dossier, Profil-Kopf, STAXFEED, Rangliste, Allianz-Kader, Kill-Card. Sync über `avatarId` / `av` (leaderboard, lobbies, alliances, staxfeed/posts). Bots/alte Daten bekommen einen festen Ersatz-Avatar aus dem Namen.
- [x] „Parkour-Sieg“ = gewonnenes Match mit Wallrun, Muscle-Up, Wall-Salto oder Grapple (zählt ab jetzt). Ranglisten-Namen aus der Cloud werden jetzt escaped.
- [ ] **Offen:** Freischaltungen sind nur clientseitig geprüft (online fälschbar). Sync gegen echtes Firebase NICHT getestet. Rangliste anderer Spieler zeigt den neuen Avatar erst nach deren nächstem Speichern.
