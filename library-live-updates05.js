/* Keep live drawers current while preserving the current download selection. */
(() => {
  if (window.libraryLiveUpdates) return;
  window.libraryLiveUpdates = true;
  let baseline = null;
  let checking = false;

  function isBusy() {
    return document.hidden ||
      document.documentElement.dataset.libraryReady !== 'true' ||
      Number(document.getElementById('layout-stage')?.dataset.selectedCount) > 0 ||
      !!document.querySelector('dialog[open]') ||
      !!document.activeElement?.matches('input,textarea,select');
  }

  async function check() {
    if (checking || isBusy()) return;
    checking = true;
    try {
      const response = await fetch('/asset-library/data/live-update.json', {cache: 'no-store'});
      if (!response.ok || isBusy()) return;
      const {version} = await response.json();
      if (!version || isBusy()) return;
      if (baseline !== null && version !== baseline) {
        window.libraryBeforeRefresh?.();
        location.reload();
        return;
      }
      baseline = version;
    } catch {
      // A transient check failure leaves the opened library available.
    } finally {
      checking = false;
    }
  }

  check();
  setInterval(check, 5000);
  window.addEventListener('focus', check);
  document.addEventListener('visibilitychange', check);
})();
