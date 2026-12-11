(() => {
  const passCount = 2;

  function mount() {
    for (const smoke of document.querySelectorAll('.ambient-smoke-layer > .hearth-signature-smoke')) {
      if (smoke.parentElement.querySelector(':scope > .hearth-smoke-depth')) continue;
      const layer = document.createElement('div');
      layer.className = 'hearth-smoke-depth';
      layer.setAttribute('aria-hidden', 'true');
      for (let index = 0; index < passCount; index++) layer.append(document.createElement('i'));
      smoke.after(layer);
    }
  }

  document.addEventListener('ds-seasonal-smoke-mounted', mount);
  mount();
})();
