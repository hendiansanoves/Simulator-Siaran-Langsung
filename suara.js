/* Suara siaran. Setiap orang punya saluran sendiri, jadi mikrofon yang tertutup benar-benar tidak terdengar. */
window.Suara = (function () {
  "use strict";
  var Z = {}, OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext, B = {}, amplop = {}, c = null, utama, vol = .85, G = {}, kini = [], jalur = null, luar = null; Z.aba = true;
  function byte(b) { var s = atob(b), n = s.length, a = new Uint8Array(n); for (var i = 0; i < n; i++) a[i] = s.charCodeAt(i); return a.buffer; }
  /* mengembalikan panjang setiap potongan suara dalam detik */
  Z.siapkan = function (D) {
    if (!OAC) return Promise.resolve(null); var P = {}; return Promise.all(Object.keys(D).map(function (k) { return new Promise(function (ok, no) { var p = new OAC(1, 1, 32000).decodeAudioData(byte(D[k]), ok, no); if (p && p.catch) p.catch(no); }).then(function (b) {
      B[k] = b; P[k] = b.duration; if (/^(jingle|luar|p_)/.test(k)) return; var d = b.getChannelData(0), w = Math.floor(b.sampleRate / 50), e = amplop[k] = new Float32Array(Math.ceil(d.length / w)); for (var i = 0; i < e.length; i++) { var s = 0; for (var j = 0; j < w; j++) { var v = d[i * w + j] || 0; s += v * v; } e[i] = Math.sqrt(s / w); }
    }).catch(function (e) { console.error("Suara " + k, e); }); })).then(function () { return Object.keys(P).length ? P : null; });
  };
  Z.mulai = function () {
    var K = window.AudioContext || window.webkitAudioContext; if (!K) return; if (!c) {
      c = new K(); utama = c.createGain(); utama.gain.value = vol; var m = c.createDynamicsCompressor(); m.threshold.value = -10; utama.connect(m); m.connect(c.destination); ["Rara", "Bima", "Nadia", "VT"].forEach(function (n) { var g = G[n] = c.createGain(); g.gain.value = 0; g.connect(utama); });
      /* interkom terdengar tipis seperti dari headphone */
      jalur = c.createBiquadFilter(); jalur.type = "bandpass"; jalur.frequency.value = 1500; jalur.Q.value = .8; var q = c.createGain(); q.gain.value = .8; jalur.connect(q); q.connect(utama);
    } if (c.state === "suspended") c.resume();
  };
  Z.volume = function (v) { vol = v; if (c) utama.gain.setTargetAtTime(v, c.currentTime, .03); };
  Z.mik = function (n, on) { if (c) G[n].gain.setTargetAtTime(on ? 1 : 0, c.currentTime, .025); };
  function main(k, ke, t, v, ulang) { if (!c || !B[k]) return null; var s = c.createBufferSource(), g = c.createGain(); s.buffer = B[k]; s.loop = !!ulang; g.gain.value = v; s.connect(g); g.connect(ke); s.start(t); return s; }
  Z.butir = function (b) { if (!c) return; Z.diam(); var t = c.currentTime + .02; b.ucap.forEach(function (u) { var s = main(u, G[b.siapa], t, .95); if (s) { kini.push(s); t += B[u].duration + .25; } }); };
  Z.diam = function () { kini.forEach(function (s) { try { s.stop(); } catch (e) { /* sudah selesai */ } }); kini = []; };
  Z.lapangan = function (on) { if (!c) return; if (on && !luar) luar = main("luar", G.Nadia, c.currentTime, .16, true); else if (!on && luar) { luar.stop(); luar = null; } };
  Z.panggil = function (v, siap) { if (Z.aba) main("p_" + (siap ? "s" : "m") + v, jalur, c ? c.currentTime : 0, .9); };
  Z.mulut = function (b, s) { if (!b || b.siapa === "VT") return 0; var t = 0; for (var i = 0; i < b.ucap.length; i++) { var u = b.ucap[i], e = amplop[u], l = B[u] ? B[u].duration : 0; if (s < t + l && e) { var x = Math.floor((s - t) * 50), a = 0; for (var j = -2; j <= 2; j++) a += (e[x + j] || 0) / 5; return Math.min(1, Math.pow(a * 4.4, .8)); } t += l + .25; } return 0; };
  Z.henti = function () { Z.diam(); Z.lapangan(false); Object.keys(G).forEach(function (n) { Z.mik(n, false); }); };
  Z.jeda = function (on) { if (!c) return; if (on) c.suspend(); else c.resume(); };
  function nada(f, p, v, j, f2) { if (!c) return; var o = c.createOscillator(), q = c.createGain(), t = c.currentTime; o.type = j; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + p); q.gain.setValueAtTime(v, t); q.gain.exponentialRampToValueAtTime(.0008, t + p); o.connect(q); q.connect(utama); o.start(); o.stop(t + p); }
  Z.tombol = function () { nada(900, .03, .09, "square", 500); };
  Z.hitung = function (n) { nada(n ? 880 : 1320, n ? .09 : .4, .16, "sine"); };
  Z.alarm = function () { nada(520, .16, .16, "square"); setTimeout(function () { nada(520, .16, .16, "square"); }, 230); };
  Z.kresek = function () { if (!c) return; var n = c.sampleRate * .5, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(Math.sin(i / n * 40), 8) * .35; var s = c.createBufferSource(), f = c.createBiquadFilter(); f.type = "highpass"; f.frequency.value = 2200; s.buffer = b; s.connect(f); f.connect(utama); s.start(); };
  Z.benar = function () { nada(660, .12, .12, "sine"); setTimeout(function () { nada(990, .18, .12, "sine"); }, 80); };
  Z.menang = function () { [523, 659, 784, 1047].forEach(function (f, i) { setTimeout(function () { nada(f, .35, .13, "triangle"); }, i * 110); }); };
  return Z;
})();
