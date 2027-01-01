/* Shared helpers for every page: the two fusion flasks, the recipe tooltip and the Kyber activation state.
   Fusion icon (was the green flask) = this droid is an INGREDIENT in a Fusion Recipe.
   Red fusion icon (was the red flask) = this droid IS a finished Fusion Recipe droid (made by fusion).
   Kyber state  = saved in localStorage "tycoon.kyber.v1" as {droidName: colorIndex}; no entry means inactive. */
(function(){
var W = window, TY = W.TY = {};
/* Where the images are, as a full address worked out from where THIS file is (js/ty_shared.js -> ../images/). A hover card made inside a tab is shown by the hub, so a short "../images/" would be read from the hub's folder and miss. The hub still sets its own below. */
TY.imgBase = (function(){ try { var cs = document.currentScript; if (cs && cs.src) return new URL("../images/", cs.src).href; } catch (e) {} return ""; })();
TY.KY_KEY = "tycoon.kyber.v1";
/* Pop-up window color. Frame only (border + glow): never used for variant, rarity, class or Kyber badges, and the swatches sit in hue gaps those colors leave open. */
TY.THEME_KEY = "tycoon.theme.v1";
/* The pop-up frame colors. The list lives in data/colors.js (window.TY_COLORS_CSV: Name, Code, Group, Default, Tags); every page loads that file before this one.
   If it is missing, the small backup below keeps everything working. Each entry: [id, name, code, group, tags]. */
var POPS_BACKUP = [["Star Wars Yellow", "#ffe81f", "Classics", "yes", "Classic"], ["Luke Skywalker Green", "#22c55e", "Classics", "", "Jedi;Light Side"], ["Obi-Wan Blue", "#2563eb", "Classics", "", "Jedi;Light Side"], ["Darth Vader Red", "#ef2b2d", "Classics", "", "Sith;Dark Side"]];
TY.POPS = []; TY.POP_DEFAULT = "star-wars-yellow";
function popSlug(s){ return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
function popBuild(rows){
  var out = [], seen = {}, def = null;
  rows.forEach(function(r){ var nm = String(r[0] || "").trim(), cd = TY.hexParse(r[1]), gp = String(r[2] || "").trim() || "Colors", id = popSlug(nm); if (!nm || !cd || !id || seen[id]) return; seen[id] = 1; out.push([id, nm, cd, gp, String(r[4] || "").trim()]); if (!def && /^(yes|y|true|1|default)$/i.test(String(r[3] || "").trim())) def = id; });
  return out.length ? {list: out, def: def || out[0][0]} : null;
}
function csvRows(text){ var rows = [], row = [], f = "", q = false; text = String(text).replace(/^\uFEFF/, "");
  for (var i = 0; i < text.length; i++){ var c = text[i];
    if (q){ if (c === '"' && text[i + 1] === '"'){ f += '"'; i++; } else if (c === '"') q = false; else f += c; }
    else if (c === '"') q = true; else if (c === ","){ row.push(f); f = ""; } else if (c === "\n" || c === "\r"){ if (c === "\r" && text[i + 1] === "\n") i++; row.push(f); f = ""; if (row.join("").trim()) rows.push(row); row = []; } else f += c; }
  row.push(f); if (row.join("").trim()) rows.push(row); return rows; }
TY.popLoad = function(rows){ var b = popBuild(rows); if (!b) return false; TY.POPS = b.list; TY.POP_DEFAULT = b.def; return true; };
TY.hexParse = function(t){ t = String(t || "").trim().replace(/^#/, ""); if (/^[0-9a-f]{3}$/i.test(t)) t = t.replace(/(.)/g, "$1$1"); return /^[0-9a-f]{6}$/i.test(t) ? "#" + t.toLowerCase() : null; };
if (!(window.TY_COLORS_CSV && (function(){ var rr = csvRows(window.TY_COLORS_CSV); rr.shift(); return TY.popLoad(rr); })())) TY.popLoad(POPS_BACKUP);
TY.RESERVED = [["Gold", "#f0b429"], ["Diamond", "#4dd8f0"], ["Beskar", "#aab4c0"], ["Galactic", "#6d7cff"], ["Stellar", "#c77dff"], ["Rare", "#2bb3f0"], ["Epic", "#b88cff"], ["Legendary", "#f0a02b"], ["Mythic", "#ff6b8a"], ["Iconic", "#ffd84a"], ["Worker", "#4cd07d"], ["Battle", "#ff5a5a"], ["Astromech", "#a46bff"], ["Protocol", "#c9a227"]];
/* colors saved before the lightsaber list keep working */
TY.POP_OLD = {"kyber-variant": "kyber-inactive", sky: "jedi-blue", jedi: "jedi-blue", silver: "ahsoka-white", teal: "ilum-cyan", lime: "yoda-green", magenta: "kyber-magenta", sand: "ahsoka-white", yoda: "yoda-green", mace: "mace-purple", temple: "temple-yellow", ahsoka: "ahsoka-white", ilum: "ilum-cyan", hrepublic: "high-republic-indigo", kyber: "kyber-magenta", sith: "sith-red", vader: "vader-crimson", inquisitor: "inquisitor-scarlet", kylo: "kylo-flame-red", baylan: "baylan-orange"};
/* "a8a83a", "#a8a83a" or "#ab3" -> "#a8a83a" (or null) */
TY.hexParse = function(t){ t = String(t || "").trim().replace(/^#/, ""); if (/^[0-9a-f]{3}$/i.test(t)) t = t.replace(/(.)/g, "$1$1"); return /^[0-9a-f]{6}$/i.test(t) ? "#" + t.toLowerCase() : null; };
function rgbOf(h){ var n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
function hexOf(c){ return "#" + c.map(function(x){ return ("0" + Math.round(x).toString(16)).slice(-2); }).join(""); }
/* too dark to see against the dark site: lighten it until the frame is clearly visible */
TY.popFix = function(h){ var c = rgbOf(h), lum = function(c){ return (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]) / 255; }, n = 0; while (lum(c) < 0.42 && n++ < 30) c = c.map(function(x){ return x + (255 - x) * 0.12; }); return hexOf(c); };
TY.popNear = function(h){ var c = rgbOf(h), best = null, bd = 1e9; TY.RESERVED.forEach(function(r){ var q = rgbOf(r[1]), d = Math.sqrt(Math.pow(c[0] - q[0], 2) + Math.pow(c[1] - q[1], 2) + Math.pow(c[2] - q[2], 2)); if (d < bd) { bd = d; best = r[0]; } }); return bd < 70 ? best : null; };
TY.themeAll = function(){ try { return JSON.parse(localStorage.getItem(TY.THEME_KEY)) || {}; } catch (e) { return {}; } };
TY.popCustom = function(){ return TY.hexParse(TY.themeAll().custom); };
TY.popGet = function(){ var o = TY.themeAll(), id = TY.POP_OLD[o.pop] || o.pop || TY.POP_DEFAULT; if (id === "custom" && TY.popCustom()) return "custom"; return TY.POPS.some(function(p){ return p[0] === id; }) ? id : TY.POP_DEFAULT; };
TY.popSet = function(id, custom){ var o = TY.themeAll(); o.pop = id; if (custom) o.custom = custom; try { localStorage.setItem(TY.THEME_KEY, JSON.stringify(o)); } catch (e) {} TY.popApply(); };
TY.popColor = function(){ var id = TY.popGet(); return id === "custom" ? TY.popFix(TY.popCustom()) : TY.POPS.filter(function(p){ return p[0] === id; })[0][2]; };
/* how large the floating map window is drawn: 1, 1.25 (default) or 1.5 */
TY.popSize = function(){ var z = +TY.themeAll().size; return (z === 1 || z === 1.25 || z === 1.5) ? z : 1.25; };
TY.popSizeSet = function(z){ var o = TY.themeAll(); o.size = z; try { localStorage.setItem(TY.THEME_KEY, JSON.stringify(o)); } catch (e) {} };
TY.popApply = function(){
  var c = TY.popColor(), n = parseInt(c.slice(1), 16), r = document.documentElement.style;
  r.setProperty("--pop", c); r.setProperty("--popg", "rgba(" + (n >> 16) + "," + ((n >> 8) & 255) + "," + (n & 255) + ",.6)");
};
TY.popApply(); window.addEventListener("storage", function(e){ if (e.key === TY.THEME_KEY) TY.popApply(); });

function ls(k){ try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
function mk(tag, cls, txt){ var e = document.createElement(tag); if (cls) e.className = cls; if (txt !== undefined) e.textContent = txt; return e; }
TY.mk = mk;

/* ---- styles (injected once) ---- */
var css = ".ty-fl{display:inline-flex;align-items:center;justify-content:center;width:22px;height:20px;border-radius:6px;border:1.5px solid var(--b);background:var(--g);cursor:pointer;flex:none;vertical-align:middle;margin-left:3px;padding:0;position:relative;touch-action:manipulation}" +
".ty-fl svg{width:14px;height:14px;display:block}.ty-fl img{width:16px;height:16px;aspect-ratio:1;display:block}.ty-fl.on{outline:2px solid var(--b)}" +
".ty-fl.ty-g{--b:#1f7a63;--g:#0b2822}.ty-fl.ty-r{--b:#a8333f;--g:#2a1015}.ty-loc{display:inline-flex;align-items:center;gap:2px;cursor:help}.ty-loc svg{width:11px;height:11px;flex:none}.ty-fl.ty-k{--b:#6d4fc2;--g:#1d1236;font-size:12px;line-height:1;cursor:help}.ty-fl.ty-k svg{width:18px;height:18px}.ty-fl.ty-koff{--b:#a8333f;--g:#1a0709}.ty-off{display:inline-flex;align-items:center;gap:3px;padding:0 6px;border:1.5px solid #a8333f;border-radius:5px;background:#1a0709;color:#ff6b6b;font-weight:800;letter-spacing:.04em;font-size:.62rem;line-height:1.5;white-space:nowrap}.ty-off{padding:2px 4px}.ty-off svg{width:15px;height:15px}.ty-kn{display:inline-flex;align-items:center;gap:6px;height:26px;box-sizing:border-box;padding:0 7px 0 3px;border-radius:6px;border:1.5px solid;font-weight:800;font-size:.8rem;line-height:1;white-space:nowrap;cursor:help;vertical-align:middle}.ty-kn .d{display:inline-flex;align-items:center;gap:4px;height:19px;padding:0 4px;font-size:.9rem;border-radius:4px;background:#1a0709;border:1px solid #a8333f;color:#fff;font-weight:700}.ty-kn svg{width:16px;height:16px}.ty-kn img{width:auto;height:14px}.ty-kn .ty-in{margin:0}.ty-kn.big{height:28px;font-size:.9rem}.ty-kn.cp{height:22px;gap:2px;padding:0 3px 0 2px;font-size:.72rem;border-width:1.5px}.ty-kn.cp .d{height:15px;padding:0 2px}.ty-kn.cp svg{width:12px;height:12px}.ty-kn.cp img{height:11px}" +
".ty-fl .ty-n{position:absolute;top:-6px;right:-5px;font-size:9px;font-weight:700;background:#0b0f18;border:1px solid #3ddc97;color:#3ddc97;border-radius:6px;padding:0 3px;line-height:1.3}" +
"#ty-tip{position:fixed;z-index:9100;background:#0a1020;border:1px solid var(--tb,#1f7a63);border-radius:8px;padding:8px 11px;line-height:1.6;max-width:380px;font-size:12px;color:#e8eef8;box-shadow:0 10px 28px #000b}" +
"#ty-tip:has(.tip-wide){max-width:min(580px,calc(100vw - 12px))}" +
"#ty-tip[hidden]{display:none}#ty-tip h4{margin:0 0 2px;font-size:13px}#ty-tip .sub{color:#8b9ab5;margin-bottom:3px}" +
"#ty-tip .rec{margin-top:5px;padding-top:5px;border-top:1px solid #16314a}#ty-tip .rec:first-of-type{border-top:0;margin-top:2px;padding-top:0}" +
"#ty-tip .ing{display:flex;gap:6px;align-items:baseline}#ty-tip .st{width:14px;text-align:center;flex:none}" +
"#ty-tip .ty-c{display:inline-block;padding:0 7px;border-radius:8px;color:#071018;font-weight:700;font-size:.85em}#ty-tip .ty-r{font-weight:600}.ty-vr{display:flex;flex-wrap:wrap;gap:4px;align-items:center;margin:2px 0}.ty-vb.lower{opacity:.7}.ty-vb.arm{opacity:1;outline:2px dashed #fff;outline-offset:1px;font-weight:800}.ty-vr.nw{flex-wrap:nowrap;overflow-x:auto}.ty-vr.nw .ty-vb{flex:1 1 auto}.ty-vb{flex:none;min-height:28px;padding:0 8px;font-size:.72rem;font-weight:700;border:1px solid transparent;border-radius:6px;cursor:pointer;white-space:nowrap;font-family:inherit}.ty-vr .ty-vb{min-height:28px;padding:0 7px;font-size:.72rem;line-height:1.2}.ty-vr.big .ty-vb{min-height:44px;padding:0 1px;font-size:clamp(10px,2.6vw,12px)}.ty-kr button{min-height:28px;padding:0 8px;font-size:.72rem}.ty-vr.sm .ty-vb{font-size:.66rem;padding:0 4px}.ty-vr.xs .ty-vb{font-size:.6rem;padding:0 2px}.ty-vb.none{background:#0f1626;color:#e8eef8;border-color:#1f2c47}.ty-vb.cur{box-shadow:0 0 0 2px #2bb3f0}.ty-vb.sug{box-shadow:0 0 0 3px #2bb3f0}.ty-vb:disabled{opacity:.45;cursor:default}.ty-vr.big .ty-vb{flex:1 1 0;min-width:0;min-height:44px;padding:0 1px;font-size:clamp(10px,2.6vw,12px);border-radius:7px}#ty-tip .ty-ci{height:12px;width:auto;vertical-align:-2px}#ty-tip .ing.up{font-size:.9em;margin:-1px 0 2px}#ty-tip .ty-v{display:inline-block;padding:0 6px;border-radius:5px;font-size:.78em;font-weight:700;line-height:1.5}#ty-tip .ing .ty-loc{color:#e8a0aa;margin-left:4px}#ty-tip .locr .ty-loc{cursor:default}#ty-tip .ok{color:#3ddc97}#ty-tip .no{color:#ff8a8a}#ty-tip .cf{color:#f0c24a}#ty-tip .mu{color:#8b9ab5}" +
"#ty-tip .rule{margin-top:5px;padding-top:5px;border-top:1px solid #16314a;color:#8b9ab5;font-size:11.5px}" +
".ty-kb{display:inline-flex;align-items:center;gap:4px;padding:0 7px;border-radius:5px;font-weight:700;line-height:1.5;white-space:nowrap}" +
".ty-kb em{display:inline-flex;font-style:normal}.ty-kb em svg{width:13px;height:13px}.ty-kb i{width:8px;height:11px;background:currentColor;clip-path:polygon(50% 0,100% 35%,50% 100%,0 35%);display:inline-block}" +
".ty-kin svg{width:11px;height:11px;margin-right:3px}.ty-kin{background:repeating-linear-gradient(135deg,#1b2338 0 5px,#222c45 5px 10px);color:#aab4c0;border:1px dashed #5a6a8a}" +
".ty-kr{display:flex;flex-wrap:wrap;gap:4px;align-items:center;margin:4px 0}.ty-kri{height:16px;width:auto;vertical-align:-3px}.ty-kr .l{color:#8b9ab5;font-size:.72rem}" +
".ty-kr button{border:1px solid #1f2c47;background:#0f1626;color:#e8eef8;border-radius:6px;min-height:28px;padding:0 8px;font-size:.72rem;font-weight:700;cursor:pointer;white-space:nowrap}" +
".ty-kr button.cur{outline:2px solid #2bb3f0;font-weight:700}.ty-cry{display:inline-flex;align-items:center;gap:2px}.ty-cry img{height:13px;width:auto}"+
".ty-bi{position:relative;display:inline-flex;align-items:center;justify-content:center;flex:none;margin-right:9px;vertical-align:middle;line-height:1}.ty-bi>img,.ty-bi>span.g{display:block}.ty-bi>img{width:var(--bs,18px);height:var(--bs,18px);object-fit:contain}.ty-bi>.n{position:absolute;right:-9px;bottom:-5px;background:#0b1220;color:var(--bc,#00fc70);border:1.5px solid var(--bc,#00fc70);border-radius:9px;font-weight:800;font-size:calc(var(--bs,18px)*.5 + 2px);line-height:1;padding:1px 3px;white-space:nowrap;font-family:Inter,system-ui,sans-serif}.ty-bi.lg>.n{font-size:12px;padding:2px 4px;right:-10px;bottom:-6px}.ty-bi>span.g{font-size:var(--bs,18px)}.ty-bi.sep{margin-right:0;gap:4px}.ty-bi.sep>.n{position:static;min-width:18px;height:18px;box-sizing:border-box;border-radius:9px;display:inline-flex;align-items:center;justify-content:center;font-size:11px;padding:0 4px}.ty-cir{display:inline-flex;align-items:center;justify-content:center;min-width:18px;height:18px;box-sizing:border-box;border-radius:9px;border:1.5px solid #cfd6e4;padding:0 4px;font-size:.78rem;font-weight:800;color:#fff;margin-left:1px}.vb .ty-bi{margin-top:-2px;margin-bottom:2px}.vb .ty-bi>.n{bottom:-4px}"+
".ty-sp{display:inline-flex;align-items:center;gap:4px;padding:1px 6px 1px 3px;border-radius:999px;font-size:.72rem;font-weight:800;line-height:1.3;border:1px solid rgba(0,0,0,.35);vertical-align:middle}" +
"#ty-tip .ty-vp{display:inline-block;padding:1px 9px;border-radius:999px;font-size:.72rem;font-weight:800;line-height:1.3;border:1px solid rgba(0,0,0,.35)}" +
".ty-in{display:inline-flex!important;align-items:center;gap:3px;height:19px;box-sizing:border-box;padding:0 5px 0 3px;border:1.5px solid var(--bc,#00fc70);border-radius:6px;background:#0b1220;color:var(--bc,#00fc70);font-weight:800;font-size:.74rem;line-height:1;vertical-align:middle;white-space:nowrap;font-family:Inter,system-ui,sans-serif;margin:0 1px}.ty-in img{height:14px;width:auto;aspect-ratio:1;display:block}.ty-in.cry img{aspect-ratio:71/128}.ty-in b{display:inline!important;font-weight:800}.ty-in.rb img{width:14px}.ty-in .g{display:inline-flex;align-items:center;font-size:12px;line-height:1}.ty-in.gl{gap:3px;padding:0 5px 0 3px}"+
".ty-cft{width:auto;height:15px;display:block;pointer-events:none;object-fit:contain}"+
".ty-loc{line-height:1;height:20px;box-sizing:border-box;padding:0 6px 0 4px;gap:3px;border:1.5px solid #6f7a93;border-radius:6px;background:#1a2133;color:#d3dae8;font-size:.76rem;font-weight:700}.ty-loc svg{width:13px;height:13px}.ty-loc.ty-no{border-style:dashed;border-color:#b8c2d8;padding:0 5px;background:#0b1220}.ty-loc.ty-una{border:1.5px solid #f0a02b!important;border-style:solid!important;background:#5b6b8c!important;padding:0 3px!important;border-radius:6px;width:auto;height:23px;box-sizing:border-box;display:inline-flex;align-items:center;position:relative;vertical-align:middle;flex:none}.ty-loc.ty-una img{height:100%;width:auto;display:block;pointer-events:none}.ti .ty-loc.ty-una{height:22px}";
function injectCss(){ if (document.getElementById("ty-css")) return; var s = mk("style"); s.id = "ty-css"; s.textContent = css; (document.head || document.documentElement).appendChild(s); }
injectCss();

/* ---- the two flasks ---- */
function flaskSvg(fill){
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.1 14h11.8l2.7 5.1a2 2 0 0 1-1.8 2.9H5.2a2 2 0 0 1-1.8-2.9z" fill="' + fill + '"/><circle cx="10" cy="17.5" r="1" fill="#e8eef8"/><circle cx="14" cy="16" r=".8" fill="#e8eef8"/><path d="M9 2h6v6.5l5.6 10.6a2 2 0 0 1-1.8 2.9H5.2a2 2 0 0 1-1.8-2.9L9 8.5z" fill="#0f1626" fill-opacity=".4" stroke="#e8eef8" stroke-width="1.6" stroke-linejoin="round"/><path d="M7.8 2h8.4" stroke="#e8eef8" stroke-width="1.6" stroke-linecap="round"/></svg>';
}
TY.recipes = function(){ return (W.FUSION_DATA && W.FUSION_DATA.recipes) || []; };
TY.madeBy = function(d){ var L = TY.recipes(); for (var i = 0; i < L.length; i++) if (L[i].name === d) return L[i]; return null; };
TY.usedIn = function(d){ return TY.recipes().filter(function(r){ return r.parts.indexOf(d) > -1; }); };
/* the fused droids THIS path needs itself (written by the Path Guide); with no saved data every recipe counts. A recipe the path does not need is never suggested as something to craft. */
/* Fusion Recipes the user chose to track even though the path does not need them: {name:1} */
TY.TRACK_KEY = "tycoon.fusiontrack.v1";
TY.trackAll = function(){ return ls(TY.TRACK_KEY) || {}; };
TY.trackSet = function(name, on){ var o = TY.trackAll(); if (on) o[name] = 1; else delete o[name]; try { localStorage.setItem(TY.TRACK_KEY, JSON.stringify(o)); } catch (e) {} };
TY.ownRecipe = function(name){ var f = ls("tycoon.derived.v1"), o = f && f.fus && f.fus.own; return o ? !!o[name] : true; };
TY.pathUsed = function(d){ return TY.usedIn(d).filter(function(r){ return TY.ownRecipe(r.name); }); };

/* kind "r" = finished fusion droid (red), "g" = ingredient (green). Returns a span, or null when the droid has no recipe of that kind. */
/* a small square status icon that looks like the flasks (used for Kyber inactive / re-roll) */
TY.icon = function(glyph, title){ var b = mk("span", "ty-fl ty-k", glyph); b.title = title; b.setAttribute("aria-label", title); return b; };
/* Kyber state icons, drawn as a crystal: state "inactive" = grey dashed crystal with a slash, "low" = a crystal in the active color with a re-roll arrow */
var GEM = "M12 2.5 19 9.2 12 21.5 5 9.2Z";
/* the game's red power symbol for an inactive Kyber droid */
var POWER = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.2 6.6a7.6 7.6 0 1 0 9.6 0" fill="none" stroke="#ff4d4d" stroke-width="2.4" stroke-linecap="round"/><path d="M12 2.8v8" stroke="#ff4d4d" stroke-width="2.4" stroke-linecap="round"/></svg>';
TY.kyOff = function(title){ var b = mk("span", "ty-off"); b.innerHTML = POWER; b.title = title || "Inactive: counts only up to Stellar until you activate it"; b.style.cursor = "help"; b.setAttribute("aria-label", "Inactive"); return b; };
/* an inactive Kyber droid that a path still needs: the box takes the color it must reach; red power icon, crystals to activate, then the word Kyber.
   A rolled color covers every lower one (roll Blue and a Green need is met; a Yellow need after a Green roll means re-roll). kc overrides the need color. */
TY.kyNeedTag = function(d, kc, extra, compact){
  var P = W.PATHS_DATA, C = W.CHIPS_DATA, g = ls("tycoon.game.v1") || {}, rb = +g.rb || 0, pp = (P && P.paths && P.paths[TY.path()]) || {}, best = -1, bestR = 0, rar = "", cols = (P && P.kyberColors) || [];
  for (var r = rb + 1; r <= TY.maxRb(); r++) { var L = pp[r] || []; for (var i = 0; i < L.length; i++) if (L[i].droid === d && L[i].variant === "Kyber") { rar = L[i].rarity || rar; var c = L[i].kcolor ? cols.indexOf(L[i].kcolor) : -1; if (c > best) { best = c; bestR = r; } } }
  var need = (kc !== undefined && kc !== null && kc >= 0) ? kc : best, n = (C && C.kyberCrystals && rar) ? (C.kyberCrystals[rar] || 0) : 0;
  var cs = need >= 0 ? TY.kyStyle(need) : ["#f1efe8", "#2c2c2a"], b = mk("span", "ty-kn"), dd = mk("span", "d");
  b.style.background = cs[0]; b.style.color = cs[1]; b.style.borderColor = cs[0];
  dd.innerHTML = POWER; dd.title = "Inactive";
  b.appendChild(dd); if (n) b.appendChild(TY.iconNum("cry", n, "Cost to activate: " + n + " Kyber crystals")); if (compact) b.classList.add("cp"); else b.appendChild(document.createTextNode("Kyber"));
  b.title = "Inactive: counts only up to Stellar until activated" + (need >= 0 ? "\nNeeds " + TY.kyPlus(need) + (bestR && kc === undefined ? " for Rebirth " + bestR : "") + "\nA higher color you roll covers a lower need" : "") + (n ? "\nCost to activate: " + n + " Kyber crystals" : "") + (extra ? "\n" + extra : "");
  b.setAttribute("aria-label", "Inactive Kyber"); return b;
};
TY.kySvg = function(state, ci){
  if (state === "inactive") return POWER;
  var c = TY.kyStyle(ci)[0];
  /* re-roll: the usual two circling arrows with the crystal (in the active color) inside */
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.07 8.75A9.5 9.5 0 0 1 18.1 4.72M20.93 15.25A9.5 9.5 0 0 1 5.89 19.28" fill="none" stroke="#f0c24a" stroke-width="2.5" stroke-linecap="round"/><path d="M20.55 6.78 16.56 6.56 19.64 2.88ZM3.44 17.22 7.43 17.44 4.35 21.12Z" fill="#f0c24a"/><path d="' + GEM + '" transform="translate(5.1 5.1) scale(.58)" fill="' + c + '" stroke="#0a1020" stroke-width="1.6" stroke-linejoin="round"/></svg>';
};
/* where a droid sits: "WS1" -> "Workers - Station 1". TY.loc() draws a pin and the code, with the full place on hover. */
TY.locName = function(c){
  var m, A = {W:"Workers", A:"Astromech", B:"Battle"};
  if ((m = /^([WAB])S(\d+)$/.exec(c))) return A[m[1]] + " - Station " + m[2];
  if ((m = /^CS(\d+)$/.exec(c))) return "Workers - Chip Station " + m[1];
  if ((m = /^([WAB])H(\d+)$/.exec(c))) return A[m[1]] + " - Holder " + m[2];
  if ((m = /^([WAB])CT$/.exec(c))) return A[m[1]] + " - Craft Table";
  if ((m = /^([WAB])PC$/.exec(c))) return A[m[1]] + " - Protocol Craft Table";
  if ((m = /^([WAB])PB$/.exec(c))) return A[m[1]] + " - Protocol Base";
  if ((m = /^FB(\d+)$/.exec(c))) return "Fusion - Box " + m[1];
  if ((m = /^FC(\d+)$/.exec(c))) return "Fusion - Table slot " + m[1];
  if ((m = /^CP(\d+)$/.exec(c))) return "Companion " + m[1];
  if ((m = /^L(\d)-(\d+)$/.exec(c))) return "Lounge " + m[1] + " - Station " + m[2];
  return c;
};
var PIN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22.5s7.2-6.4 7.2-12.3a7.2 7.2 0 1 0-14.4 0c0 5.9 7.2 12.3 7.2 12.3Z" fill="#e0556a"/><circle cx="12" cy="10" r="2.7" fill="#0a1020"/></svg>';
var PINOFF = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22.5s7.2-6.4 7.2-12.3a7.2 7.2 0 1 0-14.4 0c0 5.9 7.2 12.3 7.2 12.3Z" fill="none" stroke="#d3dae8" stroke-width="2" stroke-dasharray="3 2.4"/><path d="M5 5l14 14" stroke="#ff6b81" stroke-width="2.6" stroke-linecap="round"/></svg>';
/* a droid that is not on the Base Map yet: a pin with a slash */
/* the Jawa icon: a droid you do not own yet. Give it the droid name (d) and it is a button, as at the Sandcrawler: tap it when you have acquired the droid and pick the variant. o: {sug, done} */
TY.notOwned = function(d, o){
  var i = mk("img", "ty-own"); i.src = (TY.imgBase || "../images/") + "buy_jawa-128.png"; i.alt = "Buy"; i.title = TY.isIconic(d) ? "Not owned yet.\nBuy it at the Nova Shop (Loadlifter, Reclaim Iconic Droids station) for 1M credits: tap when you have bought it." : "Not owned yet.\nTalk to the Jawa: tap when you have bought this blueprint.";
  if (d) { o = o || {}; i.style.cursor = "pointer"; i.setAttribute("role", "button"); i.tabIndex = 0;
    i.addEventListener("click", function(e){ e.stopPropagation(); e.preventDefault(); var rc = null; try { rc = i.getBoundingClientRect(); } catch (x) {}   /* measured BEFORE a hover card around it closes, so the window opens next to the icon */ if (TY.tipHide) TY.tipHide(); TY.acquirePick(d, i, {sug: o.sug === undefined ? 0 : o.sug, done: o.done, rect: rc, path: o.path}); });
    i.addEventListener("keydown", function(e){ if (e.key === "Enter" || e.key === " ") { e.preventDefault(); i.click(); } }); }
  return i; };
/* floor blueprints: the game keeps only so many bought blueprints on the floor (first in, first to vanish). Every blueprint without a station counts. */
TY.FLOOR_KEY = "tycoon.floor.v1";
TY.floorCfg = function(){ var c = {}; try { c = JSON.parse(localStorage.getItem(TY.FLOOR_KEY)) || {}; } catch (e) {} var l = parseInt(c.limit, 10), w = parseInt(c.warn, 10); var x = parseInt(c.extra, 10); return {limit: l > 0 ? l : 20, warn: w >= 0 ? w : 5, extra: x > 0 ? x : 0}; };
TY.floorSet = function(limit, warn, extra){ var c = TY.floorCfg(); if (extra === undefined) extra = c.extra; try { localStorage.setItem(TY.FLOOR_KEY, JSON.stringify({limit: Math.max(1, Math.min(99, limit)), warn: Math.max(0, Math.min(99, warn)), extra: Math.max(0, Math.min(99, extra))})); } catch (e) {} };
TY.floorCount = function(){
  var n = 0; try { var b = (JSON.parse(localStorage.getItem("sandcrawler.v1")) || {}).bought || {}; Object.keys(b).forEach(function(P){ Object.keys(b[P] || {}).forEach(function(d){ var a = b[P][d]; n += Array.isArray(a) ? a.length : 1; }); }); } catch (e) {}
  try { var o = (JSON.parse(localStorage.getItem("pathGuide.v1")) || {}).owned || {}; n += Object.keys(o).length; } catch (e) {}
  return n + TY.floorCfg().extra; /* plus the blueprints the player holds that this app cannot see */
};
/* level 0 = fine, 1 = getting close (warn threshold reached), 2 = at or over the limit (the oldest blueprint is about to vanish) */
TY.floorState = function(){ var c = TY.floorCfg(), n = TY.floorCount(), left = c.limit - n; return {n: n, limit: c.limit, warn: c.warn, left: left, level: left <= 0 ? 2 : (left <= c.warn ? 1 : 0)}; };
TY.floorTitle = function(f){ return "Blueprints on the floor: " + f.n + " of " + f.limit + ".\nEvery blueprint without a station counts" + (TY.floorCfg().extra ? ", plus the " + TY.floorCfg().extra + " you added by hand." : ".") + (f.left < 0 ? "\nOver the limit: the game has already dropped the oldest one(s)." : f.left === 0 ? "\nAt the limit: acquiring another makes the oldest one disappear." : f.level === 1 ? "\n" + f.left + " left before the limit." : ""); };
/* the one "unassigned" icon: you own the blueprint (bought, however you got it) but it has no location yet. Same size and slot as a station pin. */
TY.unassigned = function(){ var b = mk("span", "ty-loc ty-no ty-una"), i = mk("img"); i.src = (TY.imgBase || "../images/") + "unassigned_blueprint-128.png"; i.alt = "Unassigned"; b.appendChild(i); b.title = "Unassigned: you have it, but it has no location yet."; return b; };
TY.noLoc = TY.unassigned;
TY.loc = function(code, prefix){ var b = mk("span", "ty-loc"); b.innerHTML = PIN; b.appendChild(document.createTextNode(code)); b.title = (prefix || "Working at ") + TY.locName(code); return b; };
/* turns a "where" text such as "WS1", "via Mouse WS2" or "⚗ WS2" into text + a pin element */
TY.locIn = function(host, str){
  var m = /^(.*?)([A-Z]{1,3}\d{0,2}(?:-\d+)?)$/.exec(str || "");
  if (!m || !/\d$|CT$|PC$|PB$/.test(m[2])) { host.appendChild(document.createTextNode(str || "")); return host; }
  if (m[1]) host.appendChild(document.createTextNode(m[1]));
  host.appendChild(TY.loc(m[2], /via|⚗/.test(m[1]) ? "Covered by the droid working at " : "Working at ")); return host;
};
TY.kyIcon = function(state, ci, title){ var b = mk("span", "ty-fl ty-k" + (state === "inactive" ? " ty-koff" : "")); b.innerHTML = TY.kySvg(state, ci); b.title = title; b.setAttribute("aria-label", title); return b; };
/* a colored tag: crystal + color name, "Blue+" when plus is true (that color or higher) */
var RRI = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.07 8.75A9.5 9.5 0 0 1 18.1 4.72M20.93 15.25A9.5 9.5 0 0 1 5.89 19.28" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M20.55 6.78 16.56 6.56 19.64 2.88ZM3.44 17.22 7.43 17.44 4.35 21.12Z" fill="currentColor"/><path d="M12 2.5 19 9.2 12 21.5 5 9.2Z" transform="translate(5.1 5.1) scale(.58)" fill="currentColor"/></svg>';
/* reroll = true puts the re-roll arrows (with the crystal inside) in front of the color, so the tag says "re-roll for Blue+" */
TY.classColor = function(c){ return ({Worker:"#4cd07d", Battle:"#ff5a5a", Astromech:"#a46bff", Protocol:"#c9a227"})[c] || "#e8eef8"; };
TY.kyPlus = function(i){ return TY.kyName(i) + (i < TY.colors().length - 1 ? "+" : ""); };
TY.kyTag = function(i, plus, reroll){ var c = TY.kyStyle(i), b = mk("span", "ty-kb" + (reroll ? " ty-rr" : "")); b.style.background = c[0]; b.style.color = c[1]; if (reroll) { var ri = mk("em"); ri.innerHTML = RRI; b.appendChild(ri); } else b.appendChild(mk("i")); b.appendChild(document.createTextNode((plus ? TY.kyPlus(i) : TY.kyName(i)))); return b; };
/* the unassigned icon for a blueprint you bought: same icon everywhere, hover names the variant(s) you bought. o = {vars:[variant indexes], iconic, act(anchor), extra() -> node} */
TY.craftIco = function(d, o){
  o = o || {}; var i = TY.unassigned(); i.removeAttribute("title"); i.style.cursor = o.act ? "pointer" : "help"; i.firstChild.alt = "Unassigned: bought, no location yet";
  TY.attachTip(i, function(){
    var VN = TY.vnames(), vs = o.vars || (TY.holdings().bought[d] || []), w = mk("div");
    w.appendChild(mk("b", "", "Unassigned Location: " + vs.map(function(v){ return o.iconic && v === 0 ? "Iconic" : VN[v]; }).join(", ")));
    var m = mk("div", "", "You bought it from the Jawa and it has no location yet."); m.style.opacity = ".75"; w.appendChild(m);
    if (o.act) { var tp = mk("div", "", "Tap to place it on the Base Map."); tp.style.opacity = ".75"; w.appendChild(tp); }
    var x = o.extra && o.extra(); if (x) w.appendChild(x);
    return w;
  }, "#f0a02b");
  if (o.act) { i.setAttribute("role", "button"); i.tabIndex = 0; i.addEventListener("click", function(e){ e.stopPropagation(); TY.tipHide(); o.act(i); }); }
  return i;
};
TY.flask = function(d, kind, extra){
  var has = kind === "r" ? !!TY.madeBy(d) : (extra && extra.info ? TY.usedIn(d) : TY.pathUsed(d)).length > 0; if (!has) return null;
  var b = mk("span", "ty-fl ty-" + kind); b.setAttribute("role", "button"); b.tabIndex = 0;
  b.setAttribute("aria-label", d + (kind === "r" ? " is made by Fusion" : " is used in a Fusion Recipe"));
  var fi = mk("img"); fi.src = kind === "r" ? (TY.imgBase || "../images/") + "fusion_recipe_red-128.png" : (TY.imgBase || "../images/") + "fusion_recipe-128.png"; fi.alt = ""; b.appendChild(fi); /* ingredient = the yellow fusion icon; finished Fusion Recipe droid = the red one */
  if (extra && extra.set) { var n = mk("span", "ty-n", "✓"); b.appendChild(n); }
  TY.attachTip(b, function(){ return TY.recipeTip(kind, d, extra && extra.info); }, kind === "r" ? "#a8333f" : "#1f7a63");
  return b;
};

/* ---- what you already have, read from the saved data ---- */
TY.path = function(){ var g = ls("tycoon.game.v1"); return String((g && g.path) || "1"); };
TY.vnames = function(){ return (W.PATHS_DATA && W.PATHS_DATA.variants) || ["Default", "Gold", "Diamond", "Rainbow", "Beskar", "Galactic", "Stellar", "Kyber"]; };
TY.holdings = function(){
  var V = TY.vnames(), H = {placed:{}, pc:{}, bp:{}, bpc:{}, bought:{}, owned:{}, lk:{}}, b = ls("baseMap.v2"), sl = (b && b.slots) || {}, PR = {};
  Object.keys(sl).forEach(function(c){ var s = sl[c]; if (!s || !s.d) return; var vi = Math.max(0, V.indexOf(s.v)), isB = s.k === "blueprint", T = isB ? H.bp : H.placed, C = isB ? H.bpc : H.pc; if (s.lk || TY.isIconic(s.d)) H.lk[c] = 1;   /* Iconic droids are always locked */ (T[s.d] = T[s.d] || []).push(vi); (C[s.d] = C[s.d] || []).push(c); });
  var sc = ls("sandcrawler.v1"), bo = (sc && sc.bought && sc.bought[TY.path()]) || {};
  Object.keys(bo).forEach(function(d){ var a = Array.isArray(bo[d]) ? bo[d] : [bo[d]]; if (a.length) H.bought[d] = a.slice(); });
  var pg = ls("pathGuide.v1"); if (pg && pg.owned) H.owned = pg.owned;
  /* best variant first; the station codes follow the same order */
  Object.keys(H.placed).forEach(function(d){ var P = H.placed[d].map(function(v, i){ return [v, H.pc[d][i]]; }).sort(function(a, c){ return c[0] - a[0]; }); H.placed[d] = P.map(function(x){ return x[0]; }); H.pc[d] = P.map(function(x){ return x[1]; }); });
  return H;
};
/* LOCK: you chose to keep this droid. The lock is saved on the placed droid (baseMap.v2 slot, "lk"), so it moves with the droid and goes when the droid is sold.
   A locked droid never shows as Safe to Sell and is never picked as a Fusion ingredient; it does not change Ready for Rebirth. */
TY.setLock = function(code, on){ var b = ls("baseMap.v2"); if (!b || !b.slots || !b.slots[code] || !b.slots[code].d) return false; if (on) b.slots[code].lk = 1; else delete b.slots[code].lk; try { localStorage.setItem("baseMap.v2", JSON.stringify(b)); } catch (e) { return false; } return true; };
TY.isIconic = function(d){ var r = false; try { (W.BASE_DROIDS || []).forEach(function(x){ if (x["Droid Name"] === d && x.Rarity === "Iconic") r = true; }); } catch (e) {} return r; };
TY.lockBtn = function(on, fn, name, auto, txt){
  if (auto) on = true;
  var b = mk("button", "ty-lk" + (on ? " on" : "")); b.type = "button"; b.textContent = on ? "\u{1F512}" : "\u{1F513}"; b.setAttribute("aria-label", on ? "Locked: tap to unlock" : "Tap to lock this droid");
  if (!TY._lkCss) { TY._lkCss = 1; var st = W.document.createElement("style"); st.textContent = ".ty-lk{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;height:23px;min-width:26px;padding:0 4px;border-radius:6px;border:1.5px solid #3a4a66;background:#10161e;font-size:13px;line-height:1;cursor:pointer;opacity:.55;vertical-align:middle;flex:none}.ty-lk.on{border-color:#f0b429;background:#1a2438;opacity:1}.ty-lk:hover{opacity:1}"; W.document.head.appendChild(st); }
  var tx = on ? "Locked: you chose to keep this droid.\nIt never shows as Safe to Sell and is never used for a Fusion.\nIt keeps the lock when you move it; the lock goes if you sell it.\nTap to unlock."
              : "Tap to lock " + (name || "this droid") + ".\nA locked droid never shows as Safe to Sell and is never used for a Fusion.\nIt keeps the lock when you move it.";
  if (txt) tx = txt;
  if (auto) tx = "Iconic droids are always locked.\nAn Iconic droid is never shown as Safe to Sell and is never used for a Fusion.\nIt can't be unlocked.";
  if (TY.attachTip) TY.attachTip(b, function(){ var d = mk("div"); d.style.whiteSpace = "pre-line"; d.textContent = tx; return d; }, "#f0b429"); else b.title = tx;
  if (auto) { b.className += " auto"; b.style.cursor = "help"; b.setAttribute("aria-label", "Locked: Iconic droids are always locked"); }
  else if (fn) b.addEventListener("click", function(e){ e.stopPropagation(); e.preventDefault(); if (TY.tipHide) TY.tipHide(); fn(!on); });
  return b; };
/* ingredient statuses for one recipe: [{name, state:"ok"|"craft"|"no", v}] */
TY.status = function(rec, H){
  var used = {}, V = TY.vnames();
  return rec.parts.map(function(g){
    /* a locked droid is one you chose to keep: it is never counted as a fusion ingredient */
    var pl = [], pcs = []; (H.placed[g] || []).forEach(function(v, i){ var cd = (H.pc[g] || [])[i]; if (!(H.lk && H.lk[cd])) { pl.push(v); pcs.push(cd); } });
    var n = used[g] = (used[g] || 0) + 1, bp = (H.bp[g] || []).concat(H.bought[g] || []);
    if (n <= pl.length) return {name:g, state:"ok", text:V[pl[n - 1]], vi:pl[n - 1], loc:{code:pcs[n - 1]}};
    if (pl.length === 0 && !(H.placed[g] || []).length && n === 1 && H.owned[g] !== undefined) return {name:g, state:"ok", text:V[H.owned[g]], vi:H.owned[g]};
    var k = n - pl.length - (pl.length === 0 && !(H.placed[g] || []).length && H.owned[g] !== undefined ? 1 : 0);
    if (k >= 1 && k <= bp.length) { var isBp = !!(H.bp[g] && k <= H.bp[g].length); return {name:g, state:"craft", text:V[bp[k - 1]], vi:bp[k - 1], loc:isBp ? {code:H.bpc[g][k - 1], bp:true} : {shop:true}}; }
    return {name:g, state:"no", text:"needed"};
  });
};

/* the next upgrade a droid still needs on this path: rebirth, variant, chips, Kyber crystals (needs chips_data.js on the page) */
TY.upNeed = function(d, vi){
  var P = W.PATHS_DATA, C = W.CHIPS_DATA, g = ls("tycoon.game.v1") || {}, rb = +g.rb || 0;
  if (!P || !C || vi === undefined) return null;
  var V = TY.vnames(), pp = P.paths[TY.path()] || {};
  for (var r = rb + 1; r <= TY.maxRb(); r++) {
    var L = pp[r] || [];
    for (var i = 0; i < L.length; i++) if (L[i].droid === d) {
      var v = V.indexOf(L[i].variant), rar = L[i].rarity;
      if (v > vi && C.totals[rar]) {
        var isK = v === 7, row = C.totals[rar][vi];
        return {r:r, v:v, kc:(L[i].kcolor ? (P.kyberColors || []).indexOf(L[i].kcolor) : -1), chips:(isK && vi >= 7) ? 0 : (row && row[v]) || 0, crystals:isK ? (C.kyberCrystals[rar] || 0) : 0};
      }
    }
  }
  return null;
};
var VPAL = [["#2a3550","#e8eef8"],["#f0b429","#201400"],["#4dd8f0","#032028"],["linear-gradient(90deg,#ff7b7b,#ffd84a,#5be39a,#5bc8ff,#c58cff)","#10131c"],["#aab4c0","#10161e"],["#6d7cff","#fff"],["#c77dff","#1a0630"],["#e8f4ff","#0a2030"]];
TY.VPAL = VPAL;
/* Area order (Worker, Fusion, ...): one saved order that the Base Map tab and the map pop-up window both follow. */
TY.AREA_KEY = "tycoon.areas.v1";
TY.AREAS = [["worker","Worker"],["fusion","Fusion"],["companion","Companion"],["astromech","Astromech"],["battle","Battle"],["lounges","Lounges"]];
TY.areaOrder = function(){
  var o = []; try { o = (JSON.parse(localStorage.getItem(TY.AREA_KEY)) || {}).order || []; } catch (e) {}
  var ids = TY.AREAS.map(function(a){ return a[0]; }), out = o.filter(function(x, i){ return ids.indexOf(x) >= 0 && o.indexOf(x) === i; });
  ids.forEach(function(id){ if (out.indexOf(id) < 0) out.push(id); });
  return out.map(function(id){ return TY.AREAS.filter(function(a){ return a[0] === id; })[0]; });
};
TY.NOVA_TIP = "Acquire Iconic droid at Nova Shop for 1M credits; See Loadlifter!";
/* Nova Shop order: one saved order (sandcrawler.v1 f.nm / f.no) that the Sandcrawler, Path Guide and Base Map strips all follow. */
TY.novaOrder = function(list){
  var f = {}; try { f = (JSON.parse(localStorage.getItem("sandcrawler.v1")) || {}).f || {}; } catch (e) {}
  var all = list.slice().sort(function(a, b){ return a.localeCompare(b, undefined, {numeric: true, sensitivity: "base"}); });
  if (f.nm !== "my") return all;
  var sv = (f.no || []).filter(function(d){ return list.indexOf(d) >= 0; });
  return sv.concat(all.filter(function(d){ return sv.indexOf(d) < 0; }));
};
TY.novaMode = function(){ try { return ((JSON.parse(localStorage.getItem("sandcrawler.v1")) || {}).f || {}).nm === "my" ? "my" : "az"; } catch (e) { return "az"; } };
TY.novaSave = function(mode, ids){
  try { var s = JSON.parse(localStorage.getItem("sandcrawler.v1")) || {}; s.f = s.f || {}; s.f.nm = mode; if (ids) s.f.no = ids; localStorage.setItem("sandcrawler.v1", JSON.stringify(s)); } catch (e) {}
};
/* THE Iconic (Nova Shop) bar. Every tab that shows it calls this, so it looks and acts the same everywhere:
   droids tap to leave the bar (acquired), drag to reorder (one shared order), A-Z | My order, and a Reset to bring them back.
   o = { list: all Iconic names, placed(d): is it on the Base Map / owned, got(d): marked as acquired, acquire(d), resetAll(), redraw() } */
TY.novaBar = function(box, o){
  if (!document.getElementById("ty-nova-css")) {
    var st = document.createElement("style"); st.id = "ty-nova-css";
    st.textContent = ".ty-nv-h{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:3px}.ty-nv-t{color:#ffdf82;font-size:12px}.ty-nv-m{color:var(--mute);font-size:11px}.ty-nv-seg{display:inline-flex;gap:3px}.ty-nv-seg button,.ty-nv-r{min-height:22px;padding:0 8px;font-size:11px;border-radius:6px;cursor:pointer}.ty-nv-seg button.on{background:var(--accent);border-color:var(--accent);color:#04121c}.ty-nv-r{border:1px solid #6b5a1c;background:#1b1608;color:#ffdf82}.ty-nv-s{display:flex;flex-wrap:wrap;gap:4px}.ty-nv-i{display:inline-flex;align-items:center;gap:4px;border:1.5px solid #6b5a1c;border-radius:6px;padding:0 8px;min-height:34px;background:var(--panel);color:var(--ink);font-weight:600;font-size:12px;cursor:pointer}.ty-nv-i:hover{border-color:#6b5a1c;background:var(--panel)}.ty-nv-i{position:relative}.ty-nv-i .ty-tb{margin:0!important}.ty-nv-tr{position:relative;display:inline-flex;flex:none;cursor:help}.ty-nv-tl{position:absolute;left:-3px;bottom:-4px;font-size:10px;line-height:1;pointer-events:none}.ty-nv-i img{height:26px;width:auto;flex:none}.ty-nv-c{height:13px;width:auto;vertical-align:-2px}";
    document.head.appendChild(st);
  }
  function mk(t, c, x){ var e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; }
  box.innerHTML = "";
  var items = [], nAcq = 0;
  var UNL = {}, USRC = {}; [["tycoon.tools.nova.v1", "nova"], ["tycoon.tools.rep.v1", "rep"]].forEach(function(k){ try { var m = (JSON.parse(localStorage.getItem(k[0])) || {}).un || {}; Object.keys(m).forEach(function(d){ if (m[d]) { UNL[d] = 1; USRC[d] = k[1]; } }); } catch (e) {} });   /* Iconic droids you marked Unlocked in the Nova Shop card (Tools) */
  TY.novaOrder(o.list).forEach(function(d){ if (o.placed(d)) return; if (o.got(d)) { nAcq++; return; } items.push(d); });
  items = items.filter(function(d){ return UNL[d]; }).concat(items.filter(function(d){ return !UNL[d]; }));   /* unlocked ones first: they only wait for the Loadlifter */
  box.hidden = !(items.length || nAcq); if (box.hidden) return;
  var hd = mk("div", "ty-nv-h"), tt = mk("div", "ty-nv-t"); tt.appendChild(document.createTextNode("Acquire Iconic droids for "));
  tt.appendChild(TY.iconNum("cr", "1M", "Credits: 1M")); tt.appendChild(document.createTextNode(" at Nova Shop; see Loadlifter!")); hd.appendChild(tt); box.appendChild(hd);
  var sg = mk("span", "ty-nv-seg");
  var dd = mk("button", "on", "\u283F Move"); dd.type = "button"; dd.title = "Move: drag an Iconic droid to rearrange its location on the bar."; sg.appendChild(dd);
  var rs = mk("button", "", "Reset"); rs.type = "button"; rs.title = "Reset Iconic Droid list and order; must re-check for those acquired."; rs.onclick = function(){ TY.novaSave("az", []); o.resetAll(); }; sg.appendChild(rs);
  hd.appendChild(sg);
  if (!items.length) { box.appendChild(mk("div", "ty-nv-t", "All the Iconic droids are acquired.")); return; }
  var strip = mk("div", "ty-nv-s"); box.appendChild(strip);
  items.forEach(function(d){
    var c = mk("button", "ty-nv-i"); c.type = "button"; c.setAttribute("data-d", d);
    var trO = TY.traitOf && TY.traitOf(d);
    var im = mk("img"); im.alt = ""; var fb = "../images/reclaim_iconic_droids-128.png", dn = ({"C-3P0": "C-3PO"})[d] || d;
    im.src = window.DROID_IMG ? (window.DROID_IMG[d] || fb) : "../images/" + encodeURIComponent(dn) + ".png"; im.onerror = function(){ im.onerror = null; im.src = fb; }; c.appendChild(im);
    var nm = mk("span", "", d); nm.style.color = "#ffd84a"; c.appendChild(nm);
    if (UNL[d]) { var uk = mk("span", "", "\u2713"); uk.style.cssText = "position:absolute;left:-6px;top:-6px;width:16px;height:16px;border-radius:50%;background:#ffd21f;border:1.5px solid #0b1220;color:#2a2100;font-size:10px;font-weight:900;line-height:13px;text-align:center;pointer-events:none"; c.appendChild(uk); }
    var trF = trO && TY.traitFind ? TY.traitFind(d, "", trO.t) : null;   /* the trait you set on this droid, after its name */
    if (trF) { var trw = mk("span", "ty-nv-tr"); trw.appendChild(TY.traitBadge(trF.f, trF.kind === "ic" ? "iconic" : 3, "", 18)); if (trO.lk) trw.appendChild(mk("span", "ty-nv-tl", "\uD83D\uDD12"));
      TY.attachTip(trw, function(){ return TY.traitCardRich(trF, {droid: d, cls: "", lk: trO.lk}); }, "#f0b429", true); c.appendChild(trw); }
    var pk = window.PERKS_DATA && PERKS_DATA.droids && PERKS_DATA.droids[d]; pk = pk || {};
    /* hover (mouse) or press and hold (touch): what this Iconic droid does, and how to get it */
    var build = function(){
      var w = document.createElement("div"); w.style.cssText = "max-width:300px;line-height:1.35";
      var hn = document.createElement("div"); hn.textContent = d; hn.style.cssText = "font-size:1.25em;font-weight:700;color:#ffd84a;margin-bottom:4px"; w.appendChild(hn);
      [["Iconic Perk", pk.perk], ["Iconic Trait", pk.trait], ["How-To Activate", pk.how]].forEach(function(r){
        if (!r[1]) return; var l = document.createElement("div"); l.style.cssText = "margin-bottom:3px";
        var a = document.createElement("b"); a.textContent = r[0] + ": "; a.style.color = "#ffdf82"; var v = document.createElement("span"); v.textContent = r[1];
        l.appendChild(a); l.appendChild(v); w.appendChild(l);
      });
      if (UNL[d]) { var ul = document.createElement("div"); ul.style.cssText = "margin-top:5px;color:#ffd21f;font-weight:600"; ul.textContent = USRC[d] === "rep" ? "Unlocked from Boss B9. If he is not in your base, get him from the Loadlifter, then tap him here: he goes to Unassigned Location." : "Unlocked at the Nova Shop. Get it from the Loadlifter, then tap it here: it goes to Unassigned Location."; w.appendChild(ul); }
      var h = document.createElement("div"); h.style.cssText = "margin-top:5px;font-size:.85em;opacity:.85";
      h.appendChild(document.createTextNode("Acquire Iconic droid at Nova Shop for ")); h.appendChild(TY.iconNum("cr", "1M", "Credits: 1M")); h.appendChild(document.createTextNode("; See Loadlifter!"));
      h.appendChild(document.createElement("br")); h.appendChild(document.createTextNode("Drag to rearrange.")); w.appendChild(h); return w;
    };
    c.addEventListener("pointerenter", function(e){ if (e.pointerType === "mouse") TY.tipShow(c, build(), "#8a6d1c"); });
    c.addEventListener("pointerleave", function(e){ if (e.pointerType === "mouse") TY.tipHide(); });
    var lp = null;
    c.addEventListener("pointerdown", function(e){ TY.tipHide(); if (e.pointerType === "mouse") return; clearTimeout(lp); lp = setTimeout(function(){ lp = null; c._lp = true; TY.tipShow(c, build(), "#8a6d1c"); }, 450); });
    ["pointerup", "pointercancel", "pointermove"].forEach(function(t){ c.addEventListener(t, function(e){ if (t === "pointermove" && Math.hypot(e.movementX || 0, e.movementY || 0) < 2) return; clearTimeout(lp); }); });
    c.onclick = function(){ if (c._lp) { c._lp = false; return; } TY.tipHide(); o.acquire(d); }; strip.appendChild(c);
  });
  TY.dragOrder(strip, function(k){ return k.getAttribute("data-d"); }, function(ids){ TY.novaSave("my", ids.concat(TY.novaOrder(o.list).filter(function(d){ return ids.indexOf(d) < 0; }))); o.redraw(); });
};
/* Worker, Astromech and Battle buttons wear their class color (filled when shown, outlined when hidden); the other areas keep the normal look */
TY.areaBtn = function(b, id, on){
  var c = ({worker:"Worker", astromech:"Astromech", battle:"Battle"})[id]; if (!c) return b;
  var col = TY.classColor(c); b.style.borderColor = on ? col : col + "99"; b.style.background = on ? col : ""; b.style.color = on ? "#071018" : col; return b;
};
TY.areaOrderSet = function(ids){ try { localStorage.setItem(TY.AREA_KEY, JSON.stringify({order: ids})); } catch (e) {} };
/* drag the children of a row into a new order (mouse or touch). A drag never counts as a tap. done(ids) gets the new order. */
TY.dragOrder = function(cont, getId, done){
  if (!cont.__dragOrder) { cont.__dragOrder = 1; cont.addEventListener("click", function(e){ if (TY._dragged) { e.stopPropagation(); e.preventDefault(); } }, true); }
  Array.prototype.forEach.call(cont.children, function(c){
    c.style.touchAction = "none"; c.style.userSelect = "none";
    var down = false, moved = false, sx = 0, sy = 0, seq = null;
    c.addEventListener("pointerdown", function(e){ if (e.button) return; down = true; moved = false; sx = e.clientX; sy = e.clientY; });
    c.addEventListener("pointermove", function(e){
      if (!down) return;
      if (!moved) { if (Math.hypot(e.clientX - sx, e.clientY - sy) < 8) return; moved = true; c.style.opacity = ".6"; try { c.setPointerCapture(e.pointerId); } catch (x) {} seq = Array.prototype.slice.call(cont.children); }
      seq.forEach(function(o){
        if (o === c) return;
        var r = o.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return;
        var from = seq.indexOf(c), to = seq.indexOf(o), mid = r.left + r.width / 2;
        if (from < to ? e.clientX < mid : e.clientX > mid) return;
        seq.splice(from, 1); seq.splice(to, 0, c); seq.forEach(function(k, i){ k.style.order = i; });
      });
    });
    function end(){
      if (!down) return; down = false; c.style.opacity = "";
      if (!moved) return;
      TY._dragged = true; setTimeout(function(){ TY._dragged = false; }, 0);
      done(seq.map(getId));
    }
    c.addEventListener("pointerup", end); c.addEventListener("pointercancel", end);
  });
};
var RCOL = {Common:"#8b9ab5", Rare:"#2bb3f0", Epic:"#b88cff", Legendary:"#f0a02b", Mythic:"#ff6b8a", Iconic:"#ffd84a"}, CCOL = {Worker:"#4cd07d", Battle:"#ff5a5a", Astromech:"#a46bff", Protocol:"#c9a227"};
/* class pill + colored rarity, same look as the Path Guide */
function tags(host, cls, rar){
  if (cls) { var c = mk("span", "ty-c", cls); c.style.background = CCOL[cls] || "#8b9ab5"; host.appendChild(c); }
  if (rar) { var r = mk("span", "ty-r", rar); r.style.color = RCOL[rar] || "#8b9ab5"; host.appendChild(document.createTextNode(" ")); host.appendChild(r); }
}

/* one variant picker for every tab: None (optional) then Default to Kyber, colored like the variant tags.
   cur = current variant index (or -1); onPick(i); o = {none:fn, nowrap:bool, big:bool, sug:index, disabled:bool, title:str} */
TY.varRow = function(cur, onPick, o){
  o = o || {}; ensureCss(document);
  var row = mk("div", "ty-vr" + (o.nowrap ? " nw" : "") + (o.big ? " big" : "")), V = TY.vnames();
  function add(label, i, fn, extra){ var b = mk("button", "ty-vb" + (extra || ""), label); b.type = "button"; if (o.disabled) { b.disabled = true; if (o.title) b.title = o.title; }
    var lower = i !== null && o.min !== undefined && i < o.min;   /* going lower: tap twice, so it is never a slip */
    if (lower) { b.classList.add("lower"); b.title = "Lower than now: tap twice to go down"; }
    if (i !== null) { var c = VPAL[i] || VPAL[0]; b.style.background = c[0]; b.style.color = c[1]; if (cur === i) b.classList.add("cur"); if (o.sug === i) b.classList.add("sug"); }
    b.addEventListener("click", function(e){ e.stopPropagation();
      if (lower) { if (!b._arm) { disarm(); b._arm = setTimeout(function(){ disarm(); }, 4000); b.classList.add("arm"); b._txt = b.textContent; b.textContent = "Tap again"; b.title = "Tap again to go down to " + b._txt; return; } disarm(); }
      else disarm();
      fn(); }); row.appendChild(b); }
  function disarm(){ [].forEach.call(row.querySelectorAll(".ty-vb.arm"), function(x){ clearTimeout(x._arm); x._arm = 0; x.classList.remove("arm"); if (x._txt) x.textContent = x._txt; }); }
  if (o.none) add("None", null, o.none, " none");
  V.forEach(function(nm, i){ add(nm, i, function(){ onPick(i); }); });
  /* when the row is in a narrow box, step the buttons down so all of them stay in view on one line */
  function fit(){ row.classList.remove("sm", "xs"); if (row.scrollWidth > row.clientWidth + 1) { row.classList.add("sm"); if (row.scrollWidth > row.clientWidth + 1) row.classList.add("xs"); } }
  if (o.nowrap) { setTimeout(fit, 0); setTimeout(fit, 120); }
  return row;
};
function fmtC(n){ if (n < 1000) return String(n); if (n < 10000) return (Math.round(n / 100) / 10) + "k"; if (n < 1000000) return Math.round(n / 1000) + "k"; return (Math.round(n / 100000) / 10) + "M"; }
function recBlock(rec, H, head, info){
  var V = TY.vnames();
  var blk = mk("div", "rec");
  if (head) { var hd = mk("div"); hd.appendChild(mk("b", "", rec.name)); hd.appendChild(document.createTextNode("  ")); tags(hd, rec["class"], rec.rarity); blk.appendChild(hd); }
  if (info) { /* information only: just the recipe, no owned / needed marks */
    rec.parts.forEach(function(g){ var row = mk("div", "ing"); row.appendChild(mk("span", "st mu", "•")); row.appendChild(mk("span", "", g)); blk.appendChild(row); });
    return blk;
  }
  var bs = rec.name ? TY.status({parts:[rec.name]}, H)[0] : null;
  if (bs && bs.state === "ok") { /* the fusion droid itself is already in the base: its ingredients are not needed */
    blk.appendChild(recBlock({name:"", parts:[rec.name]}, H, false, false));
    blk.appendChild(mk("div", "mu", "Already built · made from " + rec.parts.join(" + ")));
    return blk;
  }
  TY.status(rec, H).forEach(function(s){
    var row = mk("div", "ing"), st = mk("span", "st " + (s.state === "ok" ? "ok" : s.state === "craft" ? "cf" : "no"), s.state === "ok" ? "✓" : s.state === "craft" ? "⚒" : "✗");
    row.appendChild(st); var t = mk("span"); t.appendChild(document.createTextNode(s.name + " ")); if (s.vi !== undefined) { var kg = s.vi === 7 ? TY.kyGet(s.name) : -1, kcs = kg >= 0 ? TY.kyStyle(kg) : null, vp = mk("span", "ty-v", s.text), vc = kcs || VPAL[s.vi] || VPAL[0]; vp.style.background = vc[0]; vp.style.color = vc[1]; t.appendChild(vp); if (s.vi === 7 && !kcs) t.appendChild(TY.kyOff()); } else t.appendChild(mk("span", "mu", s.text)); row.appendChild(t); blk.appendChild(row);
    if (s.loc) { /* where to find it: pin + place, same line */
      var lt = mk("span", "ty-loc"); lt.innerHTML = PIN;
      lt.appendChild(document.createTextNode(s.loc.shop ? "Purchased at Sandcrawler" : (s.loc.bp ? "Blueprint at " : "Working at ") + TY.locName(s.loc.code)));
      t.appendChild(document.createTextNode(" ")); t.appendChild(lt);
    }
    if (s.vi !== undefined && s.state !== "no") { /* what upgrading it still costs */
      var u = TY.upNeed(s.name, s.vi);
      if (u) {
        var ur = mk("div", "ing up"); ur.appendChild(mk("span", "st mu", "↑")); var ut = mk("span", "mu"); ut.appendChild(document.createTextNode("Rebirth " + u.r + " needs "));
        var kcs = (u.v === 7 && u.kc >= 0) ? TY.kyStyle(u.kc) : null, up = mk("span", "ty-v", V[u.v]), uc = kcs || VPAL[u.v] || VPAL[0]; up.style.background = uc[0]; up.style.color = uc[1]; ut.appendChild(up);
        if (u.chips) { ut.appendChild(document.createTextNode(" ")); ut.appendChild(TY.iconNum("chip", fmtC(u.chips))); }
        if (u.crystals) { ut.appendChild(document.createTextNode(" ")); ut.appendChild(TY.crystal(u.crystals)); }
        ur.appendChild(ut); blk.appendChild(ur);
      }
    }
  });
  return blk;
}
TY.recipeTip = function(kind, d, info){
  var w = mk("div"), H = info ? {} : TY.holdings();
  if (kind === "r") {
    var r = TY.madeBy(d); if (!r) return w;
    w.appendChild(mk("h4", "", d + " is made by Fusion Recipe")); var sb = mk("div", "sub"); tags(sb, r["class"], r.rarity); var built = !info && TY.status({parts:[d]}, H)[0].state === "ok"; if (!info && !built) sb.appendChild(mk("span", "mu", "  ·  you need all three")); w.appendChild(sb);
    w.appendChild(recBlock(r, H, false, info));
    if (!info && !built) w.appendChild(mk("div", "rule", "Placing " + d + " in your base also meets the path needs of its ingredients, up to " + d + "'s own variant."));
  } else {
    var L = info ? TY.usedIn(d) : TY.pathUsed(d); w.appendChild(mk("h4", "", d + (L.length > 1 ? " is used in Fusion Recipes" : " is used in a Fusion Recipe")));
    L.forEach(function(r){ w.appendChild(recBlock(r, H, true, info)); });
    if (!info) { try { var RS = (JSON.parse(localStorage.getItem("tycoon.derived.v1")) || {}).fus; RS = RS && RS.reserved && RS.reserved[d]; if (RS && RS.length) { var q = RS.slice().sort(function(a, b){ return a.first - b.first; })[0]; w.appendChild(mk("div", "rule", "Kept off the sell list: " + q.name + (q.first < 99 ? " needs it from Rebirth " + q.first : " needs it on this path") + (RS.length > 1 ? " (and " + (RS.length - 1) + " more)" : "") + ".")); } } catch (e) {} }
  }
  return w;
};

/* ---- the floating tooltip (hover with a mouse, tap on a tablet) ----
   Inside the hub the card is drawn in the HUB page, so the small tab window can never clip or cover it. */
var tipFor = null, hostCtx = null;
function ctx(){
  try { if (window.parent && window.parent !== window && window.frameElement && window.parent.document && window.parent.document.body) return {doc: window.parent.document, win: window.parent, fr: window.frameElement}; } catch (e) {}
  return {doc: document, win: window, fr: null};
}
function ensureCss(doc){ if (doc.getElementById("ty-css")) return; var st = doc.createElement("style"); st.id = "ty-css"; st.textContent = css; (doc.head || doc.documentElement).appendChild(st); }
function tipEl(c){
  ensureCss(c.doc); var t = c.doc.getElementById("ty-tip");
  if (!t) { t = c.doc.createElement("div"); t.id = "ty-tip"; t.hidden = true; c.doc.body.appendChild(t); t.addEventListener("click", function(e){ e.stopPropagation(); }); c.doc.addEventListener("click", function(){ TY.tipHide(); }); }
  return t;
}
TY.tipHide = function(){
  tipUnmute();
  var c = hostCtx || ctx(); var t = c.doc.getElementById("ty-tip"); if (t) t.hidden = true; tipFor = null;
  Array.prototype.forEach.call(document.querySelectorAll(".ty-fl.on"), function(x){ x.classList.remove("on"); });
};
/* while a rich hover card is open, the plain browser hover texts of the thing and of everything around it are switched off, so two texts never sit on top of each other */
var muted = [];
function tipUnmute(){ muted.forEach(function(m){ try { m[0].setAttribute("title", m[1]); } catch (e) {} }); muted = []; }
function tipMute(anchor){ tipUnmute(); for (var e = anchor; e && e.nodeType === 1; e = e.parentElement) { var t = e.getAttribute("title"); if (t) { muted.push([e, t]); e.removeAttribute("title"); } }
  /* the small icons inside the pill have texts of their own (Rebirth 41, Chips ...): switch those off too */
  if (anchor && anchor.querySelectorAll) Array.prototype.forEach.call(anchor.querySelectorAll("[title]"), function(x){ muted.push([x, x.getAttribute("title")]); x.removeAttribute("title"); }); }
TY.tipMute = tipMute; TY.tipUnmute = tipUnmute;
TY.tipShow = function(anchor, node, color){
  tipMute(anchor);
  var r = anchor.getBoundingClientRect();   /* measured first: when the anchor is inside the card being replaced, clearing the card would take its position away */
  var c = hostCtx = ctx(), tp = tipEl(c); tp.innerHTML = ""; tp.appendChild(c.doc.adoptNode ? c.doc.adoptNode(node) : node); tp.style.setProperty("--tb", color || "#1f7a63"); tp.hidden = false;
  var f = c.fr ? c.fr.getBoundingClientRect() : {left:0, top:0};
  var ax = r.left + f.left, ay = r.top + f.top, aw = r.width, ah = r.height, w = tp.offsetWidth, h = tp.offsetHeight, vw = c.win.innerWidth, vh = c.win.innerHeight, x, y;
  function fits(px, py){ return px >= 4 && py >= 4 && px + w <= vw - 4 && py + h <= vh - 4; }
  /* try below, above, to the right, to the left; never on top of the flask */
  var tries = [[ax, ay + ah + 6], [ax, ay - h - 6], [ax + aw + 6, ay], [ax - w - 6, ay]], got = null;
  for (var i = 0; i < tries.length && !got; i++) { var px = Math.min(Math.max(4, tries[i][0]), Math.max(4, vw - w - 4)), py = Math.min(Math.max(4, tries[i][1]), Math.max(4, vh - h - 4)); if (i < 2 ? (py + h <= ay - 2 || py >= ay + ah + 2) : (px + w <= ax - 2 || px >= ax + aw + 2)) got = [px, py]; }
  if (!got) got = [Math.min(Math.max(4, ax), Math.max(4, vw - w - 4)), Math.max(4, ay - h - 6)];
  tp.style.left = got[0] + "px"; tp.style.top = got[1] + "px"; tipFor = anchor; if (!anchor.classList.contains("ty-nv-i") && !anchor.hasAttribute("data-noon")) anchor.classList.add("on");
};
/* sticky (5th argument): the card has things to tap in it (a Jawa icon, a link), so with a mouse it stays open while the pointer travels from the icon into the card, and closes when the pointer leaves the card */
var stickyT = 0;   /* one timer for all sticky icons, because they all share the one card */
TY.attachTip = function(btn, build, color, hoverOnly, sticky){
  btn.addEventListener("pointerenter", function(e){ if (e.pointerType === "mouse") { clearTimeout(stickyT); TY.tipShow(btn, build(), color);
    var tp = (hostCtx || ctx()).doc.getElementById("ty-tip");
    if (sticky && tp && !tp._sticky) { tp._sticky = 1;
      tp.addEventListener("pointerenter", function(){ clearTimeout(stickyT); });
      tp.addEventListener("pointerleave", function(ev){ if (ev.pointerType === "mouse" && tp._stickyOn) TY.tipHide(); }); }
    if (tp) tp._stickyOn = sticky ? 1 : 0; } });
  btn.addEventListener("pointerleave", function(e){ if (e.pointerType !== "mouse") return;
    if (sticky) { clearTimeout(stickyT); stickyT = setTimeout(function(){ if (tipFor === btn) TY.tipHide(); }, 350); } else TY.tipHide(); });
  if (hoverOnly) return; /* hover only: a tap still does what the thing itself does (open a card, mark a blueprint) */
  btn.addEventListener("click", function(e){ e.stopPropagation(); e.preventDefault(); if (tipFor === btn) TY.tipHide(); else { TY.tipHide(); TY.tipShow(btn, build(), color); } });
  btn.addEventListener("keydown", function(e){ if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopPropagation(); btn.click(); } });
};
document.addEventListener("click", function(){ TY.tipHide(); });
window.addEventListener("pagehide", function(){ TY.tipHide(); });

/* ---- one layout setting for every page: Auto, Phone, Tablet, PC (chosen in the hub header) ---- */
TY.LAYOUT_KEY = "tycoon.layout.v1";
/* ---- press and hold: a + / - button keeps repeating while it is held down (like a keyboard key) ----
   TY.hold("#dn, #up") watches those buttons (also ones drawn later). Starts after 0.4s, then 8 times a second.
   A normal tap still works as before; the tap that ends a hold is swallowed so it doesn't count twice. */
TY.hold = function(selector){
  var doc = document, timer = null, iv = null, btn = null, fired = false;
  function stop(){ clearTimeout(timer); clearInterval(iv); timer = iv = null; }
  function match(t){ return t && t.closest ? t.closest(selector) : null; }
  doc.addEventListener("pointerdown", function(e){
    if (e.button > 0) return; var b = match(e.target); if (!b || b.disabled) return;
    stop(); btn = b; fired = false;
    timer = setTimeout(function(){
      fired = true;
      iv = setInterval(function(){ if (!btn || btn.disabled || !btn.isConnected) { stop(); return; } btn.click(); }, 125);
    }, 400);
  }, true);
  ["pointerup", "pointercancel", "pointerleave", "blur"].forEach(function(t){ doc.addEventListener(t, function(e){ if ((t === "pointerleave" || t === "blur") && !match(e.target)) return; stop();   /* only the held button leaving or blurring stops it (typing in a box next to it must not) */ }, true); });
  doc.addEventListener("click", function(e){ if (!e.isTrusted || !fired || !match(e.target)) return; fired = false; e.stopImmediatePropagation(); e.preventDefault(); }, true);
  doc.addEventListener("contextmenu", function(e){ if (match(e.target)) e.preventDefault(); });
  var st = doc.createElement("style"); st.textContent = selector + "{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:manipulation}"; (doc.head || doc.documentElement).appendChild(st);
};


/* ---- one options dialog for every page: the same look (title, rows of label + controls, Done), next to the button that opened it ----
   TY.optionsDialog({title, anchor, rows:[{label, hint, build:function(container){ ...; return syncFn; }}]}) -> {sync, close, isOpen}
   TY.optStepper(container, get, set, lo, hi(), unit)  a - number + control: type a number, tap, or press and hold
   TY.optChoices(container, [{label, title, sel(), pick()}])  a row of choice buttons (one is selected) */
var optOpen = null;
TY.optStepper = function(c, get, set, lo, hi, unit){
  var doc = c.ownerDocument, m = doc.createElement("button"), p = doc.createElement("button"), i = doc.createElement("input");
  m.type = p.type = "button"; m.className = p.className = "tyo-step"; m.textContent = "\u2212"; p.textContent = "+"; m.setAttribute("aria-label", "Less"); p.setAttribute("aria-label", "More"); i.type = "number"; i.min = String(lo);
  function clamp(v){ return Math.max(lo, Math.min(hi(), v)); }
  m.onclick = function(ev){ ev.stopPropagation(); set(clamp(get() - 1)); }; p.onclick = function(ev){ ev.stopPropagation(); set(clamp(get() + 1)); };
  i.addEventListener("input", function(){ var v = parseInt(i.value, 10); if (v >= lo) set(clamp(v)); });
  i.addEventListener("change", function(){ set(clamp(isNaN(parseInt(i.value, 10)) ? get() : parseInt(i.value, 10))); });
  i.addEventListener("keydown", function(ev){ ev.stopPropagation(); if (ev.key === "Enter") i.blur(); });
  c.appendChild(m); c.appendChild(i); c.appendChild(p); if (unit) { var u = doc.createElement("span"); u.textContent = " " + unit; c.appendChild(u); }
  return function(){ i.max = String(hi()); if (doc.activeElement !== i) i.value = String(get()); };
};
TY.optChoices = function(c, list){
  var doc = c.ownerDocument, bs = [];
  list.forEach(function(o){ var b = doc.createElement("button"); b.type = "button"; b.className = "tyo-b"; b.textContent = o.label; if (o.title) b.title = o.title; b.onclick = function(ev){ ev.stopPropagation(); o.pick(); }; bs.push([b, o]); c.appendChild(b); });
  return function(){ bs.forEach(function(x){ x[0].classList.toggle("sel", !!x[1].sel()); }); };
};
/* a slider switch for On/Off: get() -> bool, set(bool) */
TY.optSwitch = function(c, get, set, label){
  var doc = c.ownerDocument, b = doc.createElement("button"); b.type = "button"; b.className = "tyo-sw"; b.setAttribute("role", "switch"); if (label) b.setAttribute("aria-label", label);
  b.onclick = function(ev){ ev.stopPropagation(); set(!get()); }; c.appendChild(b);
  return function(){ var on = !!get(); b.setAttribute("aria-checked", on ? "true" : "false"); b.title = on ? "On: tap to turn off" : "Off: tap to turn on"; };
};
/* a slider with a few named stops: labels = ["1 line", "2 lines", "All"], get() -> index, set(index) */
TY.optSlider = function(c, labels, get, set, label, opt){
  opt = opt || {};
  var doc = c.ownerDocument, w = doc.createElement("div"), r = doc.createElement("input"), ls = doc.createElement("div"), sp = [];
  w.className = "tyo-sl"; r.type = "range"; r.min = "0"; r.max = String(labels.length - 1); r.step = "1"; if (label) r.setAttribute("aria-label", label);
  r.addEventListener("input", function(ev){ ev.stopPropagation(); set(parseInt(r.value, 10)); }); r.addEventListener("keydown", function(ev){ ev.stopPropagation(); });
  ls.className = "tyo-sll"; labels.forEach(function(t, i){ var s = doc.createElement("span"); s.textContent = t; if (opt.colors && opt.colors[i]) s.style.color = opt.colors[i]; if (opt.titles && opt.titles[i]) s.title = opt.titles[i]; s.onclick = function(ev){ ev.stopPropagation(); set(i); }; sp.push(s); ls.appendChild(s); });
  w.appendChild(r); w.appendChild(ls); c.appendChild(w);
  return function(){ var v = get(); r.value = String(v); sp.forEach(function(s, i){ s.classList.toggle("sel", i === v); }); };
};
TY.optionsDialog = function(o){
  var doc = document, win = window;
  if (!doc.getElementById("ty-opt-css")) { var st = doc.createElement("style"); st.id = "ty-opt-css";
    st.textContent = "#tyo{position:fixed;inset:0;z-index:9000;background:rgba(3,8,16,.4)}#tyo .tyo-box{position:absolute;width:min(94vw,520px);max-height:calc(100vh - 16px);overflow:auto;background:#0c1426;border:2px solid #2f6fb5;border-radius:12px;padding:12px 14px;box-shadow:0 10px 40px rgba(0,0,0,.6);color:var(--ink,#e8eefc);font:16px/1.3 Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif}#tyo .tyo-h{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;font-size:15.2px}#tyo .tyo-x{border:0;background:none;color:var(--mute,#8fa3c7);font-size:16px;cursor:pointer;padding:2px 6px}#tyo .tyo-r{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:7px 0;border-top:1px solid #1d2c4a}#tyo .tyo-l{font-size:13.6px;flex:1 1 0;min-width:0}#tyo .tyo-l .tyo-m{line-height:1.3;font-size:11.5px;margin-top:1px;color:var(--mute,#8fa3c7)}#tyo .tyo-c{display:flex;align-items:center;gap:6px;flex:0 0 auto;flex-wrap:nowrap;white-space:nowrap;justify-content:flex-end;font-size:13.1px}#tyo button{border:1px solid #2f4a78;background:#14233f;color:#9fd8ff;border-radius:999px;min-width:26px;min-height:26px;font-size:12.8px;cursor:pointer;padding:0 10px;font-family:inherit}#tyo button.sel{background:#2f6fb5;color:#fff;border-color:#7ec8ff}#tyo input{width:3.6em;text-align:center;border:1px solid #2f4a78;background:#0b1424;color:var(--ink,#e8eefc);border-radius:8px;font-size:13.6px;font-weight:700;padding:3px 2px;-moz-appearance:textfield}#tyo input::-webkit-outer-spin-button,#tyo input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}#tyo .tyo-f{display:flex;justify-content:flex-end;padding-top:8px;border-top:1px solid #1d2c4a}#tyo .tyo-done{background:#1f7a4a;color:#fff;border-color:#4cd07d;padding:0 18px}";
    st.textContent += "#tyo .tyo-sl{display:inline-block;width:220px;max-width:100%;vertical-align:middle}#tyo .tyo-sl input{width:100%;margin:0;accent-color:#2f6fb5;cursor:pointer}#tyo .tyo-sll{display:flex;justify-content:space-between;font-size:.75rem;color:#9fb0cc;margin-top:2px}#tyo .tyo-sll span{cursor:pointer;padding:0 2px}#tyo .tyo-sll span{opacity:.6}#tyo .tyo-sll span.sel{font-weight:800;opacity:1;text-decoration:underline;text-underline-offset:3px}";
    st.textContent += "#tyo .tyo-sw{position:relative;width:46px;height:26px;border-radius:999px;border:1.5px solid #4a5a7a;background:#1a2438;padding:0;cursor:pointer;flex:none;transition:background .12s,border-color .12s}#tyo .tyo-sw::after{content:\"\";position:absolute;top:2.5px;left:3px;width:18px;height:18px;border-radius:50%;background:#9fb0cc;transition:transform .12s,background .12s}#tyo .tyo-sw[aria-checked=true]{background:#1f7a4a;border-color:#4cd07d}#tyo .tyo-sw[aria-checked=true]::after{transform:translateX(20px);background:#fff}#tyo .tyo-sw:focus-visible{outline:2px solid #6fb3ff;outline-offset:2px}";
    (doc.head || doc.documentElement).appendChild(st); }
  if (TY.hold && !doc.__tyoHold) { doc.__tyoHold = 1; TY.hold(".tyo-step"); }
  if (optOpen) optOpen.close();
  var ov = doc.createElement("div"); ov.id = "tyo"; var bx = doc.createElement("div"); bx.className = "tyo-box"; bx.setAttribute("role", "dialog"); bx.setAttribute("aria-label", o.title); ov.appendChild(bx);
  function mk(tag, cls, txt){ var e = doc.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  var hd = mk("div", "tyo-h"); var ttl = mk("b", ""); var gp = mk("span", "tyo-grip", "\u283F"); gp.style.cssText = "color:#8b9ab5;margin-right:6px;font-size:16px"; ttl.appendChild(gp); ttl.appendChild(doc.createTextNode(o.title)); hd.appendChild(ttl); hd.style.cursor = "move"; hd.style.touchAction = "none"; hd.title = "Drag to move this window, so you can see the changes behind it"; hd.style.userSelect = "none"; var xb = mk("button", "tyo-x", "\u2715"); xb.type = "button"; xb.setAttribute("aria-label", "Close"); hd.appendChild(xb); bx.appendChild(hd);
  if (o.width) bx.style.width = "min(94vw," + o.width + "px)";   /* a wider dialog when a row needs room, e.g. a preview */
  var syncs = [], api = {};
  function close(){ doc.removeEventListener("keydown", onKey, true); if (ov.parentNode) ov.parentNode.removeChild(ov); if (optOpen === api) optOpen = null; }
  function onKey(ev){ if (ev.key === "Escape") { ev.stopPropagation(); close(); } }
  doc.addEventListener("keydown", onKey, true); xb.onclick = close; ov.addEventListener("click", function(ev){ if (ev.target === ov) close(); });
  o.rows.forEach(function(r){ var row = mk("div", "tyo-r"), l = mk("div", "tyo-l"); l.appendChild(mk("b", "", r.label)); if (r.hint) { var hm = mk("div", "tyo-m"); if (typeof r.hint === "function") r.hint(hm); else hm.textContent = r.hint; l.appendChild(hm); } row.appendChild(l); var c = mk("div", "tyo-c"); row.appendChild(c);
    if (r.wide) { row.style.flexDirection = "column"; row.style.alignItems = "stretch"; l.style.flex = "0 0 auto"; c.style.flexWrap = "wrap"; c.style.whiteSpace = "normal"; c.style.justifyContent = "flex-start"; c.style.width = "100%"; }   /* a full-width row, e.g. a preview */
    if (r.sticky) { row.style.position = "sticky"; row.style.top = "-12px"; row.style.zIndex = "2"; row.style.background = "#0c1426"; } bx.appendChild(row); var s = r.build(c); if (s) syncs.push(s); });
  var fr = mk("div", "tyo-f"), dn = mk("button", "tyo-done", "Done"); dn.type = "button"; dn.onclick = close; fr.appendChild(dn); bx.appendChild(fr);
  api.sync = function(){ syncs.forEach(function(f){ f(); }); }; api.close = close; api.isOpen = function(){ return !!ov.parentNode; };
  /* drag by the title bar: the window can be moved anywhere on the page. After the first move the dimming goes and the page behind stays usable, so the changes can be watched live (Esc, the cross or Done close it). */
  (function(){ var sx, sy, bl, bt, drag = false;
    hd.addEventListener("pointerdown", function(e){ if (e.target === xb || e.button > 0) return; drag = true; sx = e.clientX; sy = e.clientY; bl = bx.offsetLeft; bt = bx.offsetTop; try { hd.setPointerCapture(e.pointerId); } catch (x) {} e.preventDefault(); });
    hd.addEventListener("pointermove", function(e){ if (!drag) return; var vw = win.innerWidth, vh = win.innerHeight, w = bx.offsetWidth, h = Math.min(bx.offsetHeight, vh - 16);
      bx.style.left = Math.round(Math.max(8 - w + 80, Math.min(bl + e.clientX - sx, vw - 80))) + "px"; bx.style.top = Math.round(Math.max(8, Math.min(bt + e.clientY - sy, vh - 40))) + "px";
      ov.style.background = "transparent"; ov.style.pointerEvents = "none"; bx.style.pointerEvents = "auto"; bx.style.maxHeight = "calc(100vh - " + (parseInt(bx.style.top, 10) + 8) + "px)"; });
    function up(){ drag = false; } hd.addEventListener("pointerup", up); hd.addEventListener("pointercancel", up); })();
  doc.body.appendChild(ov); api.sync();
  var q = o.anchor ? o.anchor.getBoundingClientRect() : {left: 8, bottom: 8}, vw = win.innerWidth, vh = win.innerHeight, w = bx.offsetWidth, h = bx.offsetHeight;
  bx.style.left = Math.round(Math.max(8, Math.min(q.left, vw - w - 8))) + "px"; var ty = q.bottom + 8; if (ty + h > vh - 8) ty = Math.max(8, vh - 8 - h); bx.style.top = Math.round(ty) + "px";
  optOpen = api; return api;
};

TY.layoutPref = function(){ var v = ""; try { v = JSON.parse(localStorage.getItem(TY.LAYOUT_KEY)) || ""; } catch (e) {} return ["auto", "phone", "tablet", "pc"].indexOf(v) > -1 ? v : "auto"; };
TY.layoutSet = function(v){ try { localStorage.setItem(TY.LAYOUT_KEY, JSON.stringify(v)); } catch (e) {} };
/* the size to use now: "phone", "tablet" or "pc" (Auto decides from the window width) */
TY.layout = function(){ var p = TY.layoutPref(), w = window.innerWidth; return p === "auto" ? (w < 560 ? "phone" : w < 1000 ? "tablet" : "pc") : p; };
TY.onLayout = function(fn){ window.addEventListener("storage", function(e){ if (e.key === TY.LAYOUT_KEY) fn(); }); window.addEventListener("resize", fn); };

/* ---- Kyber activation ---- */
var KC = {green:["#3ddc97", "#06251a"], blue:["#4aa3ff", "#041a33"], purple:["#b072ff", "#1a0636"], yellow:["#ffd23f", "#2a2000"], red:["#ff5a5a", "#2a0508"], orange:["#ff9a3d", "#2a1300"], white:["#f2f5fa", "#0a1020"], pink:["#ff7fc8", "#33001f"], black:["#2a2f3d", "#e8eef8"]};
/* the last rebirth in the game (50 now; the data file says when it grows, like 55): read from the path data, else from the saved copy the Path Guide keeps, else 50 */
TY.maxRb = function(){ var P = W.PATHS_DATA, n = (P && +P.maxRebirth) || (W.TY_META && +W.TY_META.maxRebirth); if (!n && P && P.paths) { Object.keys(P.paths).forEach(function(p){ Object.keys(P.paths[p]).forEach(function(r){ if (+r > (n || 0)) n = +r; }); }); } if (!n) { var d = ls("tycoon.derived.v1"); n = d && +d.maxrb; } return n > 50 ? n : 50; };
TY.colors = function(){ var c = (W.PATHS_DATA && W.PATHS_DATA.kyberColors) || (W.TY_META && W.TY_META.kyberColors); if (c && c.length) return c; var d = ls("tycoon.derived.v1"); return (d && d.kcolors) || []; };
TY.kyName = function(i){ var c = TY.colors(); return i >= 0 && i < c.length ? c[i] : ""; };
TY.kyAll = function(){ var o = ls(TY.KY_KEY); return o && typeof o === "object" ? o : {}; };
TY.kyGet = function(d){ var v = TY.kyAll()[d]; return typeof v === "number" ? v : -1; };       /* -1 = inactive */
TY.kySet = function(d, i){ var o = TY.kyAll(); if (i === null || i < 0) delete o[d]; else o[d] = i; try { localStorage.setItem(TY.KY_KEY, JSON.stringify(o)); } catch (e) {} };
TY.kyClear = function(){ try { localStorage.removeItem(TY.KY_KEY); } catch (e) {} };
TY.kyStyle = function(i){ var n = (TY.kyName(i) || "").toLowerCase(), c = KC[n] || ["#aab4c0", "#10161e"]; return c; };
/* "Kyber · Green" for a requirement or an active color; "Kyber · inactive" when i is -1 and inactive is true */
TY.kyBadge = function(i, inactive, cls){
  var b = mk("span", "ty-kb" + (cls ? " " + cls : "") + (inactive ? " ty-kin" : ""));
  if (inactive) { b.innerHTML = POWER + "Kyber · inactive"; return b; }
  var c = TY.kyStyle(i); b.style.background = c[0]; b.style.color = c[1]; b.appendChild(mk("i")); b.appendChild(document.createTextNode("Kyber" + (TY.kyName(i) ? " · " + TY.kyName(i) : ""))); return b;
};
/* the verdict for a held Kyber droid against a needed color index (need -1 = any activation is fine) */
TY.kyVerdict = function(d, need){
  var a = TY.kyGet(d);
  if (a < 0) return {state:"inactive", have:-1};
  if (need >= 0 && a < need) return {state:"low", have:a};
  return {state:"ok", have:a};
};
/* small bordered chip: icon then the number (used where space is tight, e.g. inside pills). kind: rb | cry */
TY.iconNum = function(kind, n, title){
  var s = mk("span", "ty-in " + kind), im = mk("img"), b = mk("b"); s.style.setProperty("--bc", {cry: "#c28bff", chip: "#4aa3ff", cr: "#e0a93b"}[kind] || "#00fc70");
  im.src = kind === "rb" ? (TY.imgBase || "../images/") + "rebirth.svg" : kind === "chip" ? (TY.imgBase || "../images/") + "chips-128.png" : kind === "cr" ? (TY.imgBase || "../images/") + "credits-128.png" : (TY.imgBase || "../images/") + "kyber_crystal-128.png"; im.alt = "";
  b.textContent = String(n); s.appendChild(im); s.appendChild(b); s.title = title || ({rb: "Rebirth ", chip: "Chips: ", cr: "Credits: "}[kind] || "Kyber crystals: ") + n; return s;
};
/* the standard bordered bubble around the upgrade arrow */
TY.upBubble = function(){ var b = mk("span", "ty-in"); b.style.setProperty("--bc", "#4aa3ff"); b.style.padding = "0 3px"; b.innerHTML = '<svg viewBox="3 2 18 20" width="11" height="13" style="display:block"><path d="M12 2 3 13h5.5v9h7v-9H21z" fill="#2bb3f0" stroke="#04121c" stroke-width="1"/></svg>'; return b; };
/* the standard step pill: [up arrow] [rebirths it clears] Variant [chips] [crystals]; o = {v, kc, rbs:[..], chips:"54k", cry:7, up:true, off:true (inactive Kyber icon)} */
TY.stepPill = function(o){
  var VN = ["Default","Gold","Diamond","Rainbow","Beskar","Galactic","Stellar","Kyber"], e = mk("span", "ty-sp"), c = (o.v === 7 && o.kc >= 0) ? TY.kyStyle(o.kc) : (TY.VPAL[o.v] || TY.VPAL[0]);
  e.style.background = c[0]; e.style.color = c[1];
  if (o.up) e.appendChild(TY.upBubble());
  (o.rbs || []).forEach(function(r){ e.appendChild(TY.iconNum("rb", r)); });
  if (o.off) { var ib = TY.kyOff(); ib.removeAttribute("title"); ib.style.cursor = "inherit"; var sv = ib.querySelector("svg"); if (sv) { sv.setAttribute("width", "11"); sv.setAttribute("height", "11"); } e.appendChild(ib); }
  e.appendChild(W.document.createTextNode(o.name || VN[o.v]));
  if (o.chips) e.appendChild(TY.iconNum("chip", o.chips)); if (o.cry) e.appendChild(TY.iconNum("cry", o.cry));
  return e;
};
/* ---- the standard hover card for a needed variant (Path Guide Next/Future, Sandcrawler, Fusion Plan) ----
   o = {d, rar, r, v, kc, c (chips), k (crystals), from (variant held, -1 none), cov (already covered), note}
   It says what the pill is, from which rebirth, and what every number on it means. */
var RARCOL = {Common:"#8b9ab5", Rare:"#2bb3f0", Epic:"#b88cff", Legendary:"#f0a02b", Mythic:"#ff6b8a", Iconic:"#ffd84a"};
/* the two sides of the Sandcrawler notification's Show slider: what the path needs, or the Sandcrawler tab's own view */
TY.sdColors = {need: "#ff9a6b", view: "#5aa8ff"};
TY.rarColor = function(r){ return RARCOL[r] || "#8b9ab5"; };
/* the trait badge, the one look for every trait icon (images/*_trait.png): a beveled badge with a flat tip and a silver edge. The icon inside is always black so it can be read.
   level: 0 Default (silver gray), 1 Gold, 2 Diamond, 3 Rainbow, or "iconic" (orange, for the Iconic traits); src = the icon file; size = badge width in px (default 32) */
TY.traitBadge = function(src, level, tip, size){
  var ic = level === "iconic", W = size || 32, H = Math.round(W * 27 / 32), P = "polygon(9% 0,91% 0,100% 13%,60% 100%,40% 100%,0 13%)";
  var fill = ic ? "#f6a21e" : level === 0 ? "#9aa0ad" : (VPAL[level] || VPAL[3])[0], edge = ic ? "#ffd84a" : "#c4c9d4";
  var d = mk("span", "ty-tb"); d.style.cssText = "position:relative;display:inline-block;width:" + W + "px;height:" + H + "px;flex:none;margin:0 2px;vertical-align:middle";
  var o = mk("span"), ed = "drop-shadow(1.5px 0 0 " + edge + ") drop-shadow(-1.5px 0 0 " + edge + ") drop-shadow(0 1.5px 0 " + edge + ") drop-shadow(0 -1.5px 0 " + edge + ")";
  o.style.cssText = "position:absolute;left:1px;top:1px;width:" + (W - 2) + "px;height:" + (H - 2) + "px;filter:" + ed;
  var n = mk("span"); n.style.cssText = "display:block;width:100%;height:100%;clip-path:" + P + ";background:" + fill; o.appendChild(n); d.appendChild(o);
  var im = mk("img"); im.alt = ""; im.onerror = function(){ im.style.display = "none"; }; im.src = src;
  var wh = "drop-shadow(1px 0 0 #fff) drop-shadow(-1px 0 0 #fff) drop-shadow(0 1px 0 #fff) drop-shadow(0 -1px 0 #fff)", iz = Math.round(W * 22 / 32);
  im.style.cssText = "position:absolute;left:" + Math.round((W - iz) / 2) + "px;top:1px;width:" + iz + "px;height:" + iz + "px;pointer-events:none;filter:brightness(0)" + (ic ? "" : " " + wh); d.appendChild(im);
  if (tip && TY.attachTip) { d.setAttribute("data-noon", "1"); TY.attachTip(d, function(){ var t = mk("div"); t.textContent = tip; return t; }, "#2bb3f0"); }
  return d;
};
/* ---- traits on a droid: the traits it can roll (data/traits_data.js) and the one the player picked, with an optional lock (tycoon.droidtraits.v1 = {droidName: {t: trait, lk: 1}}) ---- */
TY.TL_KEY = "tycoon.droidtraits.v1";
function tnrm(x){ return String(x || "").toLowerCase().replace(/0/g, "o").replace(/[^a-z0-9]/g, ""); }
var NOICON = ["Credit Per Second Multiplier", "Upgrade Chip Bonus", "Mission Efficiency", "Passive Credits", "Overclocked", "Fusion Preservation"];  /* Iconic droids can't roll these (Guides > Droid Traits) */
/* the traits this droid can have: its own Iconic trait (only its own), then the regular and Rainbow-only ones. Mission Efficiency only on Astromechs. Iconic droids can't roll six of them. */
TY.traitsFor = function(name, cls){
  var T = W.TRAITS, out = [], k = tnrm(name), ico = TY.isIconic(name); if (!T) return out;
  (T.ic || []).forEach(function(t){ if (tnrm(t.droid) === k) out.push({n: t.n, f: t.f, kind: "ic", d: t.d, slot: t.slot, droid: t.droid}); });
  (T.reg || []).forEach(function(t){ if (ico && NOICON.indexOf(t.n) > -1) return; if (t.slot === "Astromech" && cls && cls !== "Astromech") return; out.push({n: t.n, f: t.f, kind: "reg", d: t.d, slot: t.slot, lv: t.lv, note: t.note}); });
  (T.rb || []).forEach(function(t){ if (ico && NOICON.indexOf(t.n) > -1) return; out.push({n: t.n, f: t.f, kind: "rb", d: t.d, slot: t.slot}); });
  return out;
};
TY.droidTraits = function(){ var a = ls(TY.TL_KEY); return a && typeof a === "object" && !Array.isArray(a) ? a : {}; };
TY.traitOf = function(name){ var r = TY.droidTraits()[name]; return r && r.t ? {t: r.t === "Critical Chance" ? "Crit Rate" : r.t, lk: !!r.lk} : null; };
/* trait = a trait name, or "" for None; lock keeps the choice (and the lock flag only counts while a trait is set) */
TY.setTrait = function(name, trait, lock){
  var a = TY.droidTraits(); if (!trait) delete a[name]; else a[name] = lock ? {t: trait, lk: 1} : {t: trait};
  try { localStorage.setItem(TY.TL_KEY, JSON.stringify(a)); } catch (e) { return false; } return true;
};
/* A trait lives on the droid you have: each station holds its own copy's trait (slot.tr), so two Mice can differ and a new droid starts at None.
   Iconic droids (one copy only) keep the name-based trait above. */
function bmRead(){ try { var v = JSON.parse(W.localStorage.getItem("baseMap.v2")); return v && v.slots ? v : {slots: {}}; } catch (e) { return {slots: {}}; } }
TY.trNorm = function(r){ return r && r.t ? {t: r.t === "Critical Chance" ? "Crit Rate" : r.t, lk: !!r.lk} : null; };
TY.slotTrait = function(code){ var s = bmRead().slots[code]; return s ? TY.trNorm(s.tr) : null; };
TY.copies = function(name){ var o = [], sl = bmRead().slots; Object.keys(sl).forEach(function(c){ var s = sl[c]; if (s && s.d === name && s.k !== "blueprint") o.push({code: c, tr: TY.trNorm(s.tr)}); }); return o; };
TY.setSlotTrait = function(code, trait, lock){ var v = bmRead(), s = v.slots[code]; if (!s) return false; if (!trait) delete s.tr; else s.tr = lock ? {t: trait, lk: 1} : {t: trait}; try { W.localStorage.setItem("baseMap.v2", JSON.stringify(v)); } catch (e) { return false; } return true; };
/* the trait to show for a droid name: an Iconic droid's own, else the first copy that has one */
TY.traitShown = function(name){ if (TY.isIconic(name)) return TY.traitOf(name); var c = TY.copies(name); for (var i = 0; i < c.length; i++) if (c[i].tr) return c[i].tr; return null; };
/* once: the old per-name traits move onto the droids you have (each copy gets the trait; Iconic droids keep the name entry) */
TY.traitMigrate = function(){ try {
  if (W.localStorage.getItem("tycoon.trslot.v1")) return; var a = TY.droidTraits(), v = bmRead(), ch = false, left = {};
  Object.keys(a).forEach(function(n){ if (TY.isIconic(n)) { left[n] = a[n]; return; } Object.keys(v.slots).forEach(function(c){ var s = v.slots[c]; if (s && s.d === n && s.k !== "blueprint" && !s.tr) { s.tr = JSON.parse(JSON.stringify(a[n])); ch = true; } }); });
  if (ch) W.localStorage.setItem("baseMap.v2", JSON.stringify(v));
  W.localStorage.setItem(TY.TL_KEY, JSON.stringify(left)); W.localStorage.setItem("tycoon.trslot.v1", "1");
} catch (e) {} };
/* Super Rebirth: every droid loses its trait, except the Iconic droids */
TY.traitsSuperRebirth = function(){ try { var v0 = bmRead(), c0 = false; Object.keys(v0.slots).forEach(function(c){ var s = v0.slots[c]; if (s && s.tr && !TY.isIconic(s.d)) { delete s.tr; c0 = true; } }); if (c0) W.localStorage.setItem("baseMap.v2", JSON.stringify(v0)); } catch (e) {}
  var a = TY.droidTraits(), ch = false; Object.keys(a).forEach(function(n){ if (!TY.isIconic(n)) { delete a[n]; ch = true; } }); if (ch) try { localStorage.setItem(TY.TL_KEY, JSON.stringify(a)); } catch (e) {} };
TY.traitFind = function(name, cls, tn){ var r = null; TY.traitsFor(name, cls).forEach(function(t){ if (t.n === tn) r = t; }); return r; };
/* the hover card of one trait */
TY.traitCard = function(t, extra){
  var w = mk("div"), VN = ["Default", "Gold", "Diamond", "Rainbow"], h = mk("div"); h.appendChild(mk("b", "", t.n)); h.lastChild.style.color = t.kind === "ic" ? "#ffd84a" : "#e8eef8"; w.appendChild(h);
  function ln(x){ var d = mk("div", "", x); d.style.marginTop = "3px"; w.appendChild(d); return d; }
  if (t.kind === "ic") ln("Iconic trait of " + t.droid + (t.slot ? ". Works in: " + t.slot : ""));
  else if (t.kind === "rb") ln("Rainbow only" + (t.slot ? ". Works in: " + t.slot : ""));
  else if (t.slot) ln("Works in: " + t.slot);
  if (t.d) ln(t.d);
  if (t.lv && t.lv.length) { var l = ln(t.lv.map(function(v, i){ return VN[i] + " " + v; }).join(", ")); l.style.color = "#8b9ab5"; }
  if (t.note) { var n = ln(t.note); n.style.color = "#8b9ab5"; }
  if (extra) { var e = ln(extra); e.style.color = "#f0b429"; }
  return w;
};
/* the full trait card (hover on a trait badge): picture, name, what it does, the four levels, and a short suggestion. ctx = {droid, cls, lk} */
TY.traitCardRich = function(t, ctx){
  ctx = ctx || {}; var w = mk("div"), ic = t.kind === "ic", LN = ["Default", "Gold", "Diamond", "Rainbow"];
  w.style.cssText = "min-width:250px;max-width:310px";
  function box(css){ var d = mk("div"); d.style.cssText = css; w.appendChild(d); return d; }
  var hd = box("display:flex;align-items:center;gap:8px;margin-bottom:6px");
  hd.appendChild(TY.traitBadge(t.f, ic ? "iconic" : 3, "", 38));
  var hb = mk("div"); var nm = mk("b", "", t.n); nm.style.cssText = "display:block;font-size:1.02em;color:" + (ic ? "#ffd84a" : "#e8eef8"); hb.appendChild(nm);
  var sub = mk("span", "", ic ? "Iconic trait of " + t.droid : t.kind === "rb" ? "Rainbow only" : "Trait"); sub.style.cssText = "font-size:.8em;color:#8b9ab5"; hb.appendChild(sub); hd.appendChild(hb);
  if (t.d) { var ds = box("margin:2px 0 6px;color:#e8eef8"); ds.textContent = t.lv && t.lv.length ? "Gives " + t.lv[0] + " to " + t.lv[t.lv.length - 1] + " " + t.d : t.d; }
  if (t.slot) { var sl = box("font-size:.85em;color:#8b9ab5;margin-bottom:6px"); sl.textContent = "Works in: " + t.slot; }
  if (t.lv && t.lv.length) {
    var gr = box("display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-bottom:6px");
    t.lv.forEach(function(v, i){ var c = mk("div"); c.style.cssText = "text-align:center;border:1px solid #2a3550;border-radius:6px;padding:3px 2px;background:#0f1626";
      var a = mk("div", "", LN[i]); a.style.cssText = "font-size:.7em;color:#8b9ab5"; c.appendChild(a);
      var b = mk("b", "", v); if (i === 3) { b.style.cssText = "background:" + VPAL[3][0] + ";-webkit-background-clip:text;background-clip:text;color:transparent"; } else b.style.color = i === 0 ? "#c9d2e0" : VPAL[i][0]; c.appendChild(b); gr.appendChild(c); });
  }
  var tips = [];
  if (ctx.droid && TY.isIconic && TY.isIconic(ctx.droid) && !ic) { var own = TY.traitsFor(ctx.droid, ctx.cls || "").filter(function(x){ return x.kind === "ic"; })[0]; if (own) tips.push("Its own Iconic trait, " + own.n + ", is the recommended pick for " + ctx.droid + "."); }
  if (t.best) tips.push("Best on " + t.best);
  if (t.lv && t.lv.length === 4) tips.push("A higher level gives more: " + t.lv[3] + " at Rainbow against " + t.lv[0] + " at Default. Re-roll at the Trait Scanner for a better level" + (ctx.lk ? " (this trait is locked, so unlock it first in the game)." : "."));
  if (ctx.lk) { var lk = box("font-size:.85em;color:#f0b429;margin-top:4px"); lk.textContent = "Locked: it is not re-rolled at the Trait Scanner."; }
  if (tips.length) { var tb = box("margin-top:6px;padding-top:6px;border-top:1px solid #2a3550;font-size:.88em;color:#c9d2e0"); var th = mk("b", "", "Suggestion"); th.style.cssText = "display:block;color:#f0b429;margin-bottom:2px"; tb.appendChild(th); tips.forEach(function(x){ var d = mk("div", "", x); d.style.marginTop = "2px"; tb.appendChild(d); }); }
  return w;
};
/* the trait picker of a droid (Droidex card): a drop-down with None and the traits it can roll; once one is picked, its badge and a small lock show next to it */
TY.traitPicker = function(name, cls, onChange, src){
  var rd = src ? src.get : function(){ return TY.traitOf(name); }, wr = src ? src.set : function(t, l){ TY.setTrait(name, t, l); };   /* src: the trait of one copy (a station) instead of the droid name */
  if (!TY._tpCss) { TY._tpCss = 1; var st = W.document.createElement("style"); st.textContent = ".ty-tp{display:flex;align-items:center;gap:6px;flex-wrap:nowrap}.ty-tp .dd{flex:1 1 auto;min-width:0;height:32px;display:flex;align-items:center;gap:6px;border-radius:6px;border:1.5px solid #3a4a66;background:#10161e;color:#e8eef8;font-family:inherit;font-weight:600;font-size:.76rem;padding:0 8px 0 4px;cursor:pointer;text-align:left}.ty-tp .dd:hover{border-color:#6a7ea0}.ty-tp .dd .pnm{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ty-tp .dd .par{flex:none;opacity:.6;font-size:.7rem}.ty-tp .dd .pem{width:28px;flex:none}.ty-dl{position:fixed;z-index:9050;overflow-y:auto;background:#0a1020;border:1.5px solid #f0b429;border-radius:8px;box-shadow:0 6px 22px #000c;padding:3px}.ty-dl button{display:flex;align-items:center;gap:8px;width:100%;box-sizing:border-box;min-height:34px;padding:2px 8px 2px 4px;border:0;border-radius:6px;background:transparent;color:#e8eef8;font-family:inherit;font-weight:600;font-size:.76rem;text-align:left;cursor:pointer}.ty-dl button:hover,.ty-dl button.on{background:#1a2438}.ty-dl button.on{outline:1.5px solid #f0b429}.ty-dl .pem{width:28px;flex:none;text-align:center;color:#8b9ab5}.ty-dl .ptx{display:flex;flex-direction:column;min-width:0;gap:1px;flex:1 1 auto}.ty-dl .ptx .pl2{display:flex;gap:9px;font-size:.66rem;font-weight:700}.ty-dl .ptx .pl2.pd{color:#8b9ab5;font-weight:500;white-space:normal;line-height:1.25}.ty-dl .phd{display:flex;gap:9px;padding:3px 8px 4px 40px;font-size:.62rem;font-weight:700;letter-spacing:.03em;border-bottom:1px solid #24304f;margin-bottom:2px}.ty-dl .psf{color:#8b9ab5;font-weight:500;font-size:.68rem;margin-left:auto;white-space:nowrap}.ty-dl .psf.rc{color:#ffd84a;font-weight:700}"; W.document.head.appendChild(st); }
  var row = mk("div", "ty-tp"), list = TY.traitsFor(name, cls), cur = rd();
  if (cur && !TY.traitFind(name, cls, cur.t)) { wr("", 0); cur = null; }
  var dd = mk("button", "dd"); dd.type = "button"; dd.setAttribute("aria-haspopup", "listbox"); dd.setAttribute("aria-label", "Trait of " + name);
  var lkw = mk("span"); row.appendChild(dd); row.appendChild(lkw);
  var panel = null;
  function closeList(){ if (!panel) return; panel.remove(); panel = null; W.removeEventListener("keydown", onKey, true); W.document.removeEventListener("pointerdown", onDown, true); W.removeEventListener("blur", closeList); W.removeEventListener("resize", closeList); W.document.removeEventListener("scroll", onScroll, true); }
  function onScroll(e){ if (panel && e.target && panel.contains && (e.target === panel || panel.contains(e.target))) return; closeList(); }
  function onKey(e){ if (e.key === "Escape") { e.stopImmediatePropagation(); e.preventDefault(); closeList(); } }
  function onDown(e){ if (panel && !panel.contains(e.target) && !dd.contains(e.target)) { closeList(); var sw = function(ev){ ev.stopPropagation(); ev.preventDefault(); W.removeEventListener("click", sw, true); }; W.addEventListener("click", sw, true); setTimeout(function(){ W.removeEventListener("click", sw, true); }, 400); } }
  function pick(v){ wr(v, 0); closeList(); paint(); if (onChange) onChange(); }
  function openList(){
    if (panel) { closeList(); return; }
    panel = mk("div", "ty-dl"); panel.setAttribute("role", "listbox");
    var LC = ["#9aa0ad", VPAL[1][0], VPAL[2][0], "#c58cff"], LN = ["Default", "Gold", "Diamond", "Rainbow"];
    function item(v, badge, label, suf, rc, t){
      var b = mk("button"); b.type = "button"; b.setAttribute("role", "option"); if ((cur ? cur.t : "") === v) b.className = "on";
      if (badge) b.appendChild(badge); else b.appendChild(mk("span", "pem", "\u2014"));
      var tx = mk("span", "ptx"), l1 = mk("span", ""); l1.appendChild(document.createTextNode(label)); if (suf) l1.appendChild(mk("span", "psf" + (rc ? " rc" : ""), "  " + suf)); tx.appendChild(l1);
      if (t && t.lv) { var l2 = mk("span", "pl2"); t.lv.forEach(function(x, i){ var q = mk("span", "", x); q.style.color = LC[i]; q.title = LN[i]; if (i === 3) q.style.cssText += ";background:" + VPAL[3][0] + ";-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent"; l2.appendChild(q); }); tx.appendChild(l2); }
      else if (t && t.d) tx.appendChild(mk("span", "pl2 pd", (t.kind === "rb" ? "Rainbow only: " : "") + t.d));
      b.appendChild(tx);
      if (t && TY.attachTip) { b.setAttribute("data-noon", "1"); TY.attachTip(b, function(){ return TY.traitCard(t); }, "#f0b429", true); }   /* data-noon: the hover card must not add the class "on" here, it marks the picked row */
      else if (!t) { var nt = "No trait on this droid."; if (TY.attachTip) TY.attachTip(b, function(){ return mk("div", "", nt); }, "#f0b429", true); }
      b.addEventListener("click", function(e){ e.stopPropagation(); pick(v); }); panel.appendChild(b);
    }
    var hd = mk("div", "phd"); LN.forEach(function(n, i){ var q = mk("span", "", n); q.style.color = LC[i]; if (i === 3) q.style.cssText += ";background:" + VPAL[3][0] + ";-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent"; hd.appendChild(q); }); panel.appendChild(hd);
    item("", null, "None");
    list.forEach(function(t){ item(t.n, TY.traitBadge(t.f, t.kind === "ic" ? "iconic" : 3, null, 26), t.n, t.kind === "ic" ? "Iconic (Recommended)" : "", t.kind === "ic", t); });
    W.document.body.appendChild(panel);
    var r = dd.getBoundingClientRect(), vh = W.innerHeight, below = vh - r.bottom - 8, above = r.top - 8, up = below < 220 && above > below, mh = Math.max(120, Math.min(360, up ? above : below));
    panel.style.left = Math.max(4, Math.min(r.left, W.innerWidth - Math.max(r.width, 320) - 4)) + "px"; panel.style.width = Math.max(r.width, 320) + "px"; panel.style.maxHeight = mh + "px";
    if (up) panel.style.bottom = (vh - r.top + 3) + "px"; else panel.style.top = (r.bottom + 3) + "px";
    var on = panel.querySelector(".on"); if (on && on.scrollIntoView) on.scrollIntoView({block: "nearest"});
    W.addEventListener("keydown", onKey, true); W.document.addEventListener("pointerdown", onDown, true); W.addEventListener("blur", closeList); W.addEventListener("resize", closeList); W.document.addEventListener("scroll", onScroll, true);
  }
  dd.addEventListener("click", function(e){ e.stopPropagation(); openList(); });
  function paint(){
    cur = rd(); dd.innerHTML = ""; lkw.innerHTML = "";
    if (cur) { var t = TY.traitFind(name, cls, cur.t); dd.appendChild(TY.traitBadge(t.f, t.kind === "ic" ? "iconic" : 3, null, 26)); dd.appendChild(mk("span", "pnm", t.n)); }
    else { dd.appendChild(mk("span", "pem", "\u2014")); dd.appendChild(mk("span", "pnm", "None")); }
    dd.appendChild(mk("span", "par", "\u25BE"));
    if (!cur) return;
    lkw.appendChild(TY.traitLockBtn(cur.lk, function(v){ wr(cur.t, v); paint(); if (onChange) onChange(); }));
  }
  paint(); return row;
};
/* the small lock of a trait (same look as the droid lock) */
TY.traitLockBtn = function(on, fn){
  var tx = on ? "Trait locked.\nThe Trait Scanner will not re-roll this droid: the game says the trait is locked.\nAll traits clear at a Super Rebirth, except on Iconic droids.\nTap to unlock." : "Tap to lock this trait on the droid.\nA locked trait can't be re-rolled at the Trait Scanner.\nAll traits clear at a Super Rebirth, except on Iconic droids.";
  var b = TY.lockBtn(on, fn, "this trait", false, tx);
  b.setAttribute("aria-label", on ? "Trait locked: tap to unlock" : "Tap to lock this trait");
  return b;
};
TY.vpill = function(v, kc, iconic){
  var VN = ["Default","Gold","Diamond","Rainbow","Beskar","Galactic","Stellar","Kyber"], e = mk("span", "ty-vp"), c = (v === 7 && kc >= 0) ? TY.kyStyle(kc) : (TY.VPAL[v] || TY.VPAL[0]);
  e.style.background = c[0]; e.style.color = c[1]; e.textContent = iconic && v === 0 ? "Iconic" : VN[v]; return e;
};
TY.needCard = function(o){
  function nt(i){ i.removeAttribute("title"); return i; }
  var w = mk("div"), VN = ["Default","Gold","Diamond","Rainbow","Beskar","Galactic","Stellar","Kyber"];
  function ln(){ var d = mk("div"); d.style.marginTop = "3px"; for (var i = 0; i < arguments.length; i++) { var x = arguments[i]; if (x == null) continue; d.appendChild(typeof x === "string" ? W.document.createTextNode(x) : x); } w.appendChild(d); return d; }
  var nm = mk("b", "", o.d); nm.style.color = TY.rarColor(o.rar); nm.style.marginRight = "6px";
  var h = ln(); h.style.marginTop = "0"; h.appendChild(nm); h.appendChild(TY.vpill(o.v, o.kc, o.iconic));
  if (o.v === 7 && o.kc >= 0 && TY.kyName(o.kc)) { var kn = mk("span", "", " " + TY.kyName(o.kc)); kn.style.color = "#8b9ab5"; h.appendChild(kn); }
  ln("Needed for rebirth ", nt(TY.iconNum("rb", o.r)));
  if (o.cov) ln("Covered by what you hold", o.from >= 0 ? " " : null, o.from >= 0 ? TY.vpill(o.from, -1) : null);
  else {
    if (o.from >= 0 && !o.cov) ln("You hold ", TY.vpill(o.from, -1), o.c || o.k ? " now" : "");
    if (o.c) ln("Chips to upgrade it" + (o.from >= 0 ? " from " + VN[o.from] : "") + " ", nt(TY.iconNum("chip", o.cs || o.c)));
    if (o.k) ln("Crystals to activate it once ", nt(TY.iconNum("cry", o.k)));
    if (!o.c && !o.k) ln("No chips or crystals needed for this one");
  }
  if (o.note) { var n = ln(o.note); n.style.color = "#8b9ab5"; }
  return w;
};
/* give a pill the standard card instead of the plain browser text (hover only, so a tap still does what the pill does) */
TY.needTip = function(anchor, o){ anchor.removeAttribute("title"); anchor.style.cursor = anchor.style.cursor || "help"; TY.attachTip(anchor, function(){ return TY.needCard(o); }, "#1f7a63", true); };

/* icon with its number as a small badge on the lower-right corner. kind: rb | cry | lock | up */
TY.badgeIc = function(kind, n, o){
  o = o || {}; var size = o.size || 18, base = TY.imgBase || "../images/";
  if (kind === "lock" || kind === "up") { /* icon and number together inside one bordered chip */
    var col0 = o.color || (kind === "lock" ? "#f0b429" : "#4aa3ff"), c = mk("span", "ty-in gl"), g0 = mk("span", "g"), b0 = mk("b", "", String(n));
    c.style.setProperty("--bc", col0);
    if (kind === "up") g0.innerHTML = '<svg viewBox="3 2 18 20" width="12" height="14"><path d="M12 2 3 13h5.5v9h7v-9H21z" fill="' + col0 + '"/></svg>'; else g0.textContent = "\uD83D\uDD12";
    c.appendChild(g0); c.appendChild(b0); c.title = o.title || (kind === "lock" ? "Locked until Rebirth " : "Upgrade needed for Rebirth ") + n; return c;
  }
  var s = mk("span", "ty-bi" + (size >= 24 ? " lg" : "") + ((kind === "lock" || kind === "up") ? " sep" : "")); s.style.setProperty("--bs", size + "px");
  var col = o.color || (kind === "cry" ? "#c28bff" : kind === "lock" ? "#f0b429" : kind === "up" ? "#4aa3ff" : "#00fc70"); s.style.setProperty("--bc", col);
  if (kind === "rb" || kind === "cry") { var im = mk("img"); im.src = kind === "rb" ? (TY.imgBase || "../images/") + "rebirth.svg" : (TY.imgBase || "../images/") + "kyber_crystal-128.png"; im.alt = ""; s.appendChild(im); }
  else { var g = mk("span", "g"); if (kind === "up") g.innerHTML = '<svg viewBox="0 0 24 24" width="' + size + '" height="' + size + '"><path d="M12 2 3 13h5.5v9h7v-9H21z" fill="' + col + '" stroke="#0b1220" stroke-width="1.2" stroke-linejoin="round"/></svg>'; else g.textContent = "\uD83D\uDD12"; s.appendChild(g); }
  if (n !== null && n !== undefined) { var b = mk("span", "n"); b.textContent = String(n); s.appendChild(b); }
  s.title = o.title || ({rb: "Rebirth ", cry: "Kyber crystals: ", lock: "Locked until Rebirth ", up: "Upgrade needed for Rebirth "}[kind] + n);
  return s;
};
TY.crystal = function(n, per){
  if (!per) return TY.iconNum("cry", n);
  var s = mk("span", "ty-cry"), im = mk("img"); im.src = (TY.imgBase || "../images/") + "kyber_crystal-128.png"; im.alt = ""; s.title = "Kyber crystals"; s.appendChild(im); s.appendChild(document.createTextNode(String(n) + (per ? " per roll" : ""))); return s;
};
/* record a droid as bought at the Sandcrawler (sandcrawler.v1, per path). mode "better" raises the lowest copy instead of adding one. */
TY.addBought = function(path, d, mode, v){
  var sc; try { sc = JSON.parse(localStorage.getItem("sandcrawler.v1") || "{}"); } catch (e) { sc = {}; }
  sc.bought = sc.bought || {}; sc.bought[path] = sc.bought[path] || {};
  var b = sc.bought[path][d]; b = b === undefined ? [] : Array.isArray(b) ? b.slice() : [b];
  if (mode === "better" && b.length) { var li = 0; b.forEach(function(x, i){ if (x < b[li]) li = i; }); b[li] = v; } else b.push(v);
  sc.bought[path][d] = b; try { localStorage.setItem("sandcrawler.v1", JSON.stringify(sc)); } catch (e) {}
};
/* after a purchase: open the Base Map pop-up so the blueprint can be given its location (station or holder). The hub sets TY.onPlace; a page inside the hub asks the hub. */
TY.placeNext = function(d, v, q){
  var cls = ""; try { (W.BASE_DROIDS || []).forEach(function(x){ if (x["Droid Name"] === d) cls = x.Class; }); } catch (e) {}
  var g = ({Worker: "worker", Astromech: "astromech", Battle: "battle", Protocol: "lounges"})[cls] || "worker", ar = q ? {l: q.left, t: q.top, r: q.right, b: q.bottom} : null;
  if (TY.onPlace) TY.onPlace(d, v, g, ar); else if (W.parent !== W) W.parent.postMessage({type: "place-open", d: d, v: v, group: g, rect: ar, from: ""}, "*");
};
/* "Acquired <droid>; select variant:" popup next to a tapped icon: the variant row + the Kyber row, saved as bought at the Sandcrawler (sandcrawler.v1, per path).
   o: {path, mode:"add"|"better", sug:variant to highlight, done:function after saving} */
TY.acquirePick = function(d, anchor, o){
  o = o || {}; var doc = W.document, path = o.path, S0;
  if (!path) { try { path = String((JSON.parse(localStorage.getItem("tycoon.game.v1") || "{}")).path || "1"); } catch (e) { path = "1"; } }
  var sh = doc.getElementById("ty-acq");
  if (!sh) {
    var st = doc.createElement("style"); st.textContent = "#ty-acq{position:fixed;inset:0;background:transparent;z-index:99999}#ty-acq[hidden]{display:none}#ty-acq .ty-ac{position:absolute;background:#0c1426;border:2px solid var(--pop,#2bb3f0);border-radius:10px;padding:7px;width:max-content;max-width:min(540px,calc(100% - 12px));box-shadow:0 10px 28px #000d,0 0 22px 3px var(--popg,#2bb3f099)}#ty-acq .ty-at{font-size:12px;color:#8b9ab5;font-weight:400}#ty-acq .ty-av{display:block;margin-top:4px}#ty-acq .ty-kr{margin:6px 0 0}"; doc.head.appendChild(st);
    sh = mk("div"); sh.id = "ty-acq"; sh.hidden = true; var c0 = mk("div", "ty-ac"); c0.appendChild(mk("div", "ty-at")); c0.appendChild(mk("div", "ty-av")); sh.appendChild(c0); doc.body.appendChild(sh);
    sh.addEventListener("click", function(e){ if (e.target === sh) sh.hidden = true; }); doc.addEventListener("keydown", function(e){ if (e.key === "Escape" && !sh.hidden) sh.hidden = true; });
  }
  var c = sh.firstChild, box = c.lastChild; c.firstChild.textContent = o.title || ((o.mode === "better" ? "Upgraded " : "Bought ") + d + "; which variant?"); box.innerHTML = "";
  function apply(v){ var q0 = o.rect || null; if (!q0) try { q0 = c.getBoundingClientRect(); } catch (e) {} TY.addBought(path, d, o.mode, v); sh.hidden = true; if (o.done) o.done(); if (o.mode !== "better" && !o.noPlace) TY.placeNext(d, v, q0); }   /* bought: the variant is known, so the station pick follows right away; Esc there leaves it Unassigned */
  if (o.demo) { /* a sample in the guide: pick a variant, but nothing is saved anywhere */
    c.firstChild.textContent = "Sample: bought " + d + "; which variant?";
    box.appendChild(TY.varRow(-1, function(i){ sh.hidden = true; if (o.done) o.done(i); }, {nowrap: true, sug: o.sug === undefined ? 0 : o.sug}));
    var dn = mk("div", "ty-at", "This is a sample: nothing is saved. In the real bar the Kyber row is here too."); dn.style.marginTop = "5px"; box.appendChild(dn);
  } else {
  box.appendChild(TY.varRow(-1, function(i){ if (i === 7) TY.kySet(d, -1); apply(i); }, {nowrap: true, sug: o.sug === undefined ? 0 : o.sug}));
  box.appendChild(TY.kyRow(d, function(){ sh.hidden = true; if (o.done) o.done(); }, function(){ apply(7); }));
  }
  sh.hidden = false;
  var vw = W.innerWidth, vh = W.innerHeight, cw = c.offsetWidth, ch = c.offsetHeight, q = o.rect || null; if (!q) { try { q = anchor && anchor.getBoundingClientRect(); } catch (e) {} } if (q && !q.width && !q.height && !q.left && !q.top) q = null;   /* an icon that is not on the screen any more: no anchor */
  if (!q) { c.style.left = Math.max(6, (vw - cw) / 2) + "px"; c.style.top = Math.max(6, vh - ch - 8) + "px"; return; }
  var left = Math.max(6, Math.min(q.left, vw - cw - 6)), top = q.bottom + 4;
  if (top + ch > vh - 6) top = q.top - ch - 4 >= 6 ? q.top - ch - 4 : Math.max(6, vh - ch - 6);
  c.style.left = left + "px"; c.style.top = top + "px";
};
/* a row of buttons to record the result of an activation: Inactive, then every color. onChange runs after saving. */
TY.kyRow = function(d, onChange, ensureKyber){
  var row = mk("div", "ty-kr"), cur = TY.kyGet(d); var li = mk("span", "l"), lim = mk("img"); lim.src = (TY.imgBase || "../images/") + "kyber_crystal-128.png"; lim.alt = ""; lim.className = "ty-kri"; li.title = "Kyber crystal state"; li.appendChild(lim); li.appendChild(document.createTextNode(" Kyber")); row.appendChild(li);
  var all = [["Inactive", -1]].concat(TY.colors().map(function(c, i){ return [c, i]; }));
  all.forEach(function(x){
    var b = mk("button", x[1] === cur ? "cur" : "", x[0]); b.type = "button";
    if (x[1] >= 0) { var c = TY.kyStyle(x[1]); b.style.background = c[0]; b.style.color = c[1]; b.style.borderColor = c[0]; }
    b.addEventListener("click", function(e){ e.stopPropagation(); if (x[1] >= 0 && ensureKyber) ensureKyber(); TY.kySet(d, x[1]); if (onChange) onChange(); });
    row.appendChild(b);
  });
  return row;
};

/* ---------- History: one list of what changed (every page), so any single change can be brought back ----------
   The saved data of the game is watched where it is written: each change is compared with what was there before and kept as
   "what happened" (for the list) plus "how to put it back" (a few small before/after values). The last 30 are kept in
   "tycoon.history.v1". Bringing one back changes only that one thing and leaves everything after it alone. */
TY.HIST_KEY = "tycoon.history.v1";
(function(){
  var KEYS = {"pathGuide.v1": 1, "baseMap.v2": 1, "sandcrawler.v1": 1, "tycoon.game.v1": 1, "tycoon.kyber.v1": 1}, EXTRA = {"cantinaTraders.v1": 1};   /* EXTRA: only kept while a labeled action (a reset) is running */
  var LS = W.localStorage, oSet = Storage.prototype.setItem, oRem = Storage.prototype.removeItem, oGet = Storage.prototype.getItem;
  var CAP = 30, GAP = 700, LABEL = null, LABEL_T = 0, cbs = [];
  function J(s){ try { var v = JSON.parse(s); return v && typeof v === "object" ? v : {}; } catch (e) { return {}; } }
  function eq(a, b){ return JSON.stringify(a === undefined ? null : a) === JSON.stringify(b === undefined ? null : b); }
  function load(){ try { var h = JSON.parse(oGet.call(LS, TY.HIST_KEY)); return Array.isArray(h) ? h : []; } catch (e) { return []; } }
  function keysOf(a, b){ var m = {}; Object.keys(a).concat(Object.keys(b)).forEach(function(k){ m[k] = 1; }); return Object.keys(m); }
  function diff(key, o, n){
    var ev = [], ops = [];
    function op(p, b, a){ if (!eq(b, a)) ops.push({k: key, p: p, b: b, a: a}); }
    if (key === "pathGuide.v1" || key === "tycoon.game.v1") {
      if (key === "pathGuide.v1") {
        var oo = o.owned || {}, no = n.owned || {};
        keysOf(oo, no).forEach(function(d){ var a = oo[d], b = no[d]; if (eq(a, b)) return; op(["owned", d], a, b); ev.push(b === undefined ? {e: "own-", d: d, v: a} : a === undefined ? {e: "own+", d: d, v: b} : {e: "ownv", d: d, f: a, v: b}); });
        var oc = o.cred || {}, nc = n.cred || {};
        keysOf(oc, nc).forEach(function(k){ if (!!oc[k] === !!nc[k]) { return; } op(["cred", k], oc[k], nc[k]); ev.push({e: "cr", r: parseInt(String(k).split(":")[1], 10), on: !!nc[k]}); });
      }
      if (!eq(o.rb, n.rb) && n.rb !== undefined) { op(["rb"], o.rb, n.rb); if (o.rb !== undefined) ev.push({e: "rb", f: o.rb, v: n.rb}); }
      if (!eq(o.path, n.path) && n.path !== undefined) { op(["path"], o.path, n.path); if (o.path !== undefined) ev.push({e: "path", f: o.path, v: n.path}); }
    } else if (key === "baseMap.v2") {
      var so = o.slots || {}, sn = n.slots || {}, rem = [], add = [];
      keysOf(so, sn).forEach(function(c){ var a = so[c], b = sn[c]; if (eq(a, b)) return; op(["slots", c], a, b);
        if (a && b && a.d === b.d && a.v === b.v && a.k === b.k) return;
        if (a && a.d) rem.push({d: a.d, v: a.v, k: a.k, c: c}); if (b && b.d) add.push({d: b.d, v: b.v, k: b.k, c: c}); });
      rem.forEach(function(r){ for (var i = 0; i < add.length; i++) { var a = add[i]; if (!a.u && a.d === r.d && a.v === r.v && a.k === r.k) { a.u = 1; r.u = 1; ev.push({e: "mv", d: r.d, v: r.v, k: r.k, c: r.c, t: a.c}); break; } } });
      rem.forEach(function(r){ if (!r.u) ev.push({e: "rm", d: r.d, v: r.v, k: r.k, c: r.c}); });
      add.forEach(function(a){ if (!a.u) ev.push({e: "pl", d: a.d, v: a.v, k: a.k, c: a.c}); });
    } else if (key === "sandcrawler.v1") {
      var bo = o.bought || {}, bn = n.bought || {};
      keysOf(bo, bn).forEach(function(pth){ var po = bo[pth] || {}, pn = bn[pth] || {};
        keysOf(po, pn).forEach(function(d){ var a = po[d], b = pn[d], aa = a === undefined ? [] : [].concat(a), bb = b === undefined ? [] : [].concat(b);
          if (eq(aa.slice().sort(), bb.slice().sort())) return; op(["bought", pth, d], a, b);
          var left = aa.slice(); bb.forEach(function(v){ var i = left.indexOf(v); if (i >= 0) left.splice(i, 1); else ev.push({e: "buy+", d: d, v: v}); }); left.forEach(function(v){ ev.push({e: "buy-", d: d, v: v}); }); }); });
    } else if (key === TY.KY_KEY) {
      keysOf(o, n).forEach(function(d){ var a = o[d], b = n[d]; if (eq(a, b)) return; op([d], a, b); ev.push({e: "ky", d: d, f: a, v: b}); });
    }
    return {ev: ev, ops: ops};
  }
  function record(key, oldS, newS){
    var labelled = !!(LABEL && Date.now() - LABEL_T < 1500);
    if (EXTRA[key]) {
      if (!labelled) return;
      var a0 = oldS == null ? undefined : J(oldS), b0 = newS == null ? undefined : J(newS); if (eq(a0, b0)) return;
      return put({ev: [], ops: [{k: key, p: [], b: a0, a: b0}]}, labelled);
    }
    var r = diff(key, oldS == null ? {} : J(oldS), newS == null ? {} : J(newS));
    if (!r.ops.length || (!r.ev.length && !labelled)) return;
    put(r, labelled);
  }
  function put(r, labelled){
    var h = load(), now = Date.now(), cur = h[0], lab = labelled ? LABEL : null;
    if (!(cur && now - cur.t < GAP && (cur.l || null) === lab)) { cur = {id: now.toString(36) + Math.floor(Math.random() * 1296).toString(36), t: now, ev: [], ops: []}; if (lab) cur.l = lab; h.unshift(cur); }
    cur.t = now;
    r.ev.forEach(function(e){ var s = JSON.stringify(e); if (!cur.ev.some(function(x){ return JSON.stringify(x) === s; }) && !(e.e === "rb" || e.e === "path" ? cur.ev.some(function(x){ return x.e === e.e && x.f === e.f && x.v === e.v; }) : false)) cur.ev.push(e); });
    r.ops.forEach(function(op){ var s = JSON.stringify([op.k, op.p]), f = null; cur.ops.forEach(function(x){ if (JSON.stringify([x.k, x.p]) === s) f = x; }); if (f) f.a = op.a; else cur.ops.push(op); });
    cur.ops = cur.ops.filter(function(op){ return !eq(op.b, op.a); });
    if (!cur.ops.length) h.shift();
    h.splice(CAP); try { oSet.call(LS, TY.HIST_KEY, JSON.stringify(h)); } catch (e) {}
    cbs.forEach(function(fn){ try { fn(); } catch (e) {} });
  }
  Storage.prototype.setItem = function(k, v){
    if (this === LS && (KEYS[k] || EXTRA[k])) { var o = oGet.call(this, k); oSet.call(this, k, v); try { record(k, o, String(v)); } catch (e) {} return; }
    return oSet.apply(this, arguments);
  };
  Storage.prototype.removeItem = function(k){
    if (this === LS && (KEYS[k] || EXTRA[k])) { var o = oGet.call(this, k); oRem.call(this, k); try { record(k, o, null); } catch (e) {} return; }
    return oRem.apply(this, arguments);
  };
  function getAt(key, p){ var raw = oGet.call(LS, key); if (!p.length) return raw == null ? undefined : J(raw); var v = J(raw); for (var i = 0; i < p.length; i++) { if (v === undefined || v === null || typeof v !== "object") return undefined; v = v[p[i]]; } return v; }
  function setAt(op, val){
    if (!op.p.length) { if (val === undefined) LS.removeItem(op.k); else LS.setItem(op.k, JSON.stringify(val)); return; }
    var root = J(oGet.call(LS, op.k)), o = root;
    for (var i = 0; i < op.p.length - 1; i++) { if (!o[op.p[i]] || typeof o[op.p[i]] !== "object") o[op.p[i]] = {}; o = o[op.p[i]]; }
    var last = op.p[op.p.length - 1]; if (val === undefined) delete o[last]; else o[last] = val;
    LS.setItem(op.k, JSON.stringify(root));
  }
  TY.hist = {
    list: load,
    label: function(t){ LABEL = t; LABEL_T = Date.now(); },
    on: function(fn){ cbs.push(fn); },
    /* "done": it is already back as it was; "pend": it can be brought back; "conf": something there has changed since */
    status: function(e){ var d = 0, c = 0; (e.ops || []).forEach(function(op){ var cur = getAt(op.k, op.p); if (eq(cur, op.b)) d++; else if (!eq(cur, op.a)) c++; }); return c ? "conf" : (d === (e.ops || []).length ? "done" : "pend"); },
    /* what is there now where this change happened (so the list can say "WS4 now holds X") */
    conflicts: function(e){ var out = []; (e.ops || []).forEach(function(op){ var cur = getAt(op.k, op.p); if (!eq(cur, op.b) && !eq(cur, op.a)) out.push({op: op, now: cur}); }); return out; },
    apply: function(e, force){
      if (!force && TY.hist.status(e) === "conf") return {conf: TY.hist.conflicts(e)};
      /* a droid put back on a station must not look like a new craft to the Sandcrawler (it would use up a purchase): tell it the droid was already counted */
      try {
        var VL = W.VARIANTS || [], gm = J(oGet.call(LS, "tycoon.game.v1")), P = String(gm.path || "1"), S = J(oGet.call(LS, "sandcrawler.v1")), bump = false;
        (e.ops || []).forEach(function(op){ if (op.k === "baseMap.v2" && op.p[0] === "slots" && op.b && op.b.d && !eq(getAt(op.k, op.p), op.b)) { S.seen = S.seen || {}; S.seenV = S.seenV || {}; S.seen[P] = S.seen[P] || {}; S.seenV[P] = S.seenV[P] || {}; S.seen[P][op.b.d] = (S.seen[P][op.b.d] || 0) + 1; (S.seenV[P][op.b.d] = S.seenV[P][op.b.d] || []).push(VL.indexOf(op.b.v)); bump = true; } });
        if (bump) LS.setItem("sandcrawler.v1", JSON.stringify(S));
      } catch (x) {}
      (e.ops || []).forEach(function(op){ var cur = getAt(op.k, op.p); if (eq(cur, op.b)) return; setAt(op, op.b); });
      return {ok: true};
    },
    clear: function(){ try { oRem.call(LS, TY.HIST_KEY); } catch (e) {} cbs.forEach(function(fn){ try { fn(); } catch (e2) {} }); }
  };
  W.addEventListener("storage", function(e){ if (e.key === TY.HIST_KEY) cbs.forEach(function(fn){ try { fn(); } catch (e2) {} }); });
})();

/* ---------- the "Missing Requirements" hover card (one card for the Path Guide's Next line and the hub's Path Guide bar) ----------
   o = {r, items:[{d, rar, v, kc, c, k, iconic, h, ke, locs:[{code,bp}], tip(el)}], cr: credits needed or 0, crOn}
   h = the highest variant you hold (-1 none), ke = Kyber color you hold (-1 inactive). */
TY.missCard = function(o){
  var n = mk("div"), P = TY.VPAL, VN = TY.vnames();
  function fN(x){ if (x < 1000) return String(x); if (x < 10000) return (Math.round(x / 100) / 10) + "k"; if (x < 1000000) return Math.round(x / 1000) + "k"; return (Math.round(x / 100000) / 10) + "M"; }
  function nameOf(vi, kc){ return VN[vi] + (vi === 7 && kc >= 0 ? " " + TY.kyPlus(kc) : ""); }
  function chip(vi, kc, ic){ var kcs = (vi === 7 && kc >= 0) ? TY.kyStyle(kc) : null, c = kcs || P[vi] || P[0], t = mk("span", "ty-v", (vi === 0 && ic) ? "Iconic" : nameOf(vi, kc)); t.style.cssText = "background:" + c[0] + ";color:" + c[1] + ";display:inline-flex;align-items:center;gap:4px;padding:1px 8px;border-radius:6px;font-weight:700"; return t; }
  function row(){ var x = mk("div", "ing"); x.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:2px 0"; for (var i = 0; i < arguments.length; i++) if (arguments[i]) x.appendChild(typeof arguments[i] === "string" ? document.createTextNode(arguments[i]) : arguments[i]); return x; }
  function head(t){ var h = mk("div", "sub", t); h.style.cssText = "text-transform:uppercase;letter-spacing:.06em;font-size:10.5px;margin-top:6px"; return h; }
  function credits(){
    n.appendChild(head("Credits"));
    var cr = mk("div", "rec"), st2 = mk("span", "", o.crOn ? "\u2713 marked as ready" : "not marked yet"); st2.style.color = o.crOn ? "#58e096" : "#ffdf82";
    var crp = TY.iconNum("cr", String(o.cr));
    if (o.openTimer) { crp.style.cursor = "pointer"; crp.setAttribute("role", "button"); crp.tabIndex = 0; crp.title = "Credits: " + o.cr + "\nTap to open the Rebirth Credit Timer (Tools tab) with this goal"; crp.style.outline = "1px dashed #8a6d1c"; crp.style.outlineOffset = "2px";
      crp.addEventListener("click", function(e){ e.stopPropagation(); e.preventDefault(); if (TY.tipHide) TY.tipHide(); o.openTimer(); });
      crp.addEventListener("keydown", function(e){ if (e.key === "Enter" || e.key === " ") { e.preventDefault(); crp.click(); } }); }
    cr.appendChild(row(crp, st2)); n.appendChild(cr);
    n.appendChild(mk("div", "rule", o.crOn ? "The credits pill is green. Tap it again to undo." : "When you have the credits, tap the credits pill next to Next so it turns green. Once the droids are ready too, this button changes to Ready for Rebirth." + (o.openTimer ? " Tap the credits pill here to work out how long until you have them." : "")));
    }
  n.appendChild(mk("h4", "", "Missing Requirements"));
  if (o.cr && o.openTimer) credits();
  if (o.items.length) n.appendChild(head("Droids"));
  o.items.forEach(function(q){
    var rec = mk("div", "rec"), nm = mk("b", "", q.d); nm.style.color = TY.rarColor(q.rar || ""); var need = chip(q.v, q.kc, q.iconic);
    if (q.c) need.appendChild(TY.iconNum("chip", fN(q.c))); if (q.k) need.appendChild(TY.iconNum("cry", q.k));
    if (q.tip) q.tip(need);
    rec.appendChild(row(nm, need));
    if ((q.locs && q.locs.length) || q.h >= 0) {
      var held;
      if (q.h >= 7) { if (q.ke < 0) { held = mk("span", "ty-v", "Kyber"); held.style.cssText = "background:#2a2f3a;color:#e8ecf4;display:inline-flex;align-items:center;gap:3px;padding:1px 8px;border-radius:6px;font-weight:700"; held.insertBefore(TY.kyOff(), held.firstChild); } else held = chip(7, q.ke, q.iconic); }
      else held = chip(Math.max(0, q.h), -1, q.iconic);
      var items = [mk("span", "", "You have"), held];
      (q.locs || []).slice().sort(function(a, b){ return (b.v || 0) - (a.v || 0); }).forEach(function(c){ items.push(TY.loc(c.code, c.bp ? "Blueprint at " : "Working at ")); });
      if (!(q.locs || []).length) items.push(mk("span", "", "(Unassigned: bought, no location yet)"));
      rec.appendChild(row.apply(null, items));
      if ((q.locs || []).length && !(q.locs || []).some(function(c){ return !c.bp; }) && q.h >= 0) { var hn = mk("div", "", "Only the blueprint is in " + (q.locs || []).map(function(c){ return c.code; }).join(", ") + ". Craft it in a working station: a blueprint in a holder does not count for the rebirth."); hn.style.cssText = "margin-top:3px;color:#ffb3b3;font-size:.8em"; rec.appendChild(hn); }
    } else {
      var no = TY.notOwned(); no.style.height = "18px"; no.style.width = "auto"; rec.appendChild(row(no, "Not owned yet. Talk to the Jawa: tap when you have bought it."));
    }
    n.appendChild(rec);
  });
  if (o.cr && !o.openTimer) credits();   /* with a tappable credits pill it goes first (above), so the pointer reaches it before the droid rows, which have hover cards of their own */
  return n;
};
})();
