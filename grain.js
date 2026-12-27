(function () {
  var canvas = document.getElementById("grain");
  var hero = document.querySelector(".hero");
  if (!canvas || !hero) return;

  var ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var scratches = [];
  var grainLayer = null;
  var raf = 0;
  var dpr = 1;

  function makeGrain() {
    var layer = document.createElement("canvas");
    layer.width = canvas.width;
    layer.height = canvas.height;
    var g = layer.getContext("2d");
    var image = g.createImageData(layer.width, layer.height);
    var data = image.data;
    for (var i = 0; i < data.length; i += 4) {
      var v = 110 + Math.random() * 70;
      data[i] = v;
      data[i + 1] = v;
      data[i + 2] = v;
      data[i + 3] = 28;
    }
    g.putImageData(image, 0, 0);
    grainLayer = layer;
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    var rect = hero.getBoundingClientRect();
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    canvas.style.width = rect.width + "px";
    canvas.style.height = rect.height + "px";
    makeGrain();
    paint();
  }

  function paint() {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (grainLayer) ctx.drawImage(grainLayer, 0, 0);
    var now = performance.now();
    scratches = scratches.filter(function (scratch) { return now - scratch.t < 520; });
    ctx.lineCap = "round";
    scratches.forEach(function (scratch) {
      var age = (now - scratch.t) / 520;
      ctx.strokeStyle = "rgba(255,255,255," + (0.28 * (1 - age)) + ")";
      ctx.lineWidth = scratch.w * dpr;
      ctx.beginPath();
      ctx.moveTo(scratch.x1 * dpr, scratch.y1 * dpr);
      ctx.lineTo(scratch.x2 * dpr, scratch.y2 * dpr);
      ctx.stroke();
    });
    if (scratches.length && !reduced) raf = requestAnimationFrame(paint);
    else raf = 0;
  }

  function addScratch(x, y) {
    if (reduced) return;
    var len = 18 + Math.random() * 46;
    var angle = Math.random() * Math.PI;
    scratches.push({
      x1: x,
      y1: y,
      x2: x + Math.cos(angle) * len,
      y2: y + Math.sin(angle) * len,
      w: 0.6 + Math.random() * 0.8,
      t: performance.now(),
    });
    if (scratches.length > 40) scratches.shift();
    if (!raf) raf = requestAnimationFrame(paint);
  }

  hero.addEventListener("pointermove", function (event) {
    if (event.target.closest("a, button")) return;
    var rect = hero.getBoundingClientRect();
    addScratch(event.clientX - rect.left, event.clientY - rect.top);
  });

  window.addEventListener("resize", resize);
  resize();
})();
