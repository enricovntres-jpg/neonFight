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

  // Private squads. Control is small (at most three seats) and independent of the
  // high-frequency live streams. Each seat owns a copy of the same meta snapshot.
  // This lets onDisconnect remove just its two branches, including the last copy
  // of the room, without a stale host ever scheduling deletion of another seat.
  const SQUAD_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const squadCode = () => Array.from(crypto.getRandomValues(new Uint8Array(5)), b => SQUAD_CHARS[b % 32]).join('');
  const squadMaps = new Set(PERMANENT_LOBBIES.map(l => l.map).filter(map => !['gulag','backrooms_complex'].includes(map)));
  const squadOrder = seats => Object.keys(seats).sort((a, b) =>
    seats[a].player.joinedAt - seats[b].player.joinedAt || (a < b ? -1 : a > b ? 1 : 0));
  let squad = null;
  function stampSquad(seats, meta) {
    const next = { ...meta, hostId: squadOrder(seats)[0], updatedAt: serverNow() };
    for (const seat of Object.values(seats)) seat.meta = next;
    return seats;
  }

  function editSquad(change) {
    const s = squad;
    if (!s || !s.connected) return Promise.resolve(false);
    return s.control.transaction(seats => {
      if (s !== squad || !s.connected || !seats?.[s.id]) return;
      const meta = seats[s.id].meta;
      const next = change(meta, seats, s.id);
      if (next) return stampSquad(seats, next);
    }, undefined, false).then(r => r.committed);
  }

  function configureSquad({ mode, teamSize, mapId }) {
    return editSquad((m, seats, id) => {
      if (m.hostId !== id || m.status !== 'lobby' || ![1,2,3].includes(teamSize) || teamSize < Object.keys(seats).length) return;
      if (mode === 'br') mapId = 'backrooms_complex';
      else if (mode !== 'arena' || !squadMaps.has(mapId)) return;
      for (const seat of Object.values(seats)) seat.player.ready = false;
      return { ...m, mode, mapId, teamSize, revision: m.revision + 1 };
    });
  }

  function readySquad(ready, revision) {
    return editSquad((m, seats, id) => {
      if (m.status !== 'lobby' || m.revision !== revision) return;
      seats[id].player.ready = !!ready;
      return m;
    });
  }

  function startSquad(revision) {
    const matchId = roomRef.push().key;
    const matchSeed = crypto.getRandomValues(new Uint32Array(1))[0] || 1;
    return editSquad((m, seats, id) => {
      if (m.hostId !== id || m.status !== 'lobby' || m.revision !== revision) return;
      const roster = squadOrder(seats);
      if (roster.length > m.teamSize || roster.some(pid => !seats[pid].player.ready)) return;
      for (const { player } of Object.values(seats)) {
        Object.assign(player, { ready: false, emote: '', emoteTs: 0, griddy: false, iceFlex: false });
      }
      return { ...m, status: 'starting', matchId, roster, matchSeed, loadBy: serverNow() + 45000, deployAt: 0,
        onlineBots: m.mode === 'br' ? 0 : m.teamSize * 2 - roster.length, score: { blue: 0, red: 0 },
        winScore: m.mode === 'br' ? 99 : 15, result: null, cubes: null };
    });
  }

  function abortStart(m) {
    return { ...m, status:'lobby', revision:m.revision + 1, matchId:null, roster:null, loaded:null, onlineBots:0 };
  }

  function squadLoaded(matchId, success) {
    return editSquad((m, seats, id) => {
      if (m.status !== 'starting' || m.matchId !== matchId) return;
      if (!success || m.roster.some(pid => !seats[pid])) return abortStart(m);
      const loaded = { ...m.loaded, [id]:true };
      if (m.roster.some(pid => !loaded[pid])) return { ...m, loaded };
      // The countdown starts after the slowest client has actually built the map.
      return { ...m, status:'playing', deployAt:serverNow() + 3000, loaded:null };
    });
  }

  function squadResult(matchId, winner) {
    return editSquad((m, seats, id) => {
      if (m.hostId !== id || m.mode !== 'br' || m.status !== 'playing' || m.matchId !== matchId || m.result) return;
      return { ...m, result: { matchId, winner } };
    });
  }

  function resetSquad(matchId) {
    return editSquad(m => {
      if (m.matchId !== matchId || m.status !== 'playing') return;
      const arenaOver = m.mode === 'arena' && Math.max(m.score.blue, m.score.red) >= m.winScore;
      if (!arenaOver && !m.result) return;
      // Preserve the result for a slower client still processing the final frames.
      return { ...m, status: 'lobby', revision: m.revision + 1, deployAt: 0, onlineBots: 0 };
    });
  }

  function emitSquadPlayers(s) {
    const all = {};
    for (const [id, seat] of Object.entries(s.seats)) {
      const pos = s.positions[id];
      all[id] = s.meta.status === 'playing' && pos?.matchId === s.meta.matchId
        ? { ...seat.player, ...pos, team: 'blue', squadId: 'sq_party' } : seat.player;
    }
    s.cbs.onPlayers(all);
  }

  function followSquadMatch(s) {
    const m = s.meta;
    const key = m.status === 'playing' ? m.matchId + '/' + m.hostId : '';
    if (key === s.watchKey) return;
    s.detach.forEach(fn => fn());
    s.detach = [];
    s.watchKey = key;
    if (!key) {
      if (s.played) s.live.child(s.id).remove().catch(s.cbs.onError);
      s.played = false;
      return;
    }
    s.played = true;
    const listen = (ref, type, cb) => {
      const fn = ref.on(type, snap => {
        if (s === squad && s.watchKey === key) cb(snap.val(), snap.key);
      });
      s.detach.push(() => ref.off(type, fn));
    };
    for (const id of m.roster) {
      if (id === s.id) continue;
      const peer = s.live.child(id + '/' + m.matchId);
      listen(peer.child('pos'), 'value', pos => {
        if (!pos || !s.seats[id]) return;
        s.positions[id] = pos;
        emitSquadPlayers(s);
      });
      listen(peer.child('events').limitToLast(32), 'child_added', (ev, eventId) => {
        if (!ev || ev.from !== id || !s.seats[id] || ev.matchId !== m.matchId || serverNow() - ev.ts > 3500 || s.seen.has(eventId)) return;
        s.seen.add(eventId);
        if (s.seen.size > 256) s.seen.delete(s.seen.values().next().value);
        s.cbs.onEvent(ev);
      });
    }
    if (m.hostId === s.id) return;
    const host = s.live.child(m.hostId + '/' + m.matchId);
    for (const [path, cb] of [['bots',s.cbs.onBots], ['metro',s.cbs.onMetro], ['vegas',s.cbs.onVegas], ['br',s.cbs.onBr]]) {
      listen(host.child(path), 'value', data => { if (data) cb(data); });
    }
  }

  function readSquad(s, seats) {
    if (s !== squad || !seats?.[s.id]) return;
    const prev = s.meta;
    const m = seats[s.id].meta;
    s.seats = seats;
    s.meta = m;
    const aborted = m.status === 'starting' && m.roster.some(pid => !seats[pid]);
    if (m.hostId !== squadOrder(seats)[0] || aborted) {
      editSquad((meta, roster) => {
        if (meta.status === 'starting' && meta.roster.some(pid => !roster[pid])) return abortStart(meta);
        if (meta.hostId !== squadOrder(roster)[0]) return meta;
      }).catch(s.cbs.onError);
      return;
    }
    clearTimeout(s.loadTimer);
    if (m.status === 'starting') {
      s.loadTimer = setTimeout(() => {
        if (s === squad) squadLoaded(m.matchId, false).catch(s.cbs.onError);
      }, Math.max(0, m.loadBy - serverNow()));
    }
    if (prev?.matchId !== m.matchId) { s.positions = {}; s.seen.clear(); }
    roomRef = s.live.child(s.id + '/' + (m.matchId || 'waiting'));
    myPlayerRef = roomRef.child('pos');
    emitSquadPlayers(s);
    s.cbs.onMeta(m);
    followSquadMatch(s);
    if (m.cubes && m.status === 'playing') s.cbs.onBrCubes(m.cubes);
  }

  async function joinSquad(code, create, config, profile, cbs) {
    if (!/^[A-HJ-NP-Z2-9]{5}$/.test(code)) throw Error('code');
    await init();
    if (!cbs.current()) throw Error('cancelled');
    await leaveRoom(false);
    if (!cbs.current()) throw Error('cancelled');
    stopWatchingLobbies();
    const id = profile.id;
    const root = db.ref('lobbies/sq-' + code.toLowerCase());
    const control = root.child('party'), live = root.child('live');
    const remove = { ['party/' + id]: null, ['live/' + id]: null };
    const s = squad = { control, live, id, cbs, detach: [], positions: {}, seen:new Set(), connected: true, root, remove };
    roomId = root.key; myId = id;
    const connected = db.ref('.info/connected');
    const fn = snap => {
      if (s !== squad || !s.armed || snap.val()) return;
      s.connected = false;
      cbs.onLost();
    };
    s.disconnect = () => connected.off('value', fn);
    connected.on('value', fn);
    await root.onDisconnect().update(remove);
    if (squad !== s) throw Error('cancelled');
    s.armed = true;
    // Keep the first snapshot cached so the initial transaction sees existing seats.
    const warm = control.on('value', () => {});
    let rejection = 'missing', result;
    try {
      await control.once('value');
      result = await control.transaction(seats => {
        if (s !== squad || !s.connected || !cbs.current()) return;
        const now = serverNow();
        let meta;
        if (create) {
          if (seats) { rejection = 'collision'; return; }
          const { mode, teamSize, mapId } = config;
          if (![1,2,3].includes(teamSize) || !(mode === 'br' ? mapId === 'backrooms_complex' : mode === 'arena' && squadMaps.has(mapId))) return;
          seats = {};
          meta = { mode, teamSize, mapId, status: 'lobby', matchSeed: 0, revision: 1 };
        } else {
          if (!seats) return;
          meta = seats[squadOrder(seats)[0]].meta;
          const inv = config.invite;
          if (inv) {
            const sender = seats[inv.seat]?.player;
            if (!sender || sender.playerId !== inv.from || sender.joinedAt !== inv.joinedAt || now - inv.stamp > 120000) {
              rejection = 'missing'; return;
            }
          }
          if (profile.playerId && Object.values(seats).some(s => s.player.playerId === profile.playerId)) {
            rejection = 'duplicate'; return;
          }
          if (meta.status !== 'lobby') { rejection = 'playing'; return; }
          if (seats[id] || Object.keys(seats).length >= meta.teamSize) { rejection = 'full'; return; }
        }
        // Server offset can vary by a few ms across clients. Never displace a live host on join.
        const joinedAt = Math.max(now, ...Object.values(seats).map(seat => seat.player.joinedAt + 1));
        seats[id] = { player: { ...profile, id, team: 'blue', squadId: 'sq_party', joinedAt,
          ready: false, emote: '', emoteTs: 0, griddy: false, iceFlex: false } };
        return stampSquad(seats, meta);
      }, undefined, false);
    } finally { control.off('value', warm); }
    if (!result.committed || squad !== s) throw Error(rejection);
    s.listener = control.on('value', snap => readSquad(s, snap.val()), cbs.onLost);
    if (!s.meta) readSquad(s, result.snapshot.val());
    s.ping = setInterval(() => { if (s === squad && s.meta.status === 'playing') measurePing(); }, 3500);
    return { roomId, myId, meta: s.meta };
  }

  async function leaveSquad(s, resumeWatch) {
    clearInterval(s.ping); clearTimeout(s.loadTimer);
    squad = null;
    s.disconnect();
    if (s.listener) s.control.off('value', s.listener);
    s.detach.forEach(fn => fn());
    roomRef = myPlayerRef = myId = roomId = null;
    lastPingMs = null;
    if (resumeWatch && lastLobbyWatchCb) watchPermanentLobbies(lastLobbyWatchCb).catch(() => {});
    if (!s.connected) return; // the server already owns the disconnect operation
    await s.root.update(s.remove);
    await Promise.all(Object.keys(s.remove).map(path => s.root.child(path).onDisconnect().cancel()));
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
    if (squad) {
      const s = squad;
      if (!s.connected) return;
      if (s.meta.status === 'lobby') {
        if (patch.x != null) return;
        // A plain update below /party could cancel an in-flight READY/start transaction.
        s.control.child(s.id).transaction(seat => {
          if (s !== squad || seat?.meta?.status !== 'lobby') return;
          return { ...seat, player: { ...seat.player, ...patch } };
        }, undefined, false).catch(s.cbs.onError);
      } else if (s.meta.status === 'playing') {
        myPlayerRef.update({ ...patch, matchId: s.meta.matchId, posSeq: ++posSeq }).catch(s.cbs.onError);
      }
      return;
    }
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
    if (squad) return editSquad(transform).catch(squad.cbs.onError);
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
    if (squad) return resetSquad(matchId);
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
    if (squad) {
      const match = squad.meta.matchId;
      return editSquad((m, seats, id) => {
        if (m.status !== 'playing' || m.matchId !== match || m.cubes?.[key]) return;
        return { ...m, cubes: { ...m.cubes, [key]: { by: id, ts: serverNow(), r } } };
      }).catch(() => false);
    }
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
    if (squad) {
      if (!squad.connected || squad.meta.status !== 'playing') return;
      payload.matchId = squad.meta.matchId;
    }
    const ref = roomRef.child("events").push(payload);
    // Kurzlebige Schuss-/Hit-Events nach 3.5s selbst aufräumen
    setTimeout(() => ref.remove().catch(() => {}), 3500);
  }

  async function leaveRoom(resumeWatch = true) {
    if (squad) return leaveSquad(squad, resumeWatch).catch(err => console.warn('Squad cleanup', err));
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

  // Permanent public IDs are separate from the per-connection room seats.
  // Never publish account credentials, inventory or the private save here.
  const socialRef = path => db.ref('social07/' + path);
  const publicId = id => /^[A-HJ-NP-Z2-9]{10}$/.test(id);
  const nameKey = name => encodeURIComponent(name.trim().normalize('NFC').toLowerCase()).replace(/\./g,'%2E');
  const pairKey = (a,b) => [a,b].sort().join('_');

  async function socialProfile(username, name) {
    await init();
    const account = username && db.ref('accounts/' + cleanKey(username) + '/playerId');
    const storageKey = 'flex07.guestId';
    let id;
    if (account) id = (await account.once('value')).val();
    else try { id = localStorage.getItem(storageKey); } catch {}
    if (!publicId(id)) {
      // Reserve before publication, including simultaneous first logins.
      let reservation;
      do {
        id = squadCode() + squadCode();
        reservation = await socialRef('profiles/' + id).transaction(old => old ? undefined : { reserved:true }, undefined, false);
      } while (!reservation.committed);
      if (account) {
        const picked = await account.transaction(old => publicId(old) ? old : id);
        if (picked.snapshot.val() !== id) await socialRef('profiles/' + id).remove();
        id = picked.snapshot.val();
      } else try { localStorage.setItem(storageKey,id); } catch {}
    }
    const previous = (await socialRef('profiles/' + id + '/name').once('value')).val();
    const patch = { ['profiles/' + id]:{ name }, ['names/' + nameKey(name) + '/' + id]:true };
    if (previous && nameKey(previous) !== nameKey(name)) patch['names/' + nameKey(previous) + '/' + id] = null;
    await socialRef('').update(patch);
    return id;
  }

  async function findPlayer(input) {
    const query = input.trim(), code = query.replace(/^#/,'').replace(/[- ]/g,'').toUpperCase();
    const ids = new Set(publicId(code) ? [code] : []);
    if (query && !query.startsWith('#')) {
      const byName = await socialRef('names/' + nameKey(query)).limitToFirst(20).once('value');
      byName.forEach(s => { if (publicId(s.key)) ids.add(s.key); });
    }
    const rows = await Promise.all([...ids].map(async id => {
      const name = (await socialRef('profiles/' + id + '/name').once('value')).val();
      if (name && (id === code || nameKey(name) === nameKey(query))) return { id,name };
    }));
    return rows.filter(Boolean);
  }

  function watchFriends(id, render, error) {
    const rows = new Map(), detach = [], peers = new Map();
    let closed = false, presence;
    const listen = (ref,type,fn,bag=detach) => {
      ref.on(type,fn,error);
      bag.push(() => ref.off(type,fn));
    };
    listen(db.ref('.info/connected'),'value', async snap => {
      if (!snap.val()) return;
      const ref = presence = socialRef('online/' + id).push();
      try {
        await ref.onDisconnect().remove();
        if (!closed && ref === presence) await ref.set(true);
      } catch { if (!closed) error(); }
    });
    const contacts = socialRef('contacts/' + id);
    listen(contacts,'child_removed',snap => {
      peers.get(snap.key)?.forEach(off => off());
      peers.delete(snap.key);
      rows.delete(snap.key);
      if (!closed) render([...rows.values()]);
    });
    listen(contacts,'child_added',snap => {
      const peer = snap.key;
      if (!publicId(peer) || peer === id || peers.has(peer)) return;
      const bag = [], row = { id:peer };
      peers.set(peer,bag);
      const refresh = () => { if (!closed) render([...rows.values()]); };
      listen(socialRef('links/' + pairKey(id,peer)),'value',s => {
        row.link = s.val();
        if (row.link) {
          if (!rows.has(peer)) {
            rows.set(peer,row);
            listen(socialRef('profiles/' + peer + '/name'),'value',p => { row.name=p.val(); refresh(); },bag);
            listen(socialRef('online/' + peer),'value',p => { row.online=p.exists(); refresh(); },bag);
          }
        } else {
          rows.delete(peer);
          while (bag.length > 1) bag.pop()();
        }
        refresh();
      },bag);
    });
    return () => {
      closed = true;
      detach.forEach(off => off());
      peers.forEach(bag => bag.forEach(off => off()));
      if (presence) presence.remove().catch(() => {});
    };
  }

  async function friendAction(id, peer, action, expected) {
    if (!publicId(id) || !publicId(peer) || peer === id) return false;
    const ref = socialRef('links/' + pairKey(id,peer));
    const token = action === 'request' ? ref.push().key : expected?.token;
    const paths = ['contacts/'+id+'/'+peer, 'contacts/'+peer+'/'+id];
    const party = squad;
    const result = await ref.transaction(link => {
      if (action === 'request' && !link) return { from:id, accepted:false, token };
      if (!link || link.from !== expected?.from || link.token !== token) return;
      if (action === 'accept' && !link.accepted && link.from === peer) return { ...link, accepted:true };
      if (action === 'remove' && link.accepted === expected.accepted) return null;
      if (!link.accepted) return;
      if (action === 'dismiss' && link.invite?.stamp === expected.invite?.stamp) return { ...link, invite:null };
      if (action !== 'invite' || !party || party !== squad || !party.connected) return;
      const m = party.meta, player = party.seats[party.id].player;
      if (m.status !== 'lobby' || Object.keys(party.seats).length >= m.teamSize || player.playerId !== id) return;
      if (Object.values(party.seats).some(s => s.player.playerId === peer)) return;
      const stamp = serverNow();
      if (link.invite?.from === id && stamp - link.invite.stamp < 10000) return;
      return { ...link, invite:{ from:id, seat:party.id, joinedAt:player.joinedAt, stamp,
        code:party.root.key.slice(3).toUpperCase(), mode:m.mode, size:m.teamSize } };
    }, undefined, false);
    if (!result.committed) return false;
    if (action === 'request') {
      await socialRef('').update({ [paths[0]]:token, [paths[1]]:token });
    } else if (action === 'remove') {
      // A simultaneous new request has its own token. Leave its listeners intact.
      await Promise.all(paths.map(path => socialRef(path).transaction(cur => cur && cur !== token ? undefined : null)));
    }
    return true;
  }

  window.NeonNet = {
    socialProfile, findPlayer, watchFriends, friendAction,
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
    joinSquad, squadCode, configureSquad, readySquad, startSquad, squadLoaded, squadResult,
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
