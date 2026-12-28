/* Droid Tycoon cloud sync (the hub page only).
   Optional: with no sign-in this file does nothing and makes no network calls.
   Signed in (Google or Discord through Supabase), it keeps one saved copy per player and shares it between devices.
   Plain web requests, no library. The two values below are public by design: what each player can see is limited by the
   row-level rules on the table (see TECHNICAL-NOTES.md).
   What is shared: every saved item that starts with tycoon. / pathGuide. / baseMap. / sandcrawler. / cantinaTraders., except the ones in SKIP
   (this device's screen setup: tab order, hidden bars, Layout, tool card arrangement). The newest change of each item wins. */
(function(W){
"use strict";
var CFG = W.TY_SYNC_CFG || {url: "https://wczinjzizjmyftgkuifr.supabase.co", key: "sb_publishable_0ri7GC0GvyO9bPka5Nv2SA_f-2b85tZ"};
var SK = "tycoon.sync.v1";
var SKIP = {"droidHub.v1": 1, "tycoon.layout.v1": 1, "tycoon.tools.layout.v1": 1, "tycoon.tips.v1": 1, "tycoon.theme.v1": 1, "tycoon.derived.v1": 1};
SKIP[SK] = 1;
var MAXB = 3000000;   /* one saved copy may not pass about 3 MB */
var S = {access: "", refresh: "", exp: 0, uid: "", name: "", provider: "", seen: {}, last: 0};
try { var o = JSON.parse(localStorage.getItem(SK)); if (o && typeof o === "object") Object.keys(S).forEach(function(k){ if (o[k] != null) S[k] = o[k]; }); } catch (e) {}
var busy = false, err = "", conflict = null, listeners = [], pushTimer = 0, hiddenAt = 0, note = "";

function save(){ try { localStorage.setItem(SK, JSON.stringify(S)); } catch (e) {} }
function emit(){ listeners.forEach(function(f){ try { f(); } catch (e) {} }); }
function hash(s){ var h = 5381, i = s.length; while (i) h = (h * 33) ^ s.charCodeAt(--i); return s.length + ":" + (h >>> 0); }
function syncable(k){ return !SKIP[k] && /^(tycoon\.|pathGuide\.|baseMap\.|sandcrawler\.|cantinaTraders\.)/.test(k); }
function localKeys(){ var out = []; for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (syncable(k)) out.push(k); } return out; }
function jwt(t){ try { return JSON.parse(atob(t.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))); } catch (e) { return {}; } }

/* note which saved items changed on this device, and when (the newest change wins) */
function scan(){
  var changed = false, now = Date.now();
  localKeys().forEach(function(k){
    var v = localStorage.getItem(k); if (v == null) return;
    var h = hash(v), e = S.seen[k];
    if (!e) { S.seen[k] = {h: h, t: S.last ? now : 0}; if (S.last) changed = true; }
    else if (e.h !== h) { e.h = h; e.t = now; changed = true; }
  });
  if (changed) save();
  return changed;
}

