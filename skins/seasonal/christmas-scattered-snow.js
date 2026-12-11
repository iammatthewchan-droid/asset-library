(() => {
  const grid = document.getElementById('grid');
  if (!grid) return;

  // Each bank describes where the snow meets the surface, its rise and overhang.
  // Widths are in fractions of the wing or the circle radius.
  const profiles = [
    {
      wing: [
        [[.035, 0, 1], [.14, 13, 4], [.24, 35, 9], [.35, 31, 8],
         [.44, 19, 5], [.57, 26, 7], [.7, 12, 4], [.82, 6, 2], [.88, 0, 1]],
        [[.92, 0, 1], [.953, 8, 3], [.981, 0, 1]],
      ],
      orb: [
        [[-.75, 0, .008], [-.62, .08, .045], [-.46, .16, .10],
         [-.27, .135, .111], [-.06, .11, .07], [.13, .14, .085],
         [.31, .07, .055], [.51, 0, .009]],
      ],
    },
    {
      wing: [
        [[.075, 0, 1], [.145, 21, 5], [.24, 14, 7], [.33, 0, 1]],
        [[.45, 0, 1], [.54, 10, 4], [.665, 16, 6], [.735, 33, 9],
         [.825, 39, 12], [.91, 19, 7], [.979, 0, 1]],
      ],
      orb: [
        [[-.40, 0, .008], [-.25, .06, .029], [-.02, .12, .092],
         [.17, .165, .123], [.32, .148, .105], [.49, .072, .055], [.68, 0, .008]],
      ],
    },
    {
      wing: [
        [[.045, 0, 1], [.1, 17, 5], [.16, 19, 6], [.23, 0, 1]],
        [[.31, 0, 1], [.386, 22, 6], [.46, 38, 11], [.55, 21, 8], [.61, 0, 1]],
        [[.685, 0, 1], [.766, 11, 5], [.833, 25, 8], [.895, 18, 4], [.97, 0, 1]],
      ],
      orb: [
        [[-.70, 0, .009], [-.55, .076, .03], [-.38, .13, .074],
         [-.19, .12, .07], [-.06, .037, .025], [.03, 0, .009]],
        [[.18, 0, .007], [.32, .052, .033], [.44, .115, .055],
         [.59, .072, .04], [.72, 0, .008]],
      ],
    },
    {
      wing: [
        [[.035, 0, 1], [.12, 8, 3], [.23, 13, 7], [.33, 10, 5],
         [.44, 17, 7], [.55, 29, 10], [.68, 27, 8], [.8, 16, 7],
         [.9, 20, 6], [.982, 0, 1]],
      ],
      orb: [
        [[-.58, 0, .008], [-.45, .071, .036], [-.32, .098, .070],
         [-.17, .068, .058], [.03, .093, .096], [.22, .152, .129],
         [.40, .142, .114], [.57, .077, .051], [.735, 0, .008]],
      ],
    },
  ];

  const scattered = {
    shoulder: {
      orb: [[[-.68, 0, .007], [-.56, .029, .024], [-.44, .075, .043],
        [-.29, .056, .03], [-.16, 0, .006]]],
      wing: [],
    },
    corner: {
      orb: [],
      wing: [[[.67, 0, 1], [.75, 9, 3], [.82, 6, 3], [.89, 15, 6],
        [.96, 7, 3], [.99, 0, 1]]],
    },
    rim: {
      orb: [],
      wing: [[[.30, 0, 1], [.37, 6, 3], [.44, 13, 5], [.51, 11, 4],
        [.63, 7, 3], [.72, 0, 1]]],
    },
    pocket: {
      orb: [],
      wing: [[[.13, 0, 1], [.18, 7, 2], [.24, 15, 6], [.28, 11, 5],
        [.35, 4, 2], [.43, 0, 1]]],
    },
    tuft: {
      orb: [[[.06, 0, .006], [.17, .043, .022], [.28, .059, .037],
        [.39, .032, .028], [.50, 0, .006]]],
      wing: [],
    },
  };

  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const releasePoints = new WeakMap();
  let dropTimer;
  let clump;

  function createSvg(type, attributes) {
    const node = document.createElementNS('http://www.w3.org/2000/svg', type);
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
    return node;
  }

  function smoothEdge(points) {
    const slope = i => {
      const [x1, y1] = points[Math.max(0, i - 1)];
      const [x2, y2] = points[Math.min(points.length - 1, i + 1)];
      return (y2 - y1) / (x2 - x1);
    };
    const segment = ([x, y], i) => {
      const [nextX, nextY] = points[i + 1];
      const step = (nextX - x) / 3;
      return `C${x + step},${y + step * slope(i)} ${nextX - step},${nextY - step * slope(i + 1)} ${nextX},${nextY}`;
    };
    return points.slice(0, -1).map(segment).join(' ');
  }

  function bankPath(profile, surface, unit) {
    const upper = profile.map(([position, rise]) => {
      const [x, y] = surface(position);
      return [x, y - rise * unit];
    });
    const lower = profile.map(([position, , depth]) => {
      const [x, y] = surface(position);
      return [x, y + depth * unit];
    }).reverse();
    return `M${upper[0].join(',')} ${smoothEdge(upper)} L${lower[0].join(',')} ${smoothEdge(lower)} Z`;
  }

  function mountSnow(svg, variant, key) {
    const rim = svg.querySelector('clipPath[id$="-fill"] > path');
    const edge = rim?.getAttribute('d').match(/^M\s*([\d.]+)[,\s]+([\d.]+)\s*H\s*([\d.]+)/i);
    const circle = svg.querySelector('mask[id$="-wing-visible"] > circle');
    const glare = svg.querySelector(':scope > .badge-glare[data-shape="upper"]');
    if (!edge || !circle || !glare) return;

    const [left, top, right] = edge.slice(1).map(Number);
    const [cx, cy, radius] = ['cx', 'cy', 'r'].map(key => Number(circle.getAttribute(key)));
    const group = createSvg('g', {
      class: 'hearth-snow-cap',
      'aria-hidden': 'true',
      'pointer-events': 'none',
      'data-snow-profile': key,
    });
    const id = `${rim.parentElement.id}-seasonal-snow`;
    const shade = createSvg('linearGradient', { id, x2: 0, y2: 1 });
    shade.append(
      createSvg('stop', { offset: 0, 'stop-color': '#f3f7fc', 'stop-opacity': .96 }),
      createSvg('stop', { offset: .56, 'stop-color': '#e0e8f5', 'stop-opacity': .94 }),
      createSvg('stop', { offset: 1, 'stop-color': '#8293ab', 'stop-opacity': .85 })
    );
    group.append(shade);
    const fill = `url(#${id})`;
    const wingSurface = position => [left + (right - left) * position, top];
    const orbSurface = position => [cx + radius * position, cy - radius * Math.sqrt(1 - position ** 2)];
    const points = [];
    const draw = (profile, surface, unit, attributes = {}) => {
      // Use the lower edge of a shoulder of this particular bank as the release point.
      for (const shoulder of [profile[1], profile.at(-2)]) {
        const [position, , depth] = shoulder;
        const [x, y] = surface(position);
        points.push([x, y + depth * unit]);
      }
      return createSvg('path', { d: bankPath(profile, surface, unit), fill, ...attributes });
    };
    if (variant.orb.length) {
      const orb = createSvg('g', { class: 'hearth-snow-orb' });
      orb.append(...variant.orb.map(profile => draw(profile, orbSurface, radius)));
      group.append(orb);
    }
    group.append(...variant.wing.map(profile => draw(profile, wingSurface, 1, { class: 'hearth-snow-wing' })));
    releasePoints.set(group, points);
    glare.before(group);
  }

  function snowPlan(row, column, width) {
    if (row === 0) return [`first-${column}`, profiles[column % profiles.length]];
    if (row === 1 && column === (width < 3 ? 0 : 1)) return ['shoulder', scattered.shoulder];
    if (row === 1 && width >= 3 && column === width - 1) return ['corner', scattered.corner];
    if (row === 2 && column === Math.floor(width / 2)) return ['rim', scattered.rim];
    if (width >= 3 && row === 1 && column === 0) return ['pocket', scattered.pocket];
    if (width >= 3 && row === 2 && column === width - 1) return ['tuft', scattered.tuft];
    if (width < 3 && row === 3 && column === width - 1) return ['pocket', scattered.pocket];
    if (width < 3 && row === 5 && column === 0) return ['tuft', scattered.tuft];
    return [];
  }

  function outdoors() {
    return document.body.dataset.view === 'overview' &&
      document.documentElement.dataset.seasonalTheme === 'christmas';
  }

  function releaseClump() {
    dropTimer = undefined;
    if (!outdoors() || !motion.matches || document.hidden) return;
    const visible = [];
    for (const group of grid.querySelectorAll('.hearth-snow-cap')) {
      const matrix = group.getScreenCTM();
      if (!matrix || !matrix.a) continue;
      for (const [x, y] of releasePoints.get(group) || []) {
        const screenX = x * matrix.a + y * matrix.c + matrix.e;
        const screenY = x * matrix.b + y * matrix.d + matrix.f;
        if (screenX > 0 && screenY > 0 && screenX < innerWidth && screenY < innerHeight - 24) {
          visible.push({ group, x, y });
        }
      }
    }
    if (visible.length) {
      const { group, x, y } = visible[Math.floor(Math.random() * visible.length)];
      const origin = createSvg('g', {
        class: 'hearth-snow-drop',
        transform: `translate(${x},${y})`,
        'pointer-events': 'none',
      });
      const flake = createSvg('path', {
        d: 'M-8,-3 Q-3,-10 4,-6 Q10,-4 8,2 Q5,8 -3,6 Q-9,4 -8,-3Z',
        fill: '#eef4ff',
      });
      origin.append(flake);
      if (typeof flake.animate === 'function') {
        group.append(origin);
        clump = origin;
        const drift = Math.random() * 34 - 17;
        const fall = 138 + Math.random() * 62;
        const animation = flake.animate([
          { transform: 'translate(0, 0)', opacity: .94 },
          { offset: .30, transform: `translate(${drift * .25}px, ${fall * .09}px)`, opacity: .96 },
          { offset: .70, transform: `translate(${drift * .72}px, ${fall * .49}px)`, opacity: .63 },
          { transform: `translate(${drift}px, ${fall}px)`, opacity: 0 },
        ], { duration: 1800 + Math.random() * 840 });
        animation.onfinish = () => {
          origin.remove();
          if (clump === origin) clump = undefined;
        };
      }
    }
    scheduleClump(7100 + Math.random() * 6500);
  }

  function scheduleClump(delay = 3800) {
    if (!outdoors() || !motion.matches || document.hidden) {
      clearTimeout(dropTimer);
      dropTimer = undefined;
      clump?.remove();
      clump = undefined;
    } else if (dropTimer === undefined) {
      dropTimer = setTimeout(releaseClump, delay);
    }
  }

  function update() {
    frame = 0;
    const cards = [...grid.querySelectorAll('.badge-drawer')];
    const rows = [];
    for (const card of cards) {
      const top = card.offsetTop;
      const row = rows.find(entry => Math.abs(entry.top - top) <= 2);
      if (row) row.cards.push(card);
      else rows.push({ top, cards: [card] });
    }
    const overview = outdoors();
    rows.sort((a, b) => a.top - b.top).forEach(({ cards: row }, rowIndex) => {
      row.forEach((card, column) => {
        const svg = card.querySelector('svg.badge-art');
        if (!svg) return;
        const [key, variant] = overview ? snowPlan(rowIndex, column, row.length) : [];
        const snow = svg.querySelector('.hearth-snow-cap');
        if (snow?.dataset.snowProfile === key) return;
        snow?.remove();
        if (variant) mountSnow(svg, variant, key);
      });
    });
    scheduleClump();
  }

  let frame = 0;
  function queueUpdate() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  new MutationObserver(queueUpdate).observe(grid, { childList: true, subtree: true });
  new MutationObserver(queueUpdate).observe(document.documentElement, {
    attributes: true, attributeFilter: ['data-seasonal-theme'],
  });
  new ResizeObserver(queueUpdate).observe(grid);
  window.addEventListener('drawerchange', queueUpdate);
  window.addEventListener('resize', queueUpdate, { passive: true });
  motion.addEventListener('change', () => scheduleClump());
  document.addEventListener('visibilitychange', () => scheduleClump());
  queueUpdate();
})();
