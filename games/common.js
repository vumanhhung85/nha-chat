/* Nhà Mình — phần dùng chung cho các trò chơi (Safari 15: viết kiểu ES5) */
var G = (function () {
  'use strict';
  var Q = (location.search.match(/[?&]u=([\w-]+)/) || [])[1] || '';
  var KEY = '', store = {};

  function $(id) { return document.getElementById(id); }
  function rand(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = rand(0, i), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pick(a) { return a[rand(0, a.length - 1)]; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ----- lưu theo từng thành viên (?u=ten) ----- */
  function init(game, defaults) {
    KEY = 'nm_' + game + (Q ? '_' + Q : '');
    store = {};
    var k, saved = {};
    try { saved = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { saved = {}; }
    for (k in defaults) if (Object.prototype.hasOwnProperty.call(defaults, k)) store[k] = defaults[k];
    for (k in saved) if (Object.prototype.hasOwnProperty.call(saved, k)) store[k] = saved[k];
    try { if (window.parent !== window) document.body.classList.add('emb'); } catch (e) {}
    floaters();
    renderStars();
    return store;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} }
  function renderStars() { var c = $('chStars'); if (c) c.textContent = '⭐ ' + (store.stars || 0); }
  function addStars(n) { store.stars = (store.stars || 0) + n; save(); renderStars(); }

  /* ----- nền bay lơ lửng ----- */
  function floaters(items) {
    var box = $('floaters'); if (!box) return;
    items = items || ['⭐', '✨', '🎈', '🌈', '💫', '🍀', '🎵', '🌟'];
    var h = '';
    for (var i = 0; i < 12; i++) {
      var s = 22 + Math.random() * 30, x = (Math.random() * 80 - 40).toFixed(0), t = (18 + Math.random() * 18).toFixed(1), d = (-Math.random() * 30).toFixed(1), l = (Math.random() * 96).toFixed(1);
      h += '<span style="left:' + l + '%;--s:' + s.toFixed(0) + 'px;--x:' + x + 'px;--t:' + t + 's;--d:' + d + 's">' + items[i % items.length] + '</span>';
    }
    box.innerHTML = h;
  }

  /* ----- âm thanh ----- */
  var AC = null;
  function ac() {
    if (store.sound === false) return null;
    if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { AC = null; } }
    if (AC && AC.state === 'suspended') { try { AC.resume(); } catch (e) {} }
    return AC;
  }
  function tone(f, dur, type, vol, delay) {
    var c = ac(); if (!c) return;
    try {
      var t = c.currentTime + (delay || 0), o = c.createOscillator(), g = c.createGain();
      o.type = type || 'sine'; o.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol || 0.12, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + (dur || 0.1));
      o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + (dur || 0.1) + 0.02);
    } catch (e) {}
  }
  var snd = {
    tap: function () { tone(660, 0.05, 'sine', 0.07); },
    flip: function () { tone(520, 0.07, 'triangle', 0.09); },
    ok: function () { tone(784, 0.1, 'triangle', 0.12); tone(1047, 0.14, 'triangle', 0.12, 0.09); },
    bad: function () { tone(260, 0.2, 'sine', 0.13); },
    win: function () { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, 0.22, 'triangle', 0.14, i * 0.1); }); },
    step: function () { tone(440, 0.06, 'square', 0.05); }
  };
  function bindSound(btnId) {
    var b = $(btnId); if (!b) return;
    function draw() { b.textContent = store.sound === false ? '🔇' : '🔊'; }
    draw();
    b.addEventListener('click', function () { store.sound = (store.sound === false); save(); draw(); if (store.sound !== false) snd.tap(); });
  }
  function speak(text) {
    try {
      if (!window.speechSynthesis) return;
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text); u.lang = 'vi-VN'; u.rate = 0.95; u.pitch = 1.1;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  /* ----- pháo giấy ----- */
  function confetti() {
    var box = $('fx');
    if (!box) { box = document.createElement('div'); box.id = 'fx'; document.body.appendChild(box); }
    var items = ['🎉', '⭐', '✨', '🎊', '💖', '🌟', '🍭'], h = '';
    for (var i = 0; i < 40; i++) {
      var ang = Math.random() * Math.PI * 2, dist = 120 + Math.random() * Math.min(window.innerWidth, 700) * 0.55;
      h += '<span style="--x:' + (Math.cos(ang) * dist).toFixed(0) + 'px;--y:' + (Math.sin(ang) * dist - 60).toFixed(0) + 'px;--r:' + rand(-360, 360) + 'deg;--s:' + rand(18, 36) + 'px">' + items[i % items.length] + '</span>';
    }
    box.innerHTML = h;
    setTimeout(function () { box.innerHTML = ''; }, 1700);
  }

  /* ----- chuyển màn hình ----- */
  function show(id) {
    var s = document.querySelectorAll('.screen');
    for (var i = 0; i < s.length; i++) s[i].classList.remove('on');
    $(id).classList.add('on');
    window.scrollTo(0, 0);
  }
  function fmtTime(sec) { sec = Math.round(sec); var m = Math.floor(sec / 60), s = sec % 60; return m + ':' + (s < 10 ? '0' : '') + s; }

  return {
    Q: Q, $: $, rand: rand, shuffle: shuffle, pick: pick, clamp: clamp, esc: esc,
    init: init, save: save, addStars: addStars, renderStars: renderStars, store: function () { return store; },
    floaters: floaters, tone: tone, snd: snd, ac: ac, bindSound: bindSound, speak: speak,
    confetti: confetti, show: show, fmtTime: fmtTime
  };
})();
