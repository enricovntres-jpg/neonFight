// multiplayer.js — FLEXSTAX//07: Permanente 24/7 Online-Lobbys & Globale Rangliste (Firebase RTDB)
// Hinweis: Datenbank-URL und Passwort-Salt behalten bewusst den alten Projektnamen (sonst gehen Online-Räume & Cloud-Accounts verloren).
(() => {
  const mpL = (en, de) => document.documentElement.lang === 'de' ? de : en; // Sprache setzt game.js (applyI18n)
  // Falls deine Datenbank in den USA liegt, hier auf ".firebaseio.com" ändern:
  const FIREBASE_DB_URL = "https://neonfight-d41c9-default-rtdb.europe-west1.firebasedatabase.app";

  const PERMANENT_LOBBIES = [
    { id: "shibuya-1",  name: "🌆 NEO-SHIBUYA #1", map: "cyber",    max: 10 },
    { id: "solar-2",    name: "🌿 SOLARPUNK #2",   map: "solar",    max: 10 },
    { id: "retro-3",    name: "🌃 RETRO NEON #3",  map: "retro",    max: 10 },
    { id: "shenzhen-4", name: "🏙️ SHENZHEN #4",    map: "shenzhen", max: 10 },
    { id: "wild-5",     name: "🌲 GREEN ZONE #5",  map: "wild",     max: 10 },
    { id: "metro-6",    name: "🚇 DEEP METRO #6",  map: "metro",    max: 10 },
    { id: "vegas-7",    name: "🎰 MACAU VEGAS #7", map: "macau_vegas", max: 10 },
    { id: "gulag-1v1",  name: "⛓️ NEON GULAG 1v1", map: "gulag",    max: 2 },
    { id: "br-32",      name: "🏚️ BACKROOMS BR (32)", map: "backrooms_complex", max: 32 }
  ];

  const SDK_URLS = [
    "https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js",
    "https://www.gstatic.com/firebasejs/10.12.2/firebase-database-compat.js"
  ];

  const AVATAR_ID = /^[a-z0-9_]{3,20}$/;
  let db = null, initPromise = null, serverOffset = 0;
  let roomId = null, myId = null, roomRef = null, myPlayerRef = null;
  let myLastProfile = null, joinedAt = 0;
  let eventsQuery = null, posSeq = 0;
  let playersListener = null, metaListener = null, eventsListener = null, botsListener = null, metroListener = null, vegasListener = null, brListener = null, cubesListener = null, connListener = null;
  let lobbyWatchers = [], lbListener = null, lastLobbyWatchCb = null;
  let callbacks = {};
  let lastPingMs = null, pingTimer = null, pingInFlight = false;

  async function measurePing() {
    if (!myPlayerRef || !roomId || pingInFlight) return lastPingMs;
    const ref = myPlayerRef, activeRoom = roomId;
    pingInFlight = true;
    const t0 = (typeof performance !== "undefined" ? performance.now() : Date.now());
    try {
      if (roomId !== activeRoom || myPlayerRef !== ref) return lastPingMs;
      await ref.child("pingTs").set(Date.now());
      if (roomId !== activeRoom || myPlayerRef !== ref) {
        ref.child("pingTs").remove().catch(() => {});
        return lastPingMs;
      }
      const rtt = Math.max(1, Math.min(999, Math.round((typeof performance !== "undefined" ? performance.now() : Date.now()) - t0)));
      lastPingMs = lastPingMs === null ? rtt : Math.round(lastPingMs * 0.62 + rtt * 0.38);
    } catch (e) {
      // ignore transient network blip
    } finally {
      pingInFlight = false;
    }
    return lastPingMs;
  }

  const serverNow = () => Date.now() + serverOffset;
  const cleanKey = str => String(str || "PLAYER").trim().toUpperCase().replace(/[.#$\[\]\/]/g, "_").slice(0, 18);

  function loadScript(src) {
    return new Promise((res, rej) => {
      if (document.querySelector(`script[src="${src}"]`)) return res();
      const s = document.createElement("script");
      s.src = src; s.onload = res; s.onerror = () => rej(mpL("Firebase SDK load error:", "Firebase SDK Ladefehler: ") + src);
      document.head.appendChild(s);
    });
  }

  async function init() {
    if (db) return db;
    if (initPromise) return initPromise;
    initPromise = (async () => {
      for (const u of SDK_URLS) await loadScript(u);
      if (!firebase.apps.length) firebase.initializeApp({ databaseURL: FIREBASE_DB_URL });
      db = firebase.database();
      db.ref(".info/serverTimeOffset").on("value", snap => { serverOffset = snap.val() || 0; });
      return db;
    })();
    return initPromise;
  }

  // Live-Spielerzahlen für die permanenten Server im Hauptmenü (leichtgewichtig: nur /players & /meta, throttled!)
  async function watchPermanentLobbies(onUpdate) {
    await init();
    stopWatchingLobbies();
    lastLobbyWatchCb = onUpdate;
    const counts = {};
    let emitTimer = null;
    const scheduleEmit = () => {
      if (emitTimer) return;
      emitTimer = setTimeout(() => { emitTimer = null; if (onUpdate) onUpdate(counts); }, 180);
    };
    PERMANENT_LOBBIES.forEach(l => {
      counts[l.id] = { count: 0, status: "lobby" };
      const pRef = db.ref("lobbies/" + l.id + "/players");
      const mRef = db.ref("lobbies/" + l.id + "/meta/status");
      const pFn = snap => {
        const players = snap.val() || {};
        const now = serverNow();
        let alive = 0;
        Object.values(players).forEach(p => { if (p && now - (p.lastSeen || 0) < 18000) alive++; });
        counts[l.id].count = alive;
        scheduleEmit();
      };
      const mFn = snap => {
        counts[l.id].status = snap.val() || "lobby";
        scheduleEmit();
      };
      pRef.on("value", pFn);
      mRef.on("value", mFn);
      lobbyWatchers.push({ ref: pRef, fn: pFn }, { ref: mRef, fn: mFn });
    });
  }

  function stopWatchingLobbies() {
    lobbyWatchers.forEach(w => w.ref.off("value", w.fn));
    lobbyWatchers = [];
  }

  // Globale Ewige Rangliste live synchronisieren
  async function watchLeaderboard(onList) {
    await init();
    if (lbListener) db.ref("leaderboard").off("value", lbListener);
    const ref = db.ref("leaderboard");
    lbListener = snap => {
      const data = snap.val() || {};
      const list = Object.values(data).filter(e => e && e.name);
      list.sort((a, b) => (b.crowns - a.crowns) || (b.bestStreak - a.bestStreak));
      onList(list.slice(0, 30));
    };
    ref.on("value", lbListener);
  }

  async function submitLeaderboard(entry) {
    if (!entry || !entry.name || entry.name.trim().length < 2) return;
    await init();
    const key = cleanKey(entry.name);
    const ref = db.ref("leaderboard/" + key);
    await ref.transaction(cur => {
      const prev = cur || {};
      return {
        name: entry.name.trim().slice(0, 14),
        crowns: Math.max(prev.crowns || 0, entry.crowns || 0),
        bestStreak: Math.max(prev.bestStreak || 0, entry.bestStreak || 0),
        fame: Math.max(prev.fame || 0, entry.fame || 0),
        kills: Math.max(prev.kills || 0, entry.kills || 0),
        bestStyleRank: Math.max(prev.bestStyleRank || 0, entry.bestStyleRank || 0),
        league: entry.league || prev.league || "street",
        prestige: entry.prestige || prev.prestige || "none",
        ogBadge: !!(entry.ogBadge || prev.ogBadge),
        avatarId: AVATAR_ID.test(entry.avatarId || "") ? entry.avatarId : (prev.avatarId || ""),
        updatedAt: serverNow()
      };
    });
  }

  // Permanente oder private Lobby betreten (mit Auto-Reconnect & onDisconnect)
  async function joinRoom(id, mapId, profile, cbs = {}) {
    await init();
    await leaveRoom(false);
    stopWatchingLobbies();

    roomId = cleanKey(id).toLowerCase();
    myId = profile.id || ("p_" + Math.random().toString(36).slice(2, 10));
    callbacks = cbs;
    joinedAt = serverNow();

    roomRef = db.ref("lobbies/" + roomId);
    myPlayerRef = roomRef.child("players/" + myId);

    // Prüfen, ob Raum leer ist -> sauber auf "lobby" & 0:0 zurücksetzen
    const snap = await roomRef.once("value");
    const roomData = snap.val() || {};
    const now = serverNow();
    const existingPlayers = roomData.players || {};
    const activeIds = Object.keys(existingPlayers).filter(pid => {
      const p = existingPlayers[pid];
      return p && (now - (p.lastSeen || 0) < 18000);
    });

    // Alte Geister-Spieler aufräumen
    Object.keys(existingPlayers).forEach(pid => {
      if (!activeIds.includes(pid)) roomRef.child("players/" + pid).remove();
    });

    if (activeIds.length === 0) {
      delete roomData.meta; // v0.12: nie den alten Status eines leeren Raums zurückgeben
      await roomRef.child("meta").set({
        map: mapId || "cyber",
        status: "lobby",
        onlineBots: 0,
        score: { blue: 0, red: 0 },
        updatedAt: now
      });
      await roomRef.child("events").remove();
      await roomRef.child("bots").remove();
      await roomRef.child("metro").remove();
      await roomRef.child("vegas").remove();
      await roomRef.child("br").remove();
      await roomRef.child("brCubes").remove();
    }

    myLastProfile = Object.assign({}, profile, {
      id: myId,
      posSeq: ++posSeq,
      joinedAt: now,
      lastSeen: now
    });

    // Bei Verbindungsverlust (oder Tab-Schließen) automatisch aus Lobby entfernen
    connListener = db.ref(".info/connected").on("value", s => {
      if (s.val() === true && myPlayerRef && myLastProfile) {
        myPlayerRef.onDisconnect().remove();
        myLastProfile.lastSeen = serverNow();
        myPlayerRef.update(myLastProfile);
      }
    });

    await myPlayerRef.set(myLastProfile);

    // Spieler-Liste & Live-Positionen empfangen
    playersListener = roomRef.child("players").on("value", s => {
      const all = s.val() || {};
      const t = serverNow();
      const alive = {};
      Object.entries(all).forEach(([pid, p]) => {
        if (p && t - (p.lastSeen || 0) < 18000) alive[pid] = p;
      });
      if (callbacks.onPlayers) callbacks.onPlayers(alive);
    });

    // Raum-Status (Map, Score, Lobby/Playing) empfangen
    metaListener = roomRef.child("meta").on("value", s => {
      if (callbacks.onMeta && s.val()) callbacks.onMeta(s.val());
    });

    // Echtzeit-Kampf-Events (Schüsse, Treffer, Kills, Slow-Mo, Match-Start)
    eventsQuery = roomRef.child("events").limitToLast(20);
    eventsListener = eventsQuery.on("child_added", s => {
      if (callbacks !== cbs) return;
      const ev = s.val();
      if (!ev || ev.from === myId || (ev.ts || 0) < joinedAt - 500) return;
      if (callbacks.onEvent) callbacks.onEvent(ev);
    });

    // Optionale Online-KI-Bots (vom Raum-Host synchronisiert)
    botsListener = roomRef.child("bots").on("value", s => {
      if (callbacks.onBots) callbacks.onBots(s.val() || {});
    });

    // DEEP METRO Zug-Timer, Zug-Position & 20s-Loot-Fortschritt (Host -> Clients)
    metroListener = roomRef.child("metro").on("value", s => {
      if (callbacks.onMetro && s.val()) callbacks.onMetro(s.val());
    });

    // MACAU VEGAS Fontänen-Zyklus, Gondel-Phase & VIP-Club-Loot (Host -> Clients)
    vegasListener = roomRef.child("vegas").on("value", s => {
      if (callbacks.onVegas && s.val()) callbacks.onVegas(s.val());
    });

    // BACKROOMS ROYALE 3D-Zone, Ebenen-Phase & Monster-Sync (Host -> Clients)
    brListener = roomRef.child("br").on("value", s => {
      if (callbacks.onBr && s.val()) callbacks.onBr(s.val());
    });

    // v0.14: STAX-CUBE Loot-Kisten – geöffnete Kisten-IDs (atomar per Transaction geclaimt)
    cubesListener = roomRef.child("brCubes").on("value", s => {
      if (callbacks.onBrCubes) callbacks.onBrCubes(s.val() || {});
    });

    // Live-Ping (ms) Messung starten (alle 3.5s leichter RTT-Check)
    lastPingMs = null;
    if (pingTimer) { clearInterval(pingTimer); pingTimer = null; }
    setTimeout(() => { measurePing(); }, 250);
    pingTimer = setInterval(() => { measurePing(); }, 3500);

    return { roomId, myId, meta: (roomData.meta || { map: mapId, status: "lobby", onlineBots: 0, score: { blue: 0, red: 0 } }) };
  }

  function updatePlayer(patch) {
    if (!myPlayerRef) return;
    const data = Object.assign({}, patch, { lastSeen: serverNow() });
    if (Number.isFinite(data.x) && Number.isFinite(data.z)) data.posSeq = ++posSeq;
    myLastProfile = Object.assign(myLastProfile || {}, data);
    myPlayerRef.update(data);
  }

  function updateMeta(patch) {
    if (!roomRef) return;
    roomRef.child("meta").update(Object.assign({}, patch, { updatedAt: serverNow() }));
  }

  // Nur bestätigte Snapshots ausliefern, insbesondere beim Siegpunkt und beim Deploy.
  function changeMatch(transform) {
    if (!roomRef) return Promise.resolve(false);
    return roomRef.child("meta").transaction(transform, undefined, false)
      .then(result => result.committed)
      .catch(err => { console.warn("Match sync", err); return false; });
  }

  function beginWarmup(patch) {
    return changeMatch(meta => {
      if (!meta || meta.status === 'playing') return;
      if (meta.status === 'warmup' && meta.preLobbyEndsAt > serverNow()) return;
      return { ...meta, ...patch, status: 'warmup', updatedAt: serverNow() };
    });
  }

  function startMatch(patch, fromWarmup, br) {
    if (!roomRef) return;
    const matchId = roomRef.push().key;
    return changeMatch(meta => {
      if (!meta || meta.status !== (fromWarmup ? 'warmup' : 'lobby')) return;
      const now = serverNow();
      return { ...meta, ...patch, status: 'playing', matchId, preLobbyEndsAt: 0,
        deployAt: br ? now + 3000 : 0, score: { blue: 0, red: 0 }, updatedAt: now };
    });
  }

  function scoreKill(matchId, killId, team, limit, round = null) {
    if (!killId || (team !== 'blue' && team !== 'red')) return;
    return changeMatch(meta => {
      if (!meta || meta.status !== 'playing' || meta.matchId !== matchId) return;
      const score = meta.score || { blue: 0, red: 0 };
      if (score.kills?.[killId] || score.blue >= limit || score.red >= limit) return;
      score.kills = { ...score.kills, [killId]: team };
      score[team] = (score[team] || 0) + 1;
      if (round) score.round = { ...round, winner: team };
      return { ...meta, score, updatedAt: serverNow() };
    });
  }

  function finishMatch(matchId) {
    return changeMatch(meta => {
      if (!meta || meta.status !== 'playing' || meta.matchId !== matchId) return;
      return { ...meta, status: 'lobby', matchId: null, deployAt: 0,
        score: { blue: 0, red: 0 }, updatedAt: serverNow() };
    });
  }

  function updateBots(botsObj) {
    if (!roomRef) return;
    roomRef.child("bots").set(botsObj || null);
  }

  function clearBots() {
    if (!roomRef) return;
    roomRef.child("bots").remove().catch(() => {});
  }

  function updateMetro(metroObj) {
    if (!roomRef) return;
    roomRef.child("metro").set(metroObj ? Object.assign({}, metroObj, { ts: serverNow() }) : null);
  }

  function clearMetro() {
    if (!roomRef) return;
    roomRef.child("metro").remove().catch(() => {});
  }

  function updateVegas(vegasObj) {
    if (!roomRef) return;
    roomRef.child("vegas").set(vegasObj ? Object.assign({}, vegasObj, { ts: serverNow() }) : null);
  }

  function clearVegas() {
    if (!roomRef) return;
    roomRef.child("vegas").remove().catch(() => {});
  }

  function updateBr(brObj) {
    if (!roomRef) return;
    roomRef.child("br").set(brObj ? Object.assign({}, brObj, { ts: serverNow() }) : null);
  }

  function clearBr() {
    if (!roomRef) return;
    roomRef.child("br").remove().catch(() => {});
    roomRef.child("brCubes").remove().catch(() => {});
  }

  // v0.14: STAX-CUBE atomar beanspruchen. Claims vor `sinceTs` (= altes Match) zählen nicht.
  // Resolves true, wenn diese Kiste jetzt uns gehört (offline/Fehler -> true, damit nie Loot verloren geht).
  // v0.15: `tier` (0 STANDARD · 1 RARE · 2 EPIC · 3 MYTHIC // 07) wird mitgeschrieben, damit alle Clients dieselbe Rarität animieren.
  function claimBrCube(cubeId, sinceTs, tier) {
    if (!roomRef || !myId) return Promise.resolve(true);
    const key = cleanKey(String(cubeId));
    const r = Math.max(0, Math.min(3, (tier | 0)));
    return roomRef.child("brCubes/" + key).transaction(cur => {
      if (cur && (cur.ts || 0) >= (sinceTs || 0) && cur.by !== myId) return; // schon geöffnet -> Abbruch
      return { by: myId, ts: serverNow(), r };
    }).then(res => !!(res && res.committed)).catch(() => true);
  }

  // One event per shot, independent of pellet count and hit confirmation.
  function sendShot(a, b, col, byId, byTeam, weaponId, quiet = false, tracerId = '', variant = '') {
    sendEvent({ t: 'shot', ax: a.x, ay: a.y, az: a.z, bx: b.x, by: b.y, bz: b.z,
      col, byId, byTeam, weaponId, quiet, tracerId, variant });
  }

  function sendEvent(ev) {
    if (!roomRef || !myId) return;
    const payload = Object.assign({}, ev, { from: myId, ts: serverNow() });
    const ref = roomRef.child("events").push(payload);
    // Kurzlebige Schuss-/Hit-Events nach 3.5s selbst aufräumen
    setTimeout(() => ref.remove().catch(() => {}), 3500);
  }

  async function leaveRoom(resumeWatch = true) {
    if (pingTimer) { clearInterval(pingTimer); pingTimer = null; }
    lastPingMs = null; pingInFlight = false;
    if (connListener && db) { db.ref(".info/connected").off("value", connListener); connListener = null; }
    if (roomRef) {
      if (playersListener) roomRef.child("players").off("value", playersListener);
      if (metaListener) roomRef.child("meta").off("value", metaListener);
      if (eventsQuery && eventsListener) eventsQuery.off("child_added", eventsListener);
      eventsQuery = null;
      callbacks = {};
      if (botsListener) roomRef.child("bots").off("value", botsListener);
      if (metroListener) roomRef.child("metro").off("value", metroListener);
      if (vegasListener) roomRef.child("vegas").off("value", vegasListener);
      if (brListener) roomRef.child("br").off("value", brListener);
      if (cubesListener) roomRef.child("brCubes").off("value", cubesListener);
    }
    if (myPlayerRef) {
      try { await myPlayerRef.onDisconnect().cancel(); } catch (e) {}
      try { await myPlayerRef.remove(); } catch (e) {}
    }
    roomId = null; roomRef = null; myPlayerRef = null; myLastProfile = null;
    playersListener = metaListener = eventsListener = botsListener = metroListener = vegasListener = brListener = cubesListener = null;
    if (resumeWatch && lastLobbyWatchCb) watchPermanentLobbies(lastLobbyWatchCb).catch(() => {});
  }

  // --- CLOUD-ACCOUNTS (BENUTZERNAME + SHA-256 PASSWORT-HASH, OHNE E-MAIL) ---
  async function hashPassword(userKey, password) {
    const raw = `neonfight2077_salt::${userKey}::${String(password || "")}`;
    try {
      if (typeof crypto !== "undefined" && crypto.subtle && typeof TextEncoder !== "undefined") {
        const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(raw));
        return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
      }
    } catch (e) {}
    // Fallback-Hash für nicht-HTTPS lokale Tests (niemals Klartext!)
    let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (let i = 0; i < raw.length; i++) {
      const ch = raw.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return "fb_" + (h2 >>> 0).toString(16).padStart(8, "0") + (h1 >>> 0).toString(16).padStart(8, "0");
  }

  function validateCreds(username, password) {
    const cleanName = String(username || "").trim().slice(0, 14);
    const key = cleanKey(cleanName);
    if (cleanName.length < 2 || key.length < 2) return { ok: false, error: mpL("Username too short (min. 2 characters).", "Benutzername zu kurz (min. 2 Zeichen).") };
    if (String(password || "").length < 4) return { ok: false, error: mpL("Password too short (min. 4 characters).", "Passwort zu kurz (min. 4 Zeichen).") };
    return { ok: true, cleanName, key };
  }

  async function registerAccount(username, password, payload) {
    const v = validateCreds(username, password);
    if (!v.ok) return v;
    try {
      await init();
      const ref = db.ref("accounts/" + v.key);
      const snap = await ref.once("value");
      if (snap.exists()) return { ok: false, error: mpL("Name already taken!", "Name bereits vergeben!") };
      const pwHash = await hashPassword(v.key, password);
      const now = serverNow();
      const record = {
        username: v.cleanName,
        pwHash,
        createdAt: now,
        updatedAt: now,
        save: payload && payload.save ? payload.save : {},
        loadout: payload && payload.loadout ? payload.loadout : {},
        settings: payload && payload.settings ? payload.settings : {}
      };
      await ref.set(record);
      return { ok: true, username: v.cleanName, userKey: v.key, pwHash, data: record };
    } catch (e) {
      return { ok: false, offline: true, error: "Server unreachable – saved locally" };
    }
  }

  async function loginAccount(username, password) {
    const v = validateCreds(username, password);
    if (!v.ok) return v;
    try {
      await init();
      const ref = db.ref("accounts/" + v.key);
      const snap = await ref.once("value");
      if (!snap.exists()) return { ok: false, error: mpL("Username not found!", "Benutzername nicht gefunden!") };
      const val = snap.val() || {};
      const pwHash = await hashPassword(v.key, password);
      if (val.pwHash !== pwHash) return { ok: false, error: mpL("Wrong password!", "Falsches Passwort!") };
      return { ok: true, username: val.username || v.cleanName, userKey: v.key, pwHash, data: val };
    } catch (e) {
      return { ok: false, offline: true, error: "Server unreachable – saved locally" };
    }
  }

  async function saveCloudAccount(username, pwHash, payload) {
    const cleanName = String(username || "").trim().slice(0, 14);
    const key = cleanKey(cleanName);
    if (!key || !pwHash) return { ok: false, error: mpL("Not signed in", "Nicht angemeldet") };
    try {
      await init();
      const ref = db.ref("accounts/" + key);
      const snap = await ref.once("value");
      if (!snap.exists()) return { ok: false, error: mpL("Account not found", "Account nicht gefunden") };
      const val = snap.val() || {};
      if (val.pwHash !== pwHash) return { ok: false, error: mpL("Session expired – please sign in again", "Sitzung abgelaufen – bitte neu anmelden") };
      await ref.update({
        username: cleanName,
        updatedAt: serverNow(),
        save: payload && payload.save ? payload.save : {},
        loadout: payload && payload.loadout ? payload.loadout : {},
        settings: payload && payload.settings ? payload.settings : {}
      });
      return { ok: true, savedAt: serverNow() };
    } catch (e) {
      return { ok: false, offline: true, error: "Server unreachable – saved locally" };
    }
  }

  // Phase 57: Allianzen (alliances/<id>); ohne Netz/Rechte bleibt das Spiel beim lokalen Stand
  const withTimeout = p => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), 5000))]);
  async function fetchAlliances() {
    await init();
    const snap = await withTimeout(db.ref("alliances").once("value"));
    const data = snap.val() || {};
    return Object.keys(data).map(id => Object.assign({}, data[id], { id }));
  }
  async function writeAlliance(path, value) {
    await init();
    await withTimeout(db.ref("alliances/" + path).set(value));
    return true;
  }

  // Phase 58: STAXFEED // 07 – Community-Feed (Fotos, ▲/▼-Votes, Meldungen) auf derselben RTDB.
  // Pfade: staxfeed/posts/<id> (kleine Meta), staxfeed/img/<id> (Base64-Bild, max. 65 KB),
  //        staxfeed/votes/<id>/<uid> = 1 | -1 (eine Stimme pro Spieler), staxfeed/reports/<id>/<uid> = true.
  // Die Firebase-Regeln müssen Lesen/Schreiben unter "staxfeed/" erlauben (Vorschlag in ROADMAP.md, Phase 58),
  // sonst schaltet das Spiel automatisch auf den lokalen Feed (IndexedDB) um.
  const STAX_MAX_BYTES = 65 * 1024;
  const STAX_ID = /^[A-Za-z0-9_-]{6,40}$/;
  const STAX_IMG = /^data:image\/(webp|jpeg);base64,[A-Za-z0-9+/=]+$/;
  let staxRefs = [], staxLastPublish = 0;
  function staxImgOk(img) { return typeof img === "string" && STAX_IMG.test(img) && Math.floor((img.length - img.indexOf(",") - 1) * 3 / 4) <= STAX_MAX_BYTES; }
  function staxDetach() { staxRefs.forEach(r => r.ref.off("value", r.fn)); staxRefs = []; }
  function staxUnwatch() { staxGen++; staxDetach(); }
  // Nur die neuesten 40 Posts; Stimmen/Meldungen werden je Post geladen (nie der gesamte votes-Baum).
  const STAX_PAGE = 40;
  let staxGen = 0;
  const staxIds = list => (Array.isArray(list) ? list : []).filter(id => STAX_ID.test(id || "")).slice(-30);
  async function staxWatch(onData, onError, ownIds) {
    const gen = ++staxGen;
    await withTimeout(init());
    if (gen !== staxGen) return; // Feed wurde inzwischen geschlossen
    staxDetach();
    let page = null, timer = null;
    const own = {}, votes = {}, reports = {}, subs = new Map();
    const emit = () => {
      if (page === null || timer) return;
      timer = setTimeout(() => {
        timer = null;
        if (gen === staxGen) onData({ posts: Object.assign({}, own, page), votes: Object.assign({}, votes), reports: Object.assign({}, reports) });
      }, 150);
    };
    const listen = (ref, fn) => { ref.on("value", fn, e => { if (onError) onError(e); }); const r = { ref, fn }; staxRefs.push(r); return r; };
    const sync = () => {
      const want = new Set(Object.keys(own).concat(Object.keys(page || {})));
      subs.forEach((list, id) => {
        if (want.has(id)) return;
        list.forEach(r => { r.ref.off("value", r.fn); staxRefs.splice(staxRefs.indexOf(r), 1); });
        subs.delete(id); delete votes[id]; delete reports[id];
      });
      want.forEach(id => {
        if (subs.has(id) || !STAX_ID.test(id)) return;
        subs.set(id, [
          listen(db.ref("staxfeed/votes/" + id), s => { votes[id] = s.val() || {}; emit(); }),
          listen(db.ref("staxfeed/reports/" + id), s => { reports[id] = s.val() || {}; emit(); })
        ]);
      });
    };
    listen(db.ref("staxfeed/posts").limitToLast(STAX_PAGE), s => { page = s.val() || {}; sync(); emit(); }); // IDs beginnen mit der Zeit (Base36) -> chronologisch
    staxIds(ownIds).forEach(id => { // eigene ältere Posts einmalig nachladen
      db.ref("staxfeed/posts/" + id).once("value").then(s => { if (gen === staxGen && s.val()) { own[id] = s.val(); sync(); emit(); } }).catch(() => {});
    });
  }
  async function staxFetch(ownIds) { // Start/Login: nur die Stimmen der eigenen Posts (für die Fan-Belohnung)
    await withTimeout(init());
    const posts = {}, votes = {};
    await withTimeout(Promise.all(staxIds(ownIds).map(async id => {
      const [p, v] = await Promise.all([db.ref("staxfeed/posts/" + id).once("value"), db.ref("staxfeed/votes/" + id).once("value")]);
      if (p.val()) { posts[id] = p.val(); votes[id] = v.val() || {}; }
    })));
    return { posts, votes };
  }
  async function staxImage(id) {
    if (!STAX_ID.test(id || "")) return null;
    await withTimeout(init());
    const s = await withTimeout(db.ref("staxfeed/img/" + id).once("value"));
    const v = s.val();
    return staxImgOk(v) ? v : null;
  }
  async function staxPublish(post, img) {
    if (!post || !STAX_ID.test(post.id || "") || !STAX_ID.test(post.uid || "") || !staxImgOk(img)) throw new Error("invalid post");
    if (Date.now() - staxLastPublish < 15000) throw new Error("rate limit");
    await withTimeout(init());
    staxLastPublish = Date.now();
    await withTimeout(db.ref("staxfeed/img/" + post.id).set(img));
    await withTimeout(db.ref("staxfeed/posts/" + post.id).set(Object.assign({}, post, { ts: serverNow() })));
    return true;
  }
  async function staxVote(postId, uid, v) {
    if (!STAX_ID.test(postId || "") || !STAX_ID.test(uid || "")) return false;
    await withTimeout(init());
    await withTimeout(db.ref("staxfeed/votes/" + postId + "/" + uid).set(v === 1 || v === -1 ? v : null));
    return true;
  }
  async function staxReport(postId, uid) {
    if (!STAX_ID.test(postId || "") || !STAX_ID.test(uid || "")) return false;
    await withTimeout(init());
    await withTimeout(db.ref("staxfeed/reports/" + postId + "/" + uid).set(true));
    return true;
  }
  async function staxSetAvatar(ids, av) { // eigene Posts auf den neuen Avatar umstellen
    if (!AVATAR_ID.test(av || "")) return false;
    await withTimeout(init());
    await Promise.all(staxIds(ids).map(async id => {
      const ref = db.ref("staxfeed/posts/" + id);
      if ((await withTimeout(ref.child("uid").once("value"))).exists()) await withTimeout(ref.child("avatarId").set(av));
    }));
    return true;
  }
  async function staxDelete(postId) {
    if (!STAX_ID.test(postId || "")) return false;
    await withTimeout(init());
    const u = {};
    ["posts", "img"].forEach(k => { u["staxfeed/" + k + "/" + postId] = null; });
    await withTimeout(db.ref().update(u));
    return true;
  }

  window.NeonNet = {
    PERMANENT_LOBBIES,
    fetchAlliances,
    writeAlliance,
    staxWatch,
    staxUnwatch,
    staxFetch,
    staxImage,
    staxPublish,
    staxVote,
    staxReport,
    staxDelete,
    staxSetAvatar,
    init,
    watchPermanentLobbies,
    stopWatchingLobbies,
    watchLeaderboard,
    submitLeaderboard,
    registerAccount,
    loginAccount,
    saveCloudAccount,
    joinRoom,
    updatePlayer,
    updateMeta,
    beginWarmup,
    startMatch,
    scoreKill,
    finishMatch,
    newId: () => roomRef.push().key,
    updateBots,
    clearBots,
    updateMetro,
    clearMetro,
    updateVegas,
    clearVegas,
    updateBr,
    clearBr,
    claimBrCube,
    serverNow,
    sendEvent,
    sendShot,
    leaveRoom,
    measurePing,
    getPingMs: () => lastPingMs,
    getRoomId: () => roomId,
    getMyId: () => myId
  };
})();
