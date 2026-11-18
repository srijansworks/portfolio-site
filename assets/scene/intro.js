/* Scene opening screen.
   Big words stack up on sandstone, a butter star sweeps across, and every word it passes turns black.
   Then the curtain lifts onto the page. Transform and opacity only, one rAF loop. Any key, tap or scroll skips it. */
(function () {
  'use strict';
  var root = document.documentElement;
  var el = document.getElementById('intro');
  var done = false;
  function finish() {
    if (done) return;
    done = true;
    root.classList.remove('intro-on', 'intro-lock');
    if (el) el.hidden = true;
    window.dispatchEvent(new Event('scene:lift'));
  }
  if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { finish(); return; }

  var all = Array.prototype.slice.call(el.querySelectorAll('.iw'));
  var lines = all.slice(0, all.length / 2), ghosts = all.slice(all.length / 2); /* dim stack, and its black twin that only shows inside the star */
  var clip = document.getElementById('starClipPath');
  var star = el.querySelector('.istar');
  var curtain = el.querySelector('.icurtain');
  var W = 0, H = 0, centers = [];
  var clamp = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var eo = function (t) { t = clamp(t); return 1 - Math.pow(1 - t, 4); };
  var eio = function (t) { t = clamp(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  var sm = function (t) { t = clamp(t); return t * t * (3 - 2 * t); };

  /* timeline, in ms */
  var RISE = 0, STAG = 110, RISE_D = 900;
  var SWEEP_A = 900, SWEEP_B = 4300;
    var HOLD_END = 5000;
  var LIFT_D = 1100;
  var total = HOLD_END + LIFT_D;

  function measure() {
    W = window.innerWidth; H = window.innerHeight;
    centers = lines.map(function (l) { var r = l.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
  }

  var t0 = 0, lifted = false, skipped = false;

  function frame(now) {
    if (done) return;
    if (!t0) t0 = now;
    var t = now - t0;
    if (skipped && t < HOLD_END) { t0 = now - HOLD_END; t = HOLD_END; } /* jump to the lift */

    /* words rise out of their lines */
    lines.forEach(function (l, i) {
      var r = eo((t - RISE - i * STAG) / RISE_D);
      l._dy = (1 - r) * 108;
      var tr = 'translate3d(0,' + l._dy.toFixed(2) + '%,0)';
      l.firstElementChild.style.transform = tr;
      ghosts[i].firstElementChild.style.transform = tr;
    });

    /* the star: bottom-left to top-right, fully off-screen at both ends */
    var u = clamp((t - SWEEP_A) / (SWEEP_B - SWEEP_A));
    var sp = lerp(u, eio(u), 0.4); /* mostly steady, so each word is lit as the star crosses it */
    var sx = lerp(-0.3 * W, 1.3 * W, sp), sy = lerp(1.3 * H, -0.3 * H, sp);
    var size = Math.max(W, H) * (0.3 + 0.9 * Math.sin(Math.PI * sp));
    var rot = (sp * 90).toFixed(1);
    star.style.opacity = t < SWEEP_A || t > SWEEP_B ? 0 : 1;
    star.style.transform = 'translate3d(' + (sx - size / 2).toFixed(1) + 'px,' + (sy - size / 2).toFixed(1) + 'px,0) rotate(' + rot + 'deg) scale(' + (size / 1000).toFixed(3) + ')';
    /* the black text is clipped to the same star, so it shows only where the star is behind a word */
    clip.setAttribute('transform', 'translate(' + sx.toFixed(1) + ' ' + sy.toFixed(1) + ') rotate(' + rot + ') scale(' + (size / 120).toFixed(4) + ') translate(-60 -60)');
    if (t > SWEEP_B - 300) lines[lines.length - 1].classList.add('done'); /* the last word stays black */

    /* the curtain */
    var lt = clamp((t - HOLD_END) / LIFT_D);
    if (lt > 0 && !lifted) { lifted = true; window.dispatchEvent(new Event('scene:lift')); root.classList.remove('intro-lock'); }
    curtain.style.transform = 'translate3d(0,' + (-eio(lt) * 104).toFixed(2) + '%,0)';
    el.style.pointerEvents = lt > 0 ? 'none' : '';

    if (t >= total) { finish(); return; }
    requestAnimationFrame(frame);
  }

  function skip() { skipped = true; }
  ['keydown', 'wheel', 'touchstart', 'pointerdown'].forEach(function (ev) { window.addEventListener(ev, skip, { passive: true, once: true }); });

  function go() {
    measure();
    window.addEventListener('resize', measure);
    requestAnimationFrame(frame);
  }
  var fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  Promise.race([fonts, new Promise(function (r) { setTimeout(r, 1500); })]).then(go);
  setTimeout(finish, 12000); /* never trap the page */
})();
