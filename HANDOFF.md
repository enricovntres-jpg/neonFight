# HANDOFF – FLEXSTAX//07 (ehem. neonFight)

Stand: 20.12.2026. Zeilennummern sind Richtwerte und verschieben sich mit jedem Edit: immer nach dem Funktionsnamen suchen.

## 1. Projektstand

3D-Browser-Shooter (Three.js + Firebase Realtime Database), Vanilla JS, kein Build-Schritt, Auslieferung als ZIP auf itch.io.

| Datei | Zeilen | Inhalt |
|---|---|---|
| `index.html` | 3.060 | Gesamtes Markup plus großer Inline-`<style>` (u. a. Handy, AAA-HUD, Shop) |
| `game.js` | 43.500 (3,1 MB) | Komplettes Spiel in einer Datei. **Nie am Stück lesen.** |
| `style.css` | 4.400 | Styles nach Phasen; spätere Blöcke überschreiben frühere |
| `multiplayer.js` | 630 | Firebase-Schicht, API `window.NeonNet` |
| `map-editor.js` | 1.120 | MAP STUDIO + Community-Maps, API `window.MapStudio` |
| `assets/` | – | 4 Map-JPGs, `vendor/three.min.js` (lokal, kein CDN) |

Ladereihenfolge: three → multiplayer → map-editor → game.

**Achtung Git:** Nur `index.html` ist versioniert (geändert, letzter Commit 11.12.). `game.js`, `style.css`, `multiplayer.js`, `map-editor.js`, `assets/`, `ROADMAP.md` und `GEMINI.md` sind **untracked**. Es gibt also weder Historie noch Rollback. Nichts mit `git clean`, `checkout` oder `reset` anfassen.

**Builds:** `flexstax07_v2.zip` (19.12., 23:47) ist der neueste und enthält `game.js`, `style.css`, `index.html` und `multiplayer.js` in der aktuellen Größe. `flexstax07-itch.zip` (18:58) und `neonfight-web*.zip` sind älter.

**Doku-Lage:** `ROADMAP.md` endet bei Phase 60 (16.12.). Alles danach (v0.2–v0.34b) steht nur als Kommentar-Header im Code. `GEMINI.md` ist teils veraltet (nennt 5 Maps und Netlify), die Technikregeln in §6 gelten weiter.

## 2. Bereits erledigt – nicht neu bauen, nicht zurückdrehen

