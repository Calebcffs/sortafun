/* bday.js - one day only (2 Dec 2026, Singapore time): the word "hive" glitches,
 * bursts into bees, and the hive welcomes back xinle the queen bee for her 27th.
 * Loaded by index.html (Game of the Day turns into Word Hive) and anagram.html
 * (the h1). Every other day it does nothing. Preview any day with #bday.
 */
(function () {
  var DAY = "2026-12-02";
  if (new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10) !== DAY && !/bday/.test(location.hash)) return;
  if (document.documentElement.classList.contains("panic")) return;

  var NAME = "xinle";
  var INK = "#1d1b2e";

  /* ---------------- the target word ---------------- */
  var target, word;
  var gotd = document.getElementById("gotd");
  if (gotd && window.GAMES && window.thumb) {
    // homepage: today's game of the day is word hive, whatever the rotation says
    var hv = GAMES.filter(function (g) { return g.id === "hive"; })[0];
    if (!hv) return;
    gotd.href = hv.url;
    gotd.innerHTML = '<span class="thumb">' + thumb("hive") + "</span>" +
      '<div><h3>Word <span class="bd-g" data-t="Hive">Hive</span></h3><p>' + hv.blurb +
      '</p><span class="play-big">PLAY NOW! &#9654;</span></div>';
    word = "Hive";
  } else {
    var h1 = document.querySelector(".wrap > h1");
    if (!h1 || !/hive/.test(h1.textContent)) return;
    h1.innerHTML = 'word <span class="bd-g" data-t="hive">hive</span>';
    word = "hive";
  }
  target = document.querySelector(".bd-g");

  /* ---------------- styles ---------------- */
  var HEX = "data:image/svg+xml," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="56" height="97" viewBox="0 0 56 97">' +
    '<path d="M28 0 L56 16 L56 48 L28 64 L0 48 L0 16 Z M28 64 L28 97" fill="none" stroke="#c98a00" stroke-width="2" opacity=".35"/></svg>');
  var css = document.createElement("style");
  css.textContent = [
    ".bd-g{position:relative;display:inline-block;white-space:nowrap;will-change:transform}",
    ".bd-g::before,.bd-g::after{content:attr(data-t);position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;opacity:0}",
    ".bd-g.on::before,.bd-g.on::after{opacity:.85}",
    ".bd-g::before{color:#ff2bd6;transform:translate(var(--rx,0),0);clip-path:inset(var(--a,0) 0 var(--b,60%) 0)}",
    ".bd-g::after{color:#00e5ff;transform:translate(var(--cx,0),0);clip-path:inset(var(--c,50%) 0 var(--d,0) 0)}",
    ".bd-g.hot{color:#ffc400;text-shadow:0 0 12px #ffc400,0 0 28px #ff9d00}",
    ".bd-crown{display:inline-block;margin-left:.2em;animation:bdBob 2.4s ease-in-out infinite}",
    ".bd-shake{animation:bdShake .12s linear infinite}",
    "@keyframes bdShake{0%{transform:translate(2px,-1px)}25%{transform:translate(-3px,2px)}50%{transform:translate(1px,3px)}75%{transform:translate(-2px,-2px)}100%{transform:translate(3px,1px)}}",
    ".bd-scan{position:fixed;inset:0;z-index:99980;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(0,0,0,.13) 0 1px,transparent 1px 3px);opacity:0;transition:opacity .4s}",
    ".bd-bar{position:fixed;left:0;width:100%;z-index:99981;pointer-events:none;-webkit-backdrop-filter:invert(1) hue-rotate(90deg);backdrop-filter:invert(1) hue-rotate(90deg)}",
    ".bd-pop{position:fixed;z-index:99982;pointer-events:none;font:12px/1.35 Consolas,'Courier New',monospace;background:#0b0b14;color:#ffd84a;border:2px solid #ffd84a;padding:6px 9px;box-shadow:4px 4px 0 #ff2bd6;max-width:72vw;white-space:nowrap}",
    ".bd-pop b{color:#ff5f87}",

    "#bd{position:fixed;inset:0;z-index:99990;overflow:hidden;font-family:'Lilita One','Arial Black',sans-serif;color:" + INK + ";-webkit-user-select:none;user-select:none}",
    "#bd .bg{position:absolute;inset:0;opacity:0;transition:opacity 1.6s ease;background:url(\"" + HEX + "\"),radial-gradient(circle at 50% 42%,#fffbe0 0,#ffe27a 45%,#ffb300 100%)}",
    "#bd.lit .bg{opacity:1}",
    "#bd canvas{position:absolute;inset:0;width:100%;height:100%;background:transparent!important;border:0!important;border-radius:0!important;box-shadow:none!important;margin:0!important;max-width:none!important}",
    "#bd .flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}",
    "#bd .flash.boom{animation:bdFlash .7s ease-out forwards}",
    "@keyframes bdFlash{0%{opacity:1}100%{opacity:0}}",
    "#bd .stage{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:16px;text-align:center;pointer-events:none}",
    "#bd .hello{font-size:clamp(20px,5.4vw,34px);min-height:1.3em;margin-bottom:12px;letter-spacing:.5px;color:#7a4a00;text-shadow:0 2px 0 #fff6c9}",
    "#bd .queen{width:min(62vw,270px);height:auto;transform:translateY(-130vh);overflow:visible}",
    "#bd.q .queen{animation:bdLand 1.9s cubic-bezier(.25,1.35,.5,1) forwards,bdBob 3s ease-in-out 1.9s infinite}",
    "@keyframes bdLand{0%{transform:translateY(-130vh) rotate(-14deg)}70%{transform:translateY(8px) rotate(3deg)}100%{transform:translateY(0) rotate(0)}}",
    "@keyframes bdBob{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-10px) rotate(-1.5deg)}}",
    "#bd .wing{transform-box:fill-box;transform-origin:50% 100%;animation:bdFlap .09s ease-in-out infinite alternate}",
    "@keyframes bdFlap{to{transform:scaleY(.55)}}",
    "#bd .gem{animation:bdTw 1.2s ease-in-out infinite alternate}",
    "#bd .gem:nth-of-type(2){animation-delay:.4s}#bd .gem:nth-of-type(3){animation-delay:.8s}",
    "@keyframes bdTw{to{opacity:.45}}",
    "#bd .name{font-size:clamp(40px,13vw,86px);line-height:1;margin-top:6px;background:linear-gradient(100deg,#b86b00 0,#ffcf3a 30%,#fff7c4 45%,#ffcf3a 60%,#b86b00 100%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-stroke:2px " + INK + ";filter:drop-shadow(3px 4px 0 rgba(29,27,46,.85));opacity:0;transform:scale(.3)}",
    "#bd.n .name{animation:bdPop .7s cubic-bezier(.3,1.7,.55,1) forwards,bdShine 2.6s linear .7s infinite}",
    "@keyframes bdPop{to{opacity:1;transform:scale(1)}}",
    "@keyframes bdShine{from{background-position:120% 0}to{background-position:-130% 0}}",
    "#bd .title{font-size:clamp(20px,5.6vw,34px);color:#7a4a00;opacity:0;transform:translateY(10px);transition:all .5s ease .25s}",
    "#bd.n .title{opacity:1;transform:none}",
    "#bd .hb{font-size:clamp(26px,7.6vw,52px);margin-top:10px;line-height:1.1;color:#ff4f9a;-webkit-text-stroke:1.5px " + INK + ";text-shadow:3px 3px 0 " + INK + "}",
    "#bd .hb span{display:inline-block;opacity:0;transform:translateY(40px) scale(.4)}",
    "#bd.h .hb span{animation:bdLetter .55s cubic-bezier(.3,1.8,.5,1) forwards,bdWave 1.6s ease-in-out infinite}",
    "@keyframes bdLetter{to{opacity:1;transform:none}}",
    "@keyframes bdWave{0%,100%{translate:0 0}50%{translate:0 -7px}}",
    "#bd .lyric{font-size:clamp(16px,4.6vw,24px);min-height:1.4em;color:#7a4a00;margin-top:4px}",
    "#bd .btns{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:12px;opacity:0;transform:translateY(20px);transition:all .5s ease;pointer-events:none}",
    "#bd.b .btns{opacity:1;transform:none;pointer-events:auto}",
    "#bd button{font:inherit;font-size:18px;letter-spacing:.5px;color:" + INK + ";background:#fff;border:3px solid " + INK + ";border-radius:14px;padding:10px 18px;cursor:pointer;box-shadow:4px 4px 0 " + INK + ";transition:transform .1s}",
    "#bd button:active{transform:translate(3px,3px);box-shadow:1px 1px 0 " + INK + "}",
    "#bd button.wish{background:#ff8cc0}",
    "#bd button.go{background:#ffc400}",
    "#bd .skip{position:absolute;top:12px;right:12px;font-size:14px;padding:6px 12px;border-width:2px;box-shadow:2px 2px 0 " + INK + ";opacity:.85;z-index:2}",
    "#bd.b .skip{display:none}",
    "#bd.out{transition:opacity .7s ease;opacity:0}"
  ].join("\n");
  document.head.appendChild(css);

  /* ---------------- sound (own context; only plays once the browser allows it) ---------------- */
  var AC = window.AudioContext || window.webkitAudioContext, ctx = null, master = null;
  function audio() {
    if (ctx || !AC) return ctx;
    try { ctx = new AC(); master = ctx.createGain(); master.gain.value = 0.55; master.connect(ctx.destination); } catch (e) { ctx = null; }
    return ctx;
  }
  function live() { return ctx && ctx.state === "running"; }
  function unlock() { if (audio() && ctx.state !== "running") ctx.resume().catch(function () {}); }
  audio(); unlock();
  ["pointerdown", "keydown", "touchstart"].forEach(function (ev) { window.addEventListener(ev, unlock, { capture: true, passive: true }); });

  function noiseBuf() {
    var b = ctx.createBuffer(1, ctx.sampleRate * 1.5, ctx.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return b;
  }
  var NB = null;
  function noise(t, dur, f, q, vol) {
    if (!live()) return;
    NB = NB || noiseBuf();
    var s = ctx.createBufferSource(), bp = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = NB; bp.type = "bandpass"; bp.frequency.value = f; bp.Q.value = q;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(bp); bp.connect(g); g.connect(master); s.start(t); s.stop(t + dur + 0.02);
  }
  function blip(t, f, dur, type, vol, f2) {
    if (!live()) return;
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || "square"; o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.02);
  }
  function glitchSound() {
    if (!live()) return;
    var t = ctx.currentTime;
    if (Math.random() < 0.6) noise(t, 0.05 + Math.random() * 0.08, 600 + Math.random() * 5000, 1 + Math.random() * 6, 0.25);
    if (Math.random() < 0.5) blip(t, 80 + Math.random() * 1600, 0.04 + Math.random() * 0.06, "square", 0.06);
  }
  function boom() {
    if (!live()) return;
    var t = ctx.currentTime;
    blip(t, 150, 0.9, "sine", 0.6, 32);
    noise(t, 0.8, 400, 0.6, 0.6);
    noise(t, 0.4, 3000, 0.8, 0.25);
  }
  var drone = null;
  function buzz(on) {
    if (!live()) return;
    var t = ctx.currentTime;
    if (on && !drone) {
      var out = ctx.createGain(), lp = ctx.createBiquadFilter();
      lp.type = "lowpass"; lp.frequency.value = 1400; lp.connect(out); out.connect(master);
      out.gain.setValueAtTime(0.0001, t); out.gain.linearRampToValueAtTime(0.7, t + 0.3);
      var oscs = [];
      for (var i = 0; i < 12; i++) {
        var o = ctx.createOscillator(), lfo = ctx.createOscillator(), lg = ctx.createGain(), g = ctx.createGain();
        o.type = "sawtooth"; o.frequency.value = 170 + Math.random() * 120;
        lfo.frequency.value = 16 + Math.random() * 14; lg.gain.value = 6 + Math.random() * 8;
        lfo.connect(lg); lg.connect(o.frequency); g.gain.value = 0.011;
        o.connect(g); g.connect(lp); o.start(t); lfo.start(t); oscs.push(o, lfo);
      }
      drone = { out: out, oscs: oscs };
    } else if (!on && drone) {
      var d = drone; drone = null;
      d.out.gain.cancelScheduledValues(t); d.out.gain.setValueAtTime(d.out.gain.value, t);
      d.out.gain.linearRampToValueAtTime(0.0001, t + 1.5);
      d.oscs.forEach(function (o) { o.stop(t + 1.6); });
    }
  }
  function droneLevel(v) { if (drone && live()) drone.out.gain.setTargetAtTime(v, ctx.currentTime, 0.4); }
  function chime() {
    if (!live()) return;
    var t = ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach(function (f, i) { blip(t + i * 0.09, f, 0.6, "triangle", 0.18); });
    noise(t + 0.4, 0.9, 7000, 1, 0.06);
  }

  // happy birthday (public domain since 2016), 8-bit, 130 bpm, 3/4
  var NOTE = { G4: 392, A4: 440, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99 };
  var BASS = { C: 130.81, G: 98, F: 87.31 };
  var SONG = [
    // [note, beats, lyric line index at its start]
    ["G4", .75, 0], ["G4", .25], ["A4", 1], ["G4", 1], ["C5", 1], ["B4", 2],
    ["G4", .75, 1], ["G4", .25], ["A4", 1], ["G4", 1], ["D5", 1], ["C5", 2],
    ["G4", .75, 2], ["G4", .25], ["G5", 1], ["E5", 1], ["C5", 1], ["B4", 1], ["A4", 3],
    ["F5", .75, 3], ["F5", .25], ["E5", 1], ["C5", 1], ["D5", 1], ["C5", 3]
  ];
  var CHORDS = [[1, "C"], [3, "G"], [3, "G"], [3, "C"], [3, "C"], [3, "F"], [2, "C"], [1, "G"], [3, "C"]];
  var LYRICS = ["happy birthday to you", "happy birthday to you", "happy birthday dear " + NAME, "happy birthday to you"];
  var singing = false, beatT0 = 0, BEAT = 60 / 130;
  function sing(onLine, onDone) {
    unlock();
    if (!audio()) { onDone(); return; }
    var go = function () {
      singing = true;
      var t0 = ctx.currentTime + 0.15, t = t0;
      beatT0 = performance.now() + 150;
      SONG.forEach(function (n) {
        var d = n[1] * BEAT;
        blip(t, NOTE[n[0]], Math.max(0.12, d * 0.92), "square", 0.09);
        blip(t, NOTE[n[0]] * 2, Math.max(0.08, d * 0.5), "triangle", 0.035);
        if (n[2] !== undefined) (function (line, at) { setTimeout(function () { onLine(line); }, at); })(n[2], (t - ctx.currentTime) * 1000);
        t += d;
      });
      var tb = t0;
      CHORDS.forEach(function (c) {
        for (var k = 0; k < c[0]; k++) {
          blip(tb + k * BEAT, BASS[c[1]], BEAT * 0.8, "triangle", 0.16);
          noise(tb + k * BEAT, 0.05, 8000, 1, k ? 0.03 : 0.06);
        }
        tb += c[0] * BEAT;
      });
      setTimeout(function () { singing = false; onDone(); }, (t - ctx.currentTime) * 1000 + 200);
    };
    if (ctx.state === "running") go(); else ctx.resume().then(go, function () { onDone(); });
  }

  /* ---------------- act 1: the glitch ---------------- */
  var ZAL = ["̶", "̷", "̸", "̴", "̵", "̐", "̑", "̓", "͒", "͛", "͆", "̚", "̖", "̗", "̩", "̫"];
  function zalgo(s, n) {
    return s.split("").map(function (c) {
      for (var i = 0; i < n; i++) c += ZAL[Math.random() * ZAL.length | 0];
      return c;
    }).join("");
  }
  var cap = word === "Hive";
  function cs(s) { return cap ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
  var STAGES = [
    [cs("hive"), cs("hiv3"), cs("h1ve"), cs("hive"), cs("hive"), cs("hivee")],
    ["HIVE", cs("hive?"), "h i v e", "bzzt", cs("hive"), "░hive░", cs("evih")],
    ["she's back", "q u e e n", "HIVE HIVE HIVE", "▒▒▒▒", "𝕙𝕚𝕧𝕖", "who's here?", "bzzzzzz", "████"],
    ["27", NAME, "QUEEN", "she's here", "BZZZZZZZZ", "27 27 27", "🐝🐝🐝", "👑"]
  ];
  var POPS = [
    "hive.exe: <b>unexpected royalty detected</b>",
    "ERR 0x1B: too many bees",
    "loading queen... 27%",
    "bzz.dll is not responding",
    "⚠ honey levels: critical",
    "do not panic. do panic.",
    "the bees know what day it is",
    "she's here.",
    "warning: crown overflow",
    "C:/HIVE/QUEEN.EXE has been found",
    "bee count: 1, 2, 27, 270, 2700",
    "please stand by. the bees are busy",
    "error: too much birthday",
    "she's coming home"
  ];

  var scan = document.createElement("div"); scan.className = "bd-scan";
  var popped = [], bars = [];

  function glitch(done) {
    var t0 = performance.now(), DUR = 7500, popAt = 1800, popI = 0;
    document.body.appendChild(scan);
    function tick() {
      var t = performance.now() - t0, k = Math.min(1, t / DUR);
      var stage = k < 0.22 ? 0 : k < 0.48 ? 1 : k < 0.74 ? 2 : 3;
      var calm = stage === 0 && Math.random() < 0.55;
      var txt;
      if (calm) txt = word;
      else {
        var list = STAGES[stage];
        txt = list[Math.random() * list.length | 0];
        if (stage >= 1 && Math.random() < 0.45) txt = zalgo(txt, stage * 2);
      }
      target.textContent = txt;
      target.setAttribute("data-t", txt);
      target.classList.toggle("on", !calm);
      target.classList.toggle("hot", stage === 3 && Math.random() < 0.6);
      var amp = 2 + k * 14;
      target.style.setProperty("--rx", (Math.random() * 2 - 1) * amp + "px");
      target.style.setProperty("--cx", (Math.random() * 2 - 1) * amp + "px");
      target.style.setProperty("--a", Math.random() * 60 + "%");
      target.style.setProperty("--b", Math.random() * 40 + "%");
      target.style.setProperty("--c", Math.random() * 60 + "%");
      target.style.setProperty("--d", Math.random() * 30 + "%");
      var sc = 1 + Math.pow(k, 2.2) * 0.9;
      target.style.transform = calm ? "" : "translate(" + (Math.random() * 2 - 1) * amp * 0.5 + "px," + (Math.random() * 2 - 1) * amp * 0.3 + "px) skewX(" + (Math.random() * 2 - 1) * k * 25 + "deg) scale(" + sc + ")";
      scan.style.opacity = stage >= 1 ? String(0.3 + k * 0.7) : "0";

      // the page itself starts going wrong
      bars.forEach(function (b) { b.remove(); }); bars = [];
      if (stage >= 1 && Math.random() < 0.25 + k * 0.6) {
        for (var i = 0; i < 1 + (k * 4 | 0); i++) {
          var b = document.createElement("div"); b.className = "bd-bar";
          b.style.top = Math.random() * 100 + "vh"; b.style.height = 3 + Math.random() * (10 + k * 50) + "px";
          document.body.appendChild(b); bars.push(b);
        }
      }
      var html = document.documentElement.style;
      html.filter = stage >= 2 && Math.random() < 0.3 ? "hue-rotate(" + (Math.random() * 360 | 0) + "deg) saturate(" + (1 + Math.random() * 2).toFixed(2) + ")" + (Math.random() < 0.15 ? " invert(1)" : "") : "";
      document.body.classList.toggle("bd-shake", stage === 3);

      if (t > popAt && popI < POPS.length) {
        var p = document.createElement("div"); p.className = "bd-pop"; p.innerHTML = POPS[popI++];
        // anywhere but over the word itself
        var tr = target.getBoundingClientRect(), px, py;
        for (var tries = 0; tries < 12; tries++) {
          px = 8 + Math.random() * (innerWidth * 0.6); py = 20 + Math.random() * (innerHeight - 60);
          if (py + 40 < tr.top - 30 || py > tr.bottom + 30) break;
        }
        p.style.left = px + "px"; p.style.top = py + "px";
        p.style.transform = "rotate(" + (Math.random() * 6 - 3) + "deg)";
        document.body.appendChild(p); popped.push(p);
        popAt = t + 640 - k * 420;
      }
      glitchSound();

      if (t < DUR) setTimeout(tick, 45 + Math.random() * (90 - k * 50));
      else {
        var r = target.getBoundingClientRect();
        bars.forEach(function (b) { b.remove(); });
        popped.forEach(function (p) { p.remove(); });
        scan.remove(); html.filter = ""; document.body.classList.remove("bd-shake");
        target.style.transform = ""; target.classList.remove("on", "hot");
        target.textContent = word; target.setAttribute("data-t", word);
        target.style.visibility = "hidden";
        done(r.left + r.width / 2, r.top + r.height / 2);
      }
    }
    tick();
  }

  /* ---------------- act 2 + 3: the bees and the queen ---------------- */
  var QUEEN =
    '<svg class="queen" viewBox="0 0 260 250" aria-hidden="true">' +
      // wings
      '<g class="wing"><ellipse cx="88" cy="92" rx="38" ry="52" transform="rotate(-28 88 92)" fill="rgba(235,248,255,.85)" stroke="' + INK + '" stroke-width="4"/></g>' +
      '<g class="wing"><ellipse cx="172" cy="92" rx="38" ry="52" transform="rotate(28 172 92)" fill="rgba(235,248,255,.85)" stroke="' + INK + '" stroke-width="4"/></g>' +
      // body
      '<ellipse cx="130" cy="168" rx="70" ry="60" fill="#ffc400" stroke="' + INK + '" stroke-width="5"/>' +
      '<path d="M66 150 Q130 168 194 150 L198 172 Q130 190 62 172 Z" fill="' + INK + '"/>' +
      '<path d="M76 196 Q130 212 184 196 L176 212 Q130 226 84 212 Z" fill="' + INK + '"/>' +
      // stinger
      '<path d="M120 226 L130 244 L140 226 Z" fill="' + INK + '"/>' +
      // sash
      '<path d="M78 128 L190 196 L182 210 L70 142 Z" fill="#ff5f9e" stroke="' + INK + '" stroke-width="3"/>' +
      '<text x="133" y="172" font-family="Lilita One,Arial Black,sans-serif" font-size="15" fill="#fff" text-anchor="middle" transform="rotate(31 133 170)">birthday queen</text>' +
      // arms waving
      '<path d="M62 160 Q36 150 30 124" fill="none" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M198 160 Q224 150 230 124" fill="none" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>' +
      // head
      '<circle cx="130" cy="88" r="50" fill="#ffd84a" stroke="' + INK + '" stroke-width="5"/>' +
      // antennae with heart tips
      '<path d="M108 44 Q96 18 80 16" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M152 44 Q164 18 180 16" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M80 22 C70 14 72 4 80 9 C88 4 90 14 80 22 Z" fill="#ff5f9e" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<path d="M180 22 C170 14 172 4 180 9 C188 4 190 14 180 22 Z" fill="#ff5f9e" stroke="' + INK + '" stroke-width="2.5"/>' +
      // crown
      '<path d="M96 50 L92 18 L112 34 L130 8 L148 34 L168 18 L164 50 Z" fill="#ffcf3a" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<rect x="95" y="44" width="70" height="10" rx="3" fill="#f0a800" stroke="' + INK + '" stroke-width="3"/>' +
      '<circle class="gem" cx="112" cy="49" r="4" fill="#4fc3ff"/><circle class="gem" cx="130" cy="49" r="4.5" fill="#ff5f9e"/><circle class="gem" cx="148" cy="49" r="4" fill="#7dff9a"/>' +
      '<circle cx="130" cy="10" r="4" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' +
      // face: sparkly eyes, cheeks, smile
      '<ellipse cx="112" cy="90" rx="9" ry="11" fill="' + INK + '"/><ellipse cx="148" cy="90" rx="9" ry="11" fill="' + INK + '"/>' +
      '<circle cx="115" cy="86" r="3.6" fill="#fff"/><circle cx="151" cy="86" r="3.6" fill="#fff"/>' +
      '<circle cx="110" cy="95" r="1.8" fill="#fff"/><circle cx="146" cy="95" r="1.8" fill="#fff"/>' +
      '<path d="M100 76 q6 -5 12 -2 M148 74 q6 -3 12 2" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' +
      '<ellipse cx="98" cy="106" rx="9" ry="6" fill="#ff8fb3" opacity=".8"/><ellipse cx="162" cy="106" rx="9" ry="6" fill="#ff8fb3" opacity=".8"/>' +
      '<path d="M116 108 Q130 124 144 108 Q130 114 116 108 Z" fill="#c8344f" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
    "</svg>";

  var hbText = "happy 27th birthday!";
  var hbHtml = hbText.split("").map(function (c, i) {
    return c === " " ? " " : '<span style="animation-delay:' + (i * 0.05).toFixed(2) + "s," + (0.6 + i * 0.07).toFixed(2) + 's">' + c + "</span>";
  }).join("");

  function show(cx, cy) {
    var root = document.createElement("div");
    root.id = "bd";
    root.setAttribute("role", "dialog");
    root.setAttribute("aria-label", "happy birthday " + NAME);
    root.innerHTML =
      '<div class="bg"></div><canvas></canvas><div class="flash"></div>' +
      '<div class="stage"><div class="hello"></div>' + QUEEN +
      '<div class="name">' + NAME + '</div><div class="title">the queen bee 👑</div>' +
      '<div class="hb">' + hbHtml + '</div><div class="lyric"></div>' +
      '<div class="btns"><button type="button" class="wish">🎂 make a wish</button><button type="button" class="go">enter your hive →</button></div></div>' +
      '<button type="button" class="skip">skip ›</button>';
    document.body.appendChild(root);
    var cv = root.querySelector("canvas"), g = cv.getContext("2d");
    var queenEl = root.querySelector(".queen"), hello = root.querySelector(".hello"), lyric = root.querySelector(".lyric");
    var dpr = Math.min(2, window.devicePixelRatio || 1), W, H;
    function size() { W = innerWidth; H = innerHeight; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    size(); window.addEventListener("resize", size);
    root.querySelector(".flash").classList.add("boom");
    boom(); buzz(true);

    // bees
    var small = W < 600, N = small ? 110 : 160, bees = [];
    for (var i = 0; i < N; i++) {
      var a = Math.random() * Math.PI * 2, sp = 400 + Math.random() * (small ? 1000 : 1800);
      var k = 10 + Math.random() * 12;
      bees.push({ x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, sz: (small ? 6 : 7) + Math.random() * 6,
        ph: Math.random() * 6.28, fr: 1.5 + Math.random(), k: k, c: 2 * Math.sqrt(k) * (0.45 + Math.random() * 0.25),
        a0: Math.random() * 6.28, r: 0.18 + Math.random() * 0.3, face: 1, tx: 0, ty: 0, ring: i < (small ? 30 : 40), hop: 0 });
    }
    // where the bees go to spell 27
    var pts = [], big27 = 200;
    (function () {
      var oc = document.createElement("canvas"), w = Math.round(W / 4), h = Math.round(H / 4);
      oc.width = w; oc.height = h;
      var o = oc.getContext("2d"), fs = Math.min(w * 0.62, h * 0.55);
      big27 = fs * 4;
      o.font = "900 " + fs + "px 'Lilita One','Arial Black',sans-serif";
      o.textAlign = "center"; o.textBaseline = "middle"; o.fillText("27", w / 2, h * 0.45);
      var d = o.getImageData(0, 0, w, h).data, area = 0;
      function ink(x, y) { x = Math.round(x); y = Math.round(y); return x >= 0 && y >= 0 && x < w && y < h && d[(y * w + x) * 4 + 3] > 128; }
      for (var i = 3; i < d.length; i += 4) if (d[i] > 128) area++;
      // an even grid over the digits, spaced so there is about one bee per spot
      var sp = Math.sqrt(area / N) * 0.97;
      for (var y = sp / 2; y < h; y += sp) for (var x = sp / 2 + ((y / sp | 0) % 2) * sp / 2; x < w; x += sp) if (ink(x, y)) pts.push([x * 4, y * 4]);
      if (pts.length > N) { var keep = []; for (var k = 0; k < N; k++) keep.push(pts[Math.floor(k * pts.length / N)]); pts = keep; }
      for (var i = pts.length - 1; i > 0; i--) { var j = Math.random() * (i + 1) | 0, t = pts[i]; pts[i] = pts[j]; pts[j] = t; }
    })();
    bees.forEach(function (b, i) { var p = pts.length ? pts[i % pts.length] : [W / 2, H / 2]; b.px = p[0]; b.py = p[1]; });
    // wander spots for bees that aren't in the queen's ring
    bees.forEach(function (b) {
      var side = Math.random();
      b.wx = side < 0.5 ? (side < 0.25 ? 0.03 + Math.random() * 0.16 : 0.81 + Math.random() * 0.16) : Math.random();
      b.wy = side < 0.5 ? 0.08 + Math.random() * 0.84 : (side < 0.75 ? 0.03 + Math.random() * 0.1 : 0.88 + Math.random() * 0.09);
    });

    var parts = [];
    var COLS = ["#ffc400", "#ff5f9e", "#fff", "#ffe27a", "#7dd3ff", "#ff9d00"];
    function confetti(x, y, n, up) {
      for (var i = 0; i < n; i++) {
        var a = up ? -Math.PI / 2 + (Math.random() - 0.5) * 1.6 : Math.random() * 6.28, sp = 200 + Math.random() * 700;
        parts.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 12,
          s: 5 + Math.random() * 7, col: COLS[Math.random() * COLS.length | 0], sh: Math.random() < 0.55 ? 0 : Math.random() < 0.6 ? 1 : 2, life: 4 + Math.random() * 2 });
      }
    }
    function rain(n) {
      for (var i = 0; i < n; i++) parts.push({ x: Math.random() * W, y: -20 - Math.random() * H * 0.5, vx: (Math.random() - 0.5) * 60, vy: 60 + Math.random() * 120,
        r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 5, s: 5 + Math.random() * 7, col: COLS[Math.random() * COLS.length | 0],
        sh: Math.random() < 0.5 ? 0 : Math.random() < 0.6 ? 1 : 2, life: 8, slow: 1 });
    }
    var sparks = [];
    function sparkle(x, y, n, spread) {
      for (var i = 0; i < n; i++) sparks.push({ x: x + (Math.random() - 0.5) * spread, y: y + (Math.random() - 0.5) * spread, t: 0, d: 0.5 + Math.random() * 0.7, s: 4 + Math.random() * 8 });
    }

    function bee(x, y, sz, flap, dir, tilt) {
      g.save(); g.translate(x, y); g.rotate(tilt); g.scale(dir, 1);
      var w = sz * (0.45 + 0.6 * Math.abs(flap));
      g.fillStyle = "rgba(240,250,255,.85)"; g.strokeStyle = INK; g.lineWidth = Math.max(1, sz * 0.1);
      g.beginPath(); g.ellipse(-sz * 0.15, -sz * 0.6, sz * 0.42, w * 0.7, -0.5, 0, 7); g.fill(); g.stroke();
      g.beginPath(); g.ellipse(sz * 0.2, -sz * 0.55, sz * 0.38, w * 0.6, 0.35, 0, 7); g.fill(); g.stroke();
      g.fillStyle = "#ffc400"; g.lineWidth = Math.max(1, sz * 0.14);
      g.beginPath(); g.ellipse(0, 0, sz * 0.9, sz * 0.62, 0, 0, 7); g.fill(); g.stroke();
      g.fillStyle = INK;
      g.fillRect(-sz * 0.4, -sz * 0.55, sz * 0.2, sz * 1.1); g.fillRect(-sz * 0.02, -sz * 0.6, sz * 0.2, sz * 1.2);
      g.beginPath(); g.moveTo(-sz * 0.88, -sz * 0.08); g.lineTo(-sz * 1.2, 0); g.lineTo(-sz * 0.88, sz * 0.08); g.fill();
      // face
      g.beginPath(); g.arc(sz * 0.52, -sz * 0.1, sz * 0.15, 0, 7); g.fill();
      g.fillStyle = "#fff"; g.beginPath(); g.arc(sz * 0.56, -sz * 0.15, sz * 0.06, 0, 7); g.fill();
      g.fillStyle = "rgba(255,110,160,.8)"; g.beginPath(); g.arc(sz * 0.58, sz * 0.18, sz * 0.12, 0, 7); g.fill();
      g.restore();
    }
    function hexagon(s) {
      g.beginPath();
      for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3; g[i ? "lineTo" : "moveTo"](Math.cos(a) * s, Math.sin(a) * s); }
      g.closePath();
    }
    function heart(s) {
      g.beginPath(); g.moveTo(0, s * 0.35);
      g.bezierCurveTo(-s * 1.1, -s * 0.4, -s * 0.4, -s * 1.1, 0, -s * 0.45);
      g.bezierCurveTo(s * 0.4, -s * 1.1, s * 1.1, -s * 0.4, 0, s * 0.35);
    }
    function star(x, y, s, a) {
      g.save(); g.translate(x, y); g.globalAlpha = a; g.fillStyle = "#fff";
      g.beginPath(); g.moveTo(0, -s); g.quadraticCurveTo(0, 0, s, 0); g.quadraticCurveTo(0, 0, 0, s);
      g.quadraticCurveTo(0, 0, -s, 0); g.quadraticCurveTo(0, 0, 0, -s); g.fill(); g.restore();
    }

    // the story, on one clock (skip jumps it ahead)
    var t0 = performance.now(), skipAdd = 0, last = t0, fired = {}, closing = false;
    function T() { return (performance.now() - t0) / 1000 + skipAdd; }
    function once(name, at, fn) { if (!fired[name] && T() >= at) { fired[name] = 1; fn(); } }
    var helloText = "welcome back to the hive,";
    function typeHello() {
      var i = 0;
      (function step() { hello.textContent = helloText.slice(0, ++i); if (i < helloText.length) setTimeout(step, 45); })();
    }

    function frame(now) {
      if (!root.isConnected) return;
      var dt = Math.min(0.05, (now - last) / 1000); last = now;
      var t = T();
      once("lit", 0.7, function () { root.classList.add("lit"); });
      once("form", 3.3, function () { droneLevel(0.45); });
      once("queen", 6.6, function () { root.classList.add("q"); typeHello(); });
      once("land", 8.3, function () {
        chime(); droneLevel(0.25);
        var r = queenEl.getBoundingClientRect(); sparkle(r.left + r.width / 2, r.top + r.height / 2, 40, r.width * 1.3);
      });
      once("name", 8.6, function () { root.classList.add("n"); var r = root.querySelector(".name").getBoundingClientRect(); confetti(r.left + r.width / 2, r.top + r.height / 2, 60); });
      once("hb", 9.6, function () { root.classList.add("h"); rain(small ? 70 : 120); });
      once("btns", 11.2, function () { root.classList.add("b"); });

      var qr = queenEl.getBoundingClientRect(), qx = qr.left + qr.width / 2, qy = qr.top + qr.height * 0.55, qR = Math.max(qr.width, 160) * 0.72;
      var beat = singing ? ((now - beatT0) / 1000 / BEAT) : 0, bounce = singing ? Math.abs(Math.sin(beat * Math.PI)) : 0;

      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);

      // a honey 27 glows in under the bees once they've spelled it
      var a27 = t < 4.3 ? 0 : t < 5.2 ? (t - 4.3) / 0.9 : t < 6.5 ? 1 : Math.max(0, 1 - (t - 6.5) / 0.6);
      if (a27 > 0) {
        g.save(); g.globalAlpha = a27 * 0.85;
        g.font = "900 " + big27 + "px 'Lilita One','Arial Black',sans-serif";
        g.textAlign = "center"; g.textBaseline = "middle";
        g.shadowColor = "rgba(255,170,0,.9)"; g.shadowBlur = 30;
        g.fillStyle = "#ffb300"; g.fillText("27", W / 2, H * 0.45);
        g.shadowBlur = 0; g.lineWidth = 5; g.strokeStyle = "rgba(122,74,0,.6)"; g.strokeText("27", W / 2, H * 0.45);
        g.restore();
      }
      for (var i = 0; i < bees.length; i++) {
        var b = bees[i], ax, ay;
        if (t < 1.1) {
          // burst: just fly, with drag
          ax = -b.vx * 1.7; ay = -b.vy * 1.7;
        } else {
          if (t < 3.3) {
            var ang = b.a0 + t * (1.6 + b.r);
            b.tx = W / 2 + Math.cos(ang) * Math.min(W, H) * (b.r + 0.08 * Math.sin(t * 2 + b.ph));
            b.ty = H * 0.47 + Math.sin(ang) * Math.min(W, H) * b.r * 0.8;
          } else if (t < 6.6) {
            b.tx = b.px + Math.sin(t * 6 + b.ph) * 2.5; b.ty = b.py + Math.cos(t * 5 + b.ph) * 2.5;
          } else if (b.ring) {
            var a2 = b.a0 + t * (singing ? 2.2 : 0.9);
            var rr = qR * (0.95 + 0.12 * Math.sin(b.ph * 3));
            b.tx = qx + Math.cos(a2) * rr; b.ty = qy + Math.sin(a2) * rr * 0.62 - bounce * 14;
          } else {
            b.tx = b.wx * W + Math.sin(t * 0.7 + b.ph) * 24; b.ty = b.wy * H + Math.cos(t * 0.9 + b.ph * 2) * 16 - bounce * 18;
          }
          ax = b.k * (b.tx - b.x) - b.c * b.vx; ay = b.k * (b.ty - b.y) - b.c * b.vy;
          var jit = t >= 3.3 && t < 6.6 ? 40 : 220;
          ax += (Math.random() - 0.5) * jit; ay += (Math.random() - 0.5) * jit;
        }
        b.vx += ax * dt; b.vy += ay * dt; b.x += b.vx * dt; b.y += b.vy * dt;
        if (Math.abs(b.vx) > 25) b.face = b.vx > 0 ? 1 : -1;
        var tilt = Math.max(-0.5, Math.min(0.5, b.vy / 900)) * b.face;
        bee(b.x, b.y, b.sz, Math.sin(now / 1000 * 55 * b.fr + b.ph), b.face, tilt);
      }

      for (var j = parts.length - 1; j >= 0; j--) {
        var p = parts[j];
        p.life -= dt;
        if (p.slow) { p.vx += Math.sin(now / 600 + j) * 8 * dt; }
        else { p.vy += 520 * dt; p.vx *= 1 - 1.2 * dt; p.vy *= 1 - 0.6 * dt; }
        p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt;
        if (p.life <= 0 || p.y > H + 30) { parts.splice(j, 1); continue; }
        g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.globalAlpha = Math.min(1, p.life);
        g.fillStyle = p.col; g.strokeStyle = INK; g.lineWidth = 1.5;
        if (p.sh === 0) { hexagon(p.s); g.fill(); g.stroke(); }
        else if (p.sh === 1) { heart(p.s * 1.2); g.fill(); g.stroke(); }
        else { g.fillRect(-p.s * 0.6, -p.s * 0.25, p.s * 1.2, p.s * 0.5); }
        g.restore();
      }
      if (fired.hb && !closing && parts.length < 40 && Math.random() < 0.3) rain(1);

      for (var s = sparks.length - 1; s >= 0; s--) {
        var sp = sparks[s]; sp.t += dt;
        if (sp.t > sp.d) { sparks.splice(s, 1); continue; }
        var f = sp.t / sp.d; star(sp.x, sp.y, sp.s * Math.sin(f * Math.PI), 1 - f * 0.5);
      }
      if (fired.land && Math.random() < 0.25) sparkle(qx, qr.top + qr.height * 0.12, 1, qr.width * 0.5);

      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);

    function close() {
      if (closing) return;
      closing = true;
      buzz(false);
      root.classList.add("out");
      document.removeEventListener("keydown", onKey, true);
      setTimeout(function () {
        root.remove();
        target.style.visibility = "";
        if (!target.parentNode.querySelector(".bd-crown")) {
          var c = document.createElement("span"); c.className = "bd-crown"; c.textContent = "👑";
          target.parentNode.appendChild(c);
        }
      }, 700);
    }
    function onKey(e) {
      if (e.key === "0") { root.remove(); target.style.visibility = ""; buzz(false); closing = true; return; } // the boss key wins
      if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(); }
    }
    document.addEventListener("keydown", onKey, true);
    root.querySelector(".skip").addEventListener("click", function () {
      var t = T(); if (t < 8.4) skipAdd += 8.4 - t;
      bees.forEach(function (b) { if (b.ring) { b.x = W / 2 + (Math.random() - 0.5) * 200; b.y = H / 2 + (Math.random() - 0.5) * 200; } });
    });
    root.querySelector(".go").addEventListener("click", close);
    var wish = root.querySelector(".wish");
    wish.addEventListener("click", function () {
      if (singing) return;
      wish.disabled = true;
      var r = wish.getBoundingClientRect(); confetti(r.left + r.width / 2, r.top, 50, true);
      droneLevel(0.06);
      sing(function (line) {
        lyric.textContent = LYRICS[line] + (line === 3 ? " 🎉" : " 🎵");
        confetti(Math.random() * W, H * 0.3, 18);
      }, function () {
        wish.disabled = false; wish.textContent = "🎂 again!";
        confetti(W * 0.2, H * 0.9, 70, true); confetti(W * 0.8, H * 0.9, 70, true); chime(); droneLevel(0.25);
        setTimeout(function () { lyric.textContent = "make it a good one, " + NAME + " 🐝💛"; }, 600);
      });
    });
  }

  /* ---------------- go ---------------- */
  function start() {
    var r = target.getBoundingClientRect();
    var visible = r.top > 40 && r.bottom < innerHeight - 40;
    if (!visible) target.scrollIntoView({ block: "center", behavior: "smooth" });
    setTimeout(function () { glitch(show); }, visible ? 1100 : 1700);
  }
  if (document.readyState === "complete") start(); else window.addEventListener("load", start);
})();
