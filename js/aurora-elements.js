/* Aurora elements layer — see README.md. Final version: Aurora only. */
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var paused = false, raf = null, tick = 0;
  var COLORS = ["96,165,250", "59,130,246", "129,140,248", "167,139,250", "224,231,255"];
  var zh = (document.documentElement.lang || "").toLowerCase().indexOf("zh") === 0;
  var pauseText = zh ? "暫停動畫" : "Pause animation";
  var resumeText = zh ? "繼續動畫" : "Resume animation";
  var hero = document.querySelector(".hero");

  if (hero && !hero.querySelector(".au-layer")) {
    var layer = document.createElement("div");
    layer.className = "au-layer";
    layer.setAttribute("aria-hidden", "true");
    layer.innerHTML =
      '<div class="au-ribbon r1"></div><div class="au-ribbon r2"></div><div class="au-ribbon r3"></div>' +
      '<canvas id="au-stars"></canvas>';
    hero.insertBefore(layer, hero.firstChild);
  }

  if (!document.getElementById("auPause")) {
    var pb = document.createElement("button");
    pb.type = "button";
    pb.className = "au-pause";
    pb.id = "auPause";
    pb.setAttribute("aria-pressed", "false");
    pb.innerHTML = '<span class="au-dot"></span><span id="auPauseLabel">' + pauseText + "</span>";
    document.body.appendChild(pb);
  }

  var canvas = document.getElementById("au-stars");
  var ctx = canvas ? canvas.getContext("2d") : null;
  var W = 0, H = 0, stars = [];

  function pick() { return COLORS[(Math.random() * COLORS.length) | 0]; }

  function seed() {
    var n = Math.max(36, Math.min(110, Math.round((W * H) / 11000)));
    stars = [];
    for (var i = 0; i < n; i++) {
      stars.push({
        x: Math.random() * W,
        y: Math.random() * H * 0.85,
        r: 0.7 + Math.random() * 1.5,
        ph: Math.random() * 6.28,
        sp: 0.02 + Math.random() * 0.05,
        c: pick()
      });
    }
  }

  function resize() {
    if (!canvas || !hero) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = hero.clientWidth;
    H = hero.clientHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seed();
  }

  function draw() {
    if (!ctx || !W) return;
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < stars.length; i++) {
      var p = stars[i];
      var tw = 0.22 + 0.78 * Math.abs(Math.sin(tick * p.sp + p.ph));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, 6.283);
      ctx.fillStyle = "rgba(" + p.c + "," + 0.75 * tw + ")";
      ctx.shadowColor = "rgba(" + p.c + ",.9)";
      ctx.shadowBlur = 6 * tw;
      ctx.fill();
      ctx.shadowBlur = 0;
      if (tw > 0.93) {
        ctx.strokeStyle = "rgba(" + p.c + ",.55)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(p.x - 5, p.y); ctx.lineTo(p.x + 5, p.y);
        ctx.moveTo(p.x, p.y - 5); ctx.lineTo(p.x, p.y + 5);
        ctx.stroke();
      }
    }
  }

  function frame() {
    if (paused || reduce.matches) { raf = null; return; }
    tick++;
    draw();
    raf = requestAnimationFrame(frame);
  }
  function start() {
    if (paused || reduce.matches) { draw(); return; }
    if (!raf) raf = requestAnimationFrame(frame);
  }
  function stop() { if (raf) cancelAnimationFrame(raf); raf = null; }

  var pauseBtn = document.getElementById("auPause");
  var pauseLabel = document.getElementById("auPauseLabel");
  if (pauseBtn) {
    pauseBtn.addEventListener("click", function () {
      paused = !paused;
      document.body.classList.toggle("au-paused", paused);
      pauseBtn.setAttribute("aria-pressed", String(paused));
      if (pauseLabel) pauseLabel.textContent = paused ? resumeText : pauseText;
      if (paused) stop(); else start();
    });
  }

  var resizeTimer = null;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { resize(); start(); }, 160);
  });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop(); else start();
  });

  resize();
  start();
})();