- **Modi:** Arena 6v6, Neon Gulag 1v1 (Best of 5, Overtime-Flagge, Trickshot-Runden), Wager 1v1–3v3, TITAN-X-Boss, Flow Lab, Tutorial, Ranked mit getrennten RP für Arena/Duell/BR.
- **Battle Royale „Backrooms“:** 32 Spieler, 6 Ebenen, 3D-Schrumpfzone, Monster, Türen/Barrikaden, Bodenloot + STAX-Cubes, Bio-Cell, Second Chance, Zuschauer-Modus, Aufzüge, VOX-Takeover, Boss ENFORCER // 00 + SHREDDER-07. Zone macht absichtlich **keinen** Schaden, draußen jagen Monster.
- **Maps:** `cyber`, `solar`, `retro`, `shenzhen`, `wild` (Anzeige VERDANT // 07), `metro`, `macau_vegas`, `backrooms_complex`, `custom` (Editor).
- **Sprachsystem EN/DE:** EN ist Standard, Umschalten live ohne Reload. Announcer-Sprache ist separat einstellbar.
- **`?trailer=1`:** erzwingt Englisch (UI + Announcer), ohne die gespeicherte Sprachwahl zu ändern. Dazu 2,2x Schaden, 0,25x Bot-Schaden, Aim-Assist, schnellere Bot-Respawns, `F10` füllt HP/Munition/Cooldowns.
- **Spider-Verse-Banner:** Gulag-HUD und Gulag-Rundenbanner als Comic-Panel, Text ohne Emojis.
- **Movement:** Sprint/Ausdauer, Slide, Wallrun, Wall-Salto, Muscle-Up, Back-Dive, Grapple, Ziplines.
- **Kampf-Feedback:** Lethal-FX, Killer-Cam, Final Killcam, Kill-Card, vorgebackene 4-Layer-Waffensounds.
- **Meta:** Season Pass, BLACK CARD, Diamanten, Shop-Hub, Gunsmith, Waffen-XP/Finishes, Sponsoren/Fans, Allianzen, STAX-PHONE, STAXFEED, STAX-NEWS, STAX-LIVE, Luxury/Showroom, begehbare Villa, Winter-Event, Avatare, Cloud-Accounts.
- **Eingabe:** Tastatur/Maus, Gamepad und Twin-Stick-Touch mit nahtlosem Wechsel.

## 3. Code-Map `game.js`

**Grundlagen**
- 462–955 Speicherstand-Defaults, `makeDefaultSettings` 500, `TRAILER_MODE` 505, Laden der Saves 898/953
- 1776 Cloud-Sync, `persistNow` 1856
- 12804 Three.js-/Firebase-Loader
- 35650 `launchMatchNow` (zentraler Match-Start), 37238 `checkWin`, 36910 `endMatchUI`
- 36922 zentrale State-/Overlay-Resets: neue Match-Zustände hier mit zurücksetzen
- 41197 Inputs, 41424 Touch, 10287 `pollGamepad`, 41601 `loop` (Hauptschleife)

**i18n**
- 958 `I18N` (`en` ab 959, `de` ab 1092), weitere Keys per `Object.assign(I18N.en/de, …)` ab 40006
- 1226 `normalizeI18nSettings`, 1237 `i18nT` (auch `window.t`), 1243 `applyI18n`, 1259 `setLang`
- 1236 `i18nHooks`: Re-Render-Callbacks beim Sprachwechsel
- 7872 `p55L(en, de)` ist der Inline-Helfer (über 700 Aufrufe); `p61L` (40018) ist identisch

**Modi**
- 11353 `selectedPlayMode`; Flags `wagerMode` 1563, `battleRoyaleMode` 1565, übrige 14073
- 31580 `startWagerMatch`, 35217 `startBattleRoyaleMatch`, 12100 Ranked
- Gulag: 32069 `startGulagMatch`, 32103 `startGulagRound`, Trickshot 31641, Taktik-Bot 31770
- BR: Config 1564, Zone 33190/33438, Monster 33547, Loot 33868, Cubes 34287, Boss 35239, `updateBrMatch` 35596

**Maps**
- 11352 Map-Karten, `MAP_LABELS` 11358, `selectMap` 11716, `resolveMapForLaunch` 11406
- 19265 `buildMap` (alle Arenen), Backrooms-Ebenen 21243–21392
- 8109 VERDANT, 8640 Shenzhen-Ziplines, 8665 Custom-Maps, 26392 Metro-Zug, 26828 Vegas

**Waffen und Movement**
- 13980 `WEAPONS` (Index = stabile ID; 5–7 sind Tools/Schild, neue Waffen ab 8), 266 `ATTACHMENTS`
- 37374 `shoot`, 28542 `startReload`, 18845 `buildViewmodelMesh`, 37140 `takeDamage`, 24020 `applyDamageToBot`, 14334 `onMyKill`
- 23950 `fireGrapple`, 37793 `doSlide`, 37797 Back-Dive, 38856 Ausdauer, 39387 Muscle-Up, 8067 Ziplines
- Wallrun-Zustand in `me.wallRun`: Physik 42020, Wallrun-Zweig 37686

**HUD, Banner, Killfeed**
- 32091 `slamGulagBanner(cls, title, sub)`, `cls` = `start | win | lose | trick`; 32098 `gulagReasonText`
- 23985 `addKillFeed`, 14330 `formatKillFeedText`, 23997 `showWarn`
- 4834 `hrBanner`, 35319 `enfBanner`, 17584 `plBanner`, 35037 `updateBrHUD`, 24761 `updateMinimap`

**Announcer und Audio**
- 6832 `ANNOUNCER` (`lines_en` 6839, `lines_de` 6905), `pickVoice` 7011, `trigger(key)` 7063; mindestens 22 s Pause
- 4981 Audio-Engine, 5261 Soundtrack, 6496 Waffensounds

**Multiplayer**
- `game.js`: 17072 Lobby/Sync, 17216 `handleFirebaseEvent` (alle Netz-Events), 17501 Host-Logik für Bots, 17622 `joinOnlineRoom`
- `multiplayer.js`: 6 DB-URL, 8 feste Lobbys, 157 `joinRoom`, 342 `sendEvent`, 373 Accounts, 589 `window.NeonNet`. Sprachhelfer dort: `mpL(en, de)`

### `style.css`
- 456 HUD-Basis, 511 `.ko-banner`, 1497–1549 **Gulag-Comic-Panel (Stilreferenz)**: `.cp`, `.cp-c/m/k`, `.cp-f`, `gbSlam`, `gbFlash`
- 2077 BR-HUD, 2228 Post-Match, 3361 Lobby, 3502 Klick-Durchlässigkeit, 3608 Ranked, 3646 `#enf-banner`
- 4052 Launch Polish, 4161 Map Studio, 4284 `#pl-banner`, 4352 `#hr-banner`, 4367 Shop-Hub

## 4. Strikte Regeln

1. **Keine hartkodierten deutschen Texte.** Jeder sichtbare String braucht EN + DE:
   - wiederverwendet oder im HUD: Key in `I18N.en` **und** `I18N.de`, Ausgabe über `i18nT('key', { n })`
   - einmalig in JS: `p55L('EN', 'DE')`
   - statisches HTML: `data-i18n="key"` oder englischer Text mit `data-de="…"`
   - Texte erst zur Laufzeit auflösen (Getter wie in `WEAPONS`), sonst frieren sie in der Startsprache ein. Dauerhaft sichtbare UI in `i18nHooks` eintragen.
   - Announcer-Zeilen immer in `lines_en` und `lines_de`. Englische Copy im STAX-PHONE und Winter-Vault ist Absicht.
2. **`?trailer=1` bleibt vollständig Englisch**, inklusive Announcer. Nach Textänderungen dort gegenprüfen.
3. **Comic-Stil der Gulag-Banner bewahren:** 4px Ink-Border, Halftone-Punkte, harte Cyan-/Magenta-Offsets (`#00F0FF` / `#FF1E4D`), **kein Blur**, Stepped-Slam (`step-end`), Text-Tags statt Emojis. Neue Comic-Banner nutzen das `.cp`-Markup aus `index.html` (ca. 2659).
4. **Nur chirurgische Edits.** Keine Rewrites, kein Aufteilen von `game.js`, keine Formatter über ganze Dateien.
5. **Kompatibilität:** `localStorage`-Keys (`neon2077_*`), DB-URL, Passwort-Salt und Map-/Waffen-IDs nie umbenennen. Neue Save-Felder nur mit Default.
6. **Performance:** Ziel 60 FPS. Texturen und Geometrien cachen, im Kampf nichts neu erzeugen, Deko nicht in `colliders`.
7. **Nach jedem Edit** `node --check game.js` (Stand 20.12.: alle drei JS-Dateien ohne Syntaxfehler), danach im Browser prüfen.

## 5. Bekannte Baustellen

**Sprache (klein, zuerst erledigen)**
- **Killfeed deutscher Online-Gegner:** Event `kf` schickt fertigen Text in der Sprache des Absenders, der Empfänger zeigt ihn roh an (17247). Fix: zusätzlich Key + Variablen senden, beim Empfang mit `i18nT` auflösen und `text` als Fallback für alte Clients behalten. Betrifft auch `?trailer=1` in Online-Matches.
- Zum Vergleich, bereits gelöst: `gulagRoundEnd` überträgt `reason` auch als Text, `endGulagRound` (32170) übersetzt ihn aber per `gulagReasonText`. Neue Gründe dort ergänzen.
- **Vergessene deutsche Strings:** `PLASMA-FASS` (26189, 26207) und `WILDER WOLF` (31314, 31388).
- `ROADMAP.md` Z. 707 („tiefe Spieltexte noch deutsch“) ist weitgehend überholt.

**Technik (laut ROADMAP offen, hier nicht nachgeprüft)**
- Schüsse von Gegnern und Bots sind stumm, weil dem Event `shot` die Waffen-ID fehlt.
- Erster Tod einer Sitzung ruckelt ca. 175 ms, Ursache ungeklärt.
- `NEXT MATCH` startet immer 6v6 Arena, auch nach BR oder 1v1.
- Countdown im Online-BR läuft pro Client statt synchron.
- FLEXPHONE ohne Gamepad-/Touch-Button, Co-Cast ohne Gamepad-Taste.
- Firebase-Regeln für `alliances/` und `staxfeed/` müssen gesetzt sein, sonst bleiben beide lokal (Vorschlag: ROADMAP Z. 848). Ohne Firebase Auth sind Online-Daten fälschbar.
- Nicht getestet: echtes Firebase, Ton, Pointer-Lock und Verhalten im itch.io-iframe.

**Nächste Schritte in dieser Reihenfolge**
1. Nach Freigabe durch den Nutzer alle Projektdateien committen, damit es einen Rollback-Punkt gibt.
2. Die Sprach-Baustellen oben schließen und mit zwei Clients (EN + DE) testen.
3. Den itch.io-Build im iframe testen: Pointer-Lock, Ton, Online-Beitritt.
4. Waffen-ID in `shot` ergänzen und Gegnerschüsse räumlich abspielen.
5. Optional die übrigen Banner (`#enf-banner`, `#hr-banner`, `#pl-banner`, `#fk-banner`) an den Comic-Stil angleichen. Sie sind derzeit bewusst Graphit/Signalrot, also vorher abstimmen.
