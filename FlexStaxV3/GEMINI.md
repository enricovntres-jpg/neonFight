# neonFight – Projektregeln & Architektur-Leitfaden (v2)

## 1. Spiel-Identität, Grafik-Stil & Sound
`neonFight` ist ein 3D-Multiplayer-Browser-Shooter (Three.js + Firebase Realtime Database + Netlify) im **stylischen Street-Cyberpunk- & Spider-Verse-Comic-Stil**.
- **Mehr Casual, weniger Neon-Overkill:** Arenen sollen geerdet, atmosphärisch und glaubwürdig wirken (Beton, Asphalt, Metall, Holz, Natur/Grün, klares Licht & Schatten) mit gezielten Leucht-Akzenten statt überall grellem Neon-Spam oder Halftone-Punkte-Rauschen. Scharfe Comic-Kanten (`EdgesGeometry`) und `MeshToonMaterial` bleiben für den ikonischen Look erhalten.
- **Menschliche Charaktere:** Echte menschliche Proportionen, Gesichter, Frisuren, Streetwear & High-Fashion (z. B. Sturmhauben, Baggy-Pants, Bomberjacken, Retro-4-Sneaker) – **keine** klobigen Roboter oder abgetrennten Kugelgelenke.
- **Audio & Musik (Pflicht – das Spiel darf nie „tot“ wirken):** Durchgängiger, prozeduraler WebAudio-Soundtrack im **düsteren Trap- & Street-Hip-Hop-Stil** (tiefe 808-Bässe, knackige Hi-Hats, dunkle Synth-Melodien) für Lobby, alle Arenen, Bossfight und **jedes einzelne Tanz-/Flex-Emote**. Musik- & SFX-Lautstärke müssen im Menü stumm-/regelbar sein und beim ersten User-Klick sauber starten.

## 2. Maps & Spielmodi
- **Standard-Modus:** **Zufallsmap (`random`)** ist im Menü als Standard vorausgewählt (wählt bei jedem Match eine zufällige Map); einzelne Maps bleiben manuell wählbar.
- **5 Maps mit eigener Kern-Mechanik:**
  1. **Neo-Shibuya (`cyber`):** Geerdete Großstadt-Kreuzung, Regen, Brücken, Hochbahn-Atmosphäre.
  2. **Solar (`solar`):** Industrielle Wüsten-Anlage mit riesigem Solar-Ring, der periodisch einen **tödlichen Solar-Energiestrahl** feuert (sichtbare Vorwarnung + echter Schaden in der Mitte).
  3. **Retro (`retro`):** Cleanere Synth-Arena mit **Zero-Gravity-Zonen** (leuchtende Felder, in denen Sprünge extrem hoch und schwebend werden).
  4. **Shenzhen Skyline (`shenzhen`):** Hohe Hochhäuser, Glas-Skybridges, Broadcast-Kameras, begehbare/explodierende Drohnen und Tornado-Sturm.
  5. **Wilderness / Green Zone (`wild`):** Eine **grüne Natur-/Wald-Arena** (Gras, Felsen, Bäume, Ruinen/Hütten) mit **wilden Tieren/Wölfen**, die Spieler angreifen. Springt ein Wolf den Spieler an, startet eine **Boden-Konter-Animation**: Der Spieler kippt zu Boden, bekommt automatisch eine **Notfall-Pistole** in die Hand und muss den Wolf auf sich blitzschnell erschießen, um sich zu befreien (sonst schwerer Schaden/Tod).

## 3. Steuerung, Kamera & Movement
- **Saubere Kameras & Sichten (Top-Priorität):** Keine clipping Fehler, kein Feststecken zwischen 1st-Person, 3rd-Person-Emotes, Ice-Flex-Zoom, Boden-Konter-Animation, Wall-Salto und Death-Screen. Nach jedem Sonderzustand muss die Kamera exakt auf den normalen First-Person-Winkel zurückkehren.
- **Movement:** Spürbarer **Sprint-Modus** (`Shift` / Controller L3), seitlicher Wallrun **und** vertikaler Wallclimb (kurz, kein unendliches Kleben), langsamer übersichtlicher **Wall-Salto** mit klarer Sicht und guter Airtime, Grapple Hook (`F`).
- **Controller-Support (Gamepad API):** Vollständige Unterstützung für Xbox/PlayStation-Controller (Sticks, Zielen, Schießen, Sprinten, Springen, **Grapple Hook**, Waffenwechsel, Emotes) mit **nahtlosem Wechsel** zwischen Maus/Tastatur, Controller und Handy-Touch ohne Menü-Neustart.