function req(method, path, body, extra){
  var h = {apikey: CFG.key}; if (S.access) h.Authorization = "Bearer " + S.access;
  if (body !== undefined) h["Content-Type"] = "application/json";
  if (extra) Object.keys(extra).forEach(function(k){ h[k] = extra[k]; });
  return fetch(CFG.url + path, {method: method, headers: h, body: body === undefined ? undefined : JSON.stringify(body)}).then(function(r){
    return r.text().then(function(t){ var j = null; try { j = t ? JSON.parse(t) : null; } catch (e) {} return {ok: r.ok, status: r.status, json: j}; });
  });
}
function setTokens(j){
  var p = jwt(j.access_token);
  if (S.uid && p.sub && p.sub !== S.uid) { S.last = 0; S.seen = {}; S.name = ""; S.provider = ""; }   /* a different account on this device: first-time rules again */
  S.access = j.access_token; S.refresh = j.refresh_token || S.refresh;
  S.exp = j.expires_at ? +j.expires_at * 1000 : (p.exp ? p.exp * 1000 : Date.now() + 3600000);
  S.uid = p.sub || S.uid; save();
}
function refresh(){
  return fetch(CFG.url + "/auth/v1/token?grant_type=refresh_token", {method: "POST", headers: {apikey: CFG.key, "Content-Type": "application/json"}, body: JSON.stringify({refresh_token: S.refresh})})
    .then(function(r){ return r.json().then(function(j){ return {ok: r.ok, j: j}; }); })
    .then(function(x){ if (!x.ok || !x.j || !x.j.access_token) throw new Error("expired"); setTokens(x.j); });
}
function ensure(){ if (!S.refresh) return Promise.reject(new Error("expired")); return S.exp - Date.now() > 60000 ? Promise.resolve() : refresh(); }
function profile(){
  return req("GET", "/auth/v1/user").then(function(r){
    if (!r.ok || !r.json) return;
    var md = r.json.user_metadata || {}, cc = md.custom_claims || {};
    S.name = String(cc.global_name || md.full_name || md.name || md.user_name || "").slice(0, 40);
    S.provider = String((r.json.app_metadata && r.json.app_metadata.provider) || "").slice(0, 20); save();
  }).catch(function(){});
}
/* coming back from Google or Discord: the address carries the sign-in */
function fromHash(){
  var h = location.hash || "";
  if (h.indexOf("access_token=") < 0 && h.indexOf("error") < 0) return Promise.resolve(false);
  var q = {}; h.replace(/^#/, "").split("&").forEach(function(p){ var i = p.indexOf("="); if (i > 0) { try { q[decodeURIComponent(p.slice(0, i))] = decodeURIComponent(p.slice(i + 1).replace(/\+/g, " ")); } catch (e) {} } });
  try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
  if (q.error) { err = q.error_description || q.error; emit(); return Promise.resolve(false); }
  if (!q.access_token) return Promise.resolve(false);
  setTokens(q); return profile().then(function(){ return true; });
}

function applyKey(k, c, applied){ try { localStorage.setItem(k, c.v); } catch (e) { return; } S.seen[k] = {h: hash(c.v), t: c.t || 0}; applied.push(k); }

/* mode: undefined = newest change per item; "cloud" = take the cloud copy; "device" = take this device's copy */
function sync(mode){
  if (!S.refresh) return Promise.resolve({ok: false});
  if (busy) return Promise.resolve({busy: true});
  busy = true; err = ""; emit();
  return ensure().then(function(){ return req("GET", "/rest/v1/saves?select=data,updated_at&user_id=eq." + encodeURIComponent(S.uid)); })
  .then(function(r){
    if (r.status === 401) throw new Error("expired");
    if (!r.ok) throw new Error("cloud " + r.status);
    var row = r.json && r.json[0], cloud = (row && row.data && row.data.keys) || {}, now = Date.now(), applied = [], push = {};
    scan();
    var keys = localKeys();
    if (!S.last && !mode && row) {   /* first time on this device and both sides hold different data: the player chooses */
      var clash = keys.some(function(k){ var c = cloud[k]; return c && c.v !== localStorage.getItem(k); });
      if (clash) { conflict = {cloudAt: row.updated_at}; return {conflict: true}; }
    }
    var all = {}; keys.forEach(function(k){ all[k] = 1; }); Object.keys(cloud).forEach(function(k){ if (syncable(k)) all[k] = 1; });
    Object.keys(all).forEach(function(k){
      var lv = localStorage.getItem(k), c = cloud[k], e = S.seen[k] || {h: "", t: 0};
      if (lv == null && c) { applyKey(k, c, applied); return; }
      if (lv != null && !c) { push[k] = {v: lv, t: e.t || now}; S.seen[k] = {h: hash(lv), t: push[k].t}; return; }
      if (lv === c.v) { S.seen[k] = {h: hash(lv), t: c.t || e.t || 0}; return; }
      var winner = mode === "cloud" ? "c" : mode === "device" ? "d" : ((e.t || 0) > (c.t || 0) ? "d" : "c");
      if (winner === "d") { push[k] = {v: lv, t: mode === "device" ? now : (e.t || now)}; S.seen[k] = {h: hash(lv), t: push[k].t}; }
      else applyKey(k, c, applied);
    });
    var done = function(){ conflict = null; S.last = Date.now(); save(); return {ok: true, applied: applied.length > 0}; };
    if (!Object.keys(push).length) return done();
    var merged = {}; Object.keys(cloud).forEach(function(k){ merged[k] = cloud[k]; }); Object.keys(push).forEach(function(k){ merged[k] = push[k]; });
    var body = {user_id: S.uid, data: {v: 1, keys: merged}, updated_at: new Date().toISOString()};
    if (JSON.stringify(body).length > MAXB) throw new Error("too big");
    return req("POST", "/rest/v1/saves?on_conflict=user_id", body, {Prefer: "resolution=merge-duplicates,return=minimal"}).then(function(w){
      if (w.status === 401) throw new Error("expired");
      if (!w.ok) throw new Error("cloud " + w.status);
      return done();
    });
  })
  .catch(function(e){
    var m = String(e && e.message || e);
    if (m === "expired") { signedOut(); err = "Your sign-in ran out. Sign in again."; }
    else if (m === "too big") err = "Your saved data is too big to sync.";
    else err = "Could not reach the cloud. It will try again.";
    return {ok: false};
  })
  .then(function(res){ busy = false; emit(); return res; });
}
function signedOut(){ S.access = ""; S.refresh = ""; S.exp = 0; S.uid = ""; S.name = ""; S.provider = ""; S.last = 0; S.seen = {}; conflict = null; save(); }

/* a copy was brought in from the cloud: reload so every page reads it (once, never in a loop) */
function reloadSoon(){
  var t = 0; try { t = +sessionStorage.getItem("tycoon.sync.rl") || 0; sessionStorage.setItem("tycoon.sync.rl", String(Date.now())); } catch (e) {}
  if (Date.now() - t < 15000) return;
  setTimeout(function(){ location.reload(); }, 600);
}
function tick(){
  if (!S.refresh || busy || conflict) return;
  if (scan()) { clearTimeout(pushTimer); pushTimer = setTimeout(function(){ sync().then(function(r){ if (r && r.applied) { note = "Newer data from another device was loaded. Refresh to see it."; emit(); } }); }, 5000); }
}
var started = false;
function start(){
  if (started || !S.refresh) return; started = true;
  setInterval(tick, 3000);
  W.addEventListener("storage", function(e){ if (e.key && syncable(e.key)) tick(); });
  document.addEventListener("visibilitychange", function(){
    if (document.hidden) { hiddenAt = Date.now(); return; }
    if (hiddenAt && Date.now() - hiddenAt > 120000) { hiddenAt = 0; sync().then(function(r){ if (r && r.applied) reloadSoon(); }); }
  });
  W.addEventListener("pagehide", function(){ try { if (S.refresh && S.exp - Date.now() > 5000 && scan()) { var o2 = {}; localKeys().forEach(function(k){ o2[k] = {v: localStorage.getItem(k), t: (S.seen[k] || {}).t || Date.now()}; }); /* best effort, merged on the next visit anyway */ } } catch (e) {} });
}

W.TYSync = {
  configured: !!(CFG.url && CFG.key),
  on: function(f){ listeners.push(f); },
  state: function(){ return {signedIn: !!S.refresh, name: S.name, provider: S.provider, last: S.last, busy: busy, err: err, conflict: conflict, note: note}; },
  signIn: function(provider){ if (W.TY_SYNC_PREVIEW) { err = "This is the preview, so sign-in is switched off here. It works on the live site."; emit(); return; } var to = location.origin + location.pathname; location.href = CFG.url + "/auth/v1/authorize?provider=" + encodeURIComponent(provider) + "&redirect_to=" + encodeURIComponent(to); },
  signOut: function(){
    var done = function(){ signedOut(); err = ""; note = ""; emit(); };
    if (!S.access) { done(); return Promise.resolve(); }
    return req("POST", "/auth/v1/logout").catch(function(){}).then(done);
  },
  syncNow: function(){ note = ""; return sync().then(function(r){ if (r && r.applied) reloadSoon(); return r; }); },
  resolve: function(mode){ return sync(mode).then(function(r){ if (r && r.applied) reloadSoon(); return r; }); },
  /* removes the saved copy and, when the one-line database function exists, the sign-in record too */
  deleteAll: function(){
    return ensure().then(function(){ return req("POST", "/rest/v1/rpc/delete_my_account", {}); }).then(function(r){
      if (r.ok) return "account";
      return req("DELETE", "/rest/v1/saves?user_id=eq." + encodeURIComponent(S.uid)).then(function(d){ return d.ok ? "data" : ""; });
    }).then(function(how){ if (how) { signedOut(); note = ""; emit(); } return how; }).catch(function(){ return ""; });
  },
  init: function(){
    fromHash().then(function(got){
      emit();
      if (!S.refresh) return;
      start();
      return sync().then(function(r){ if (r && r.applied && !got) reloadSoon(); else if (r && r.applied && got) reloadSoon(); });
    });
  }
};
})(window);
