(() => {
  const choice = 'first-row';
  if (choice !== 'first-row' && choice !== 'all') return;

  const grid = document.getElementById('grid');
  if (!grid) return;

  const ns = 'http://www.w3.org/2000/svg';
  const capClass = 'hearth-snow-cap';
  const clusters = [
    [[.12, .49, 22], [.56, .94, 18]],
    [[.14, .39, 17], [.46, .91, 23]],
    [[.10, .57, 21], [.66, .94, 16]],
    [[.13, .47, 18], [.53, .96, 24]],
  ];

  function svgNode(type, attributes) {
    const node = document.createElementNS(ns, type);
    for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
    return node;
  }

  function snowPath(start, end, y, height) {
    const x = fraction => (start + (end - start) * fraction).toFixed(1);
    const top = fraction => (y - height * fraction).toFixed(1);
    return `M${x(0)} ${y + 2}
      C${x(.07)} ${top(.1)} ${x(.09)} ${top(.54)} ${x(.18)} ${top(.56)}
      S${x(.24)} ${top(.95)} ${x(.34)} ${top(.94)}
      S${x(.44)} ${top(.57)} ${x(.55)} ${top(.66)}
      S${x(.66)} ${top(.88)} ${x(.75)} ${top(.58)}
      S${x(.83)} ${top(.33)} ${x(.89)} ${top(.31)}
      Q${x(.96)} ${top(.24)} ${x(1)} ${y + 2}
      Q${x(.94)} ${y + 7} ${x(.84)} ${y + 5}
      T${x(.66)} ${y + 6}
      Q${x(.58)} ${y + 11} ${x(.51)} ${y + 7}
      T${x(.35)} ${y + 7}
      Q${x(.22)} ${y + 11} ${x(.16)} ${y + 5}
      T${x(0)} ${y + 2} Z`;
  }

  function mountCap(svg, index) {
    const rim = svg.querySelector('clipPath[id$="-fill"] > path');
    const upperGlare = svg.querySelector(':scope > .badge-glare[data-shape="upper"]');
    const edge = rim?.getAttribute('d').match(/^M\s*([\d.]+)[,\s]+([\d.]+)\s*H\s*([\d.]+)/i);
    if (!edge || !upperGlare) return;

    const [left, y, right] = edge.slice(1).map(Number);
    const span = right - left;
    const group = svgNode('g', { class: capClass, 'aria-hidden': 'true', 'pointer-events': 'none' });
    const gradientId = `${rim.parentElement.id}-seasonal-snow`;
    const gradient = svgNode('linearGradient', { id: gradientId, x2: 0, y2: 1 });
    gradient.append(
      svgNode('stop', { offset: 0, 'stop-color': '#f2f6fc', 'stop-opacity': .93 }),
      svgNode('stop', { offset: .58, 'stop-color': '#d9e4f5', 'stop-opacity': .89 }),
      svgNode('stop', { offset: 1, 'stop-color': '#8293ab', 'stop-opacity': .78 }),
    );
    group.append(gradient);

    for (const [start, end, height] of clusters[index % clusters.length]) {
      group.append(svgNode('path', {
        d: snowPath(left + span * start, left + span * end, y, height),
        fill: `url(#${gradientId})`,
      }));
    }
    upperGlare.before(group);
  }

  function update() {
    frame = 0;
    const cards = Array.from(grid.querySelectorAll('.badge-drawer'));
    if (!cards.length) return;

    const firstRowTop = Math.min(...cards.map(card => card.offsetTop));
    const overview = document.body.dataset.view === 'overview';
    cards.forEach((card, index) => {
      const svg = card.querySelector('svg.badge-art');
      if (!svg) return;

      const cap = svg.querySelector(`.${capClass}`);
      const inScope = overview && (choice === 'all' || Math.abs(card.offsetTop - firstRowTop) <= 2);
      if (inScope && !cap) mountCap(svg, index);
      if (!inScope && cap) cap.remove();
    });
  }

  let frame = 0;
  function queueUpdate() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  new MutationObserver(queueUpdate).observe(grid, { childList: true, subtree: true });
  new ResizeObserver(queueUpdate).observe(grid);
  window.addEventListener('drawerchange', queueUpdate);
  window.addEventListener('resize', queueUpdate, { passive: true });
  queueUpdate();
})();