## 4. Waffen, Waffen-Shop & Aufsätze
- **5 PvP-Waffen (Slots 1–5):** Pulse SMG, Firework-Shotgun (Doppel-Explosion + Slow-Glut), Railgun + Grapple Hook, Smart-Bumerang (2-Klick-Kurve + Nahkampf-Finisher), Bio-Root-Pistole (5 Stufen -> Pflanzen-Statuen-Finisher).
- **Waffen-Shop mit Grafiken & Aufsätzen:** Eigener Waffen-Shop mit gerenderten **Vorschau-Grafiken** (Canvas/3D-Icons) für jede Waffe und ausrüstbare **Aufsätze** (z. B. Red-Dot-Visier, Schalldämpfer, Extended Mag, Griff, Laser, Waffen-Finishes), die sowohl die 3D-Waffe in First-Person als auch Werte (Recoil, Magazin, Präzision) sichtbar verändern.
- **Co-op Bossfight (TITAN-X):** 4 feste Rollen mit exakt 2 Waffen/Tools (Medic, Breacher, Aerial, Vanguard), KI-Squad offline, Online-Co-op, Downed/Revive & Weakpoints.

## 5. Fame-Welt, Social-Media-Handy, Sponsoren & LKW-Drops
- **Zuschauer-Eingriffe & Fame-Währung:** Zuschauer streamen über Arena-Kameras, vergeben **Fame** + Spitznamen und greifen live ein (z. B. **High-Roller-Kopfgeld** auf Spieler mit dem teuersten Schmuck oder **Live-Chat-Vote** für das nächste Arena-Event wie Tornado, Zero-G oder Wolf-Angriff).
- **Social-Media-Handy (`Taste P` / Menü-Button):** Ein stylisches In-Game-Smartphone-Overlay mit eigenem Profil, Follower-/Fame-Anzeige, gespeicherten „Trending Clip“-Statistiken, Fan-Kommentaren, aktiven Kopfgeldern und **Sponsor-Nachrichten/Freischaltungen**.
- **Luxury Drip & Sponsor-Schmuck (Eigenständige Designs/Namen):**
  - Uhren im Stil von **Rolex („Crown Sub / Day-Date“)** & **AP („Octagon Royal Skeleton“)**, massive **Armbänder (Cuban/Tennis)**, **Custom-Halsketten mit dem eigenen Spielernamen als 3D-Tag**, **futuristische Sunglasses**, **Sturmhauben (Balaclavas)** und **Sneaker im Stil von Jordan 4 („Court 4s“)** sowie Mythic-Pieces (**Liquid-Step-Sneaker**, **Hologramm-Mantel**, **Cyber-Shades**).
  - **Material-Stufen je nach Sponsor-Zuschauer:** **Silber**, **Gold** oder **Iced-Out (Diamanten)** – freigeschaltet über bestimmte High-Roller-Sponsoren.
  - **Gezieltes Flexen:** Mehrere Flex-Optionen (Uhr-Wrist-Check, Armband-Flex, Namensketten-Flex, Shades-Drop) mit ruhigem Körper, gezielter Arm-Animation, **Kamera-Close-up auf das jeweilige Schmuckstück**, Bling-Effekt und Trap-Beat.
- **Cyberpunk LKW-Paketdienst mit Raritäts-Farben:** Beim Bestellen werden **farbig codierte Pakete je nach Seltenheit** aus dem LKW gewühlt & ausgeworfen (z. B. **Grau/Weiß = Common**, **Blau = Rare**, **Lila = Epic**, **Gold/Regenbogen = Mythic** – mit Spannungs-Build-up). Normale/weniger seltene Items (Sturmhauben, Court-4-Sneaker, Sunglasses, einfache Ketten) sind je nach Rarität auch direkt im Shop kaufbar; echte Mythics bleiben extrem seltene LKW-Exclusives.

## 6. Strikte Technik- & Stabilitätsregeln
- **Keine Terminal- oder Python-Skripte ausführen.** Bearbeite `index.html`, `style.css`, `game.js` und `multiplayer.js` direkt.
- **Bestehende Systeme niemals zerstören** (Firebase-Multiplayer, alle Waffen, GTA-Deathscreen, Highlight-Cam, Save-Kompatibilität).
- **Save-Migration:** Neue Felder in `localStorage` immer rückwärtskompatibel mit Defaults ergänzen.
- **60 FPS Ziel:** Texturen über gecachte `CanvasTexture` erzeugen, `devicePixelRatio` auf max. `1.5` cappen, reine Deko-Meshes nie in `colliders` aufnehmen und Three.js-Version aus `index.html` beachten.