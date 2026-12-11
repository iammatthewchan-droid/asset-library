(() => {
  const snow = document.querySelector('.hearth-snow');
  if (!snow) return;

  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const compact = matchMedia('(max-width: 600px)');
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  snow.replaceChildren(canvas);
  // Matthew's approved Christmas snowfall: 5× the original count and ½ fall speed.
  const density = 5;
  const fallSpeed = .5;
  const desktopFlakes = 260 * density;
  const compactFlakes = 180 * density;
  let frame, width, height, previous;
  const flakes = Array.from({ length: desktopFlakes }, (_, i) => {
    const fine = i % 5 !== 0;
    const near = i % 50 === 0;
    return {
      x: Math.random(),
      y: Math.random(),
      radius: near ? 1.1 + Math.random() * 1.1 : .35 + Math.random() * (fine ? .52 : .87),
      alpha: near ? .4 + Math.random() * .23 : .16 + Math.random() * .33,
      fine,
      speed: near ? 29 + Math.random() * 18 : 14 + Math.random() * 20,
      sway: 4 + Math.random() * 13,
      phase: Math.random() * Math.PI * 2,
    };
  });

  function resize() {
    width = snow.clientWidth;
    height = snow.clientHeight;
    const pixelRatio = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    update();
  }

  function draw(time) {
    frame = requestAnimationFrame(draw);
    const elapsed = time - previous;
    if (elapsed < 29) return;
    previous = time;
    const dt = Math.min(elapsed / 1000, .06) * fallSpeed;
    const count = compact.matches ? compactFlakes : desktopFlakes;
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#eef1fa';
    for (let i = 0; i < count; i++) {
      const flake = flakes[i];
      flake.y += flake.speed * dt / height;
      if (flake.y > 1.02) {
        flake.y = -.02;
        flake.x = Math.random();
      }
      const x = flake.x * width + Math.sin(time * .0003 + flake.phase) * flake.sway;
      ctx.globalAlpha = flake.alpha;
      const y = flake.y * height;
      if (flake.fine) {
        const size = 2 * flake.radius;
        ctx.fillRect(x - flake.radius, y - flake.radius, size, size);
      } else {
        ctx.beginPath();
        ctx.arc(x, y, flake.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    snow.dataset.flakeCount = count;
  }

  function update() {
    if (frame) cancelAnimationFrame(frame);
    frame = undefined;
    if (!motion.matches || document.hidden || !width || !height) return;
    previous = performance.now() - 34;
    frame = requestAnimationFrame(draw);
  }

  new ResizeObserver(resize).observe(snow);
  motion.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
})();
