/* Keep superseded markup hidden until the current layout has finished assembling. */
(() => {
  const root = document.documentElement;
  const needed = new Set(root.dataset.libraryBoot === 'home' ? ['layout', 'badges'] : ['drawer']);
  let timeout;

  function watchForLoading() {
    clearTimeout(timeout);
    if (!document.hidden && needed.size && !root.dataset.libraryReady) {
      timeout = setTimeout(() => window.DSLibraryLoadFailed(), 15000);
    }
  }

  window.DSLibraryReady = part => {
    if (root.dataset.libraryReady || !needed.delete(part) || needed.size) return;
    clearTimeout(timeout);
    document.removeEventListener('visibilitychange', watchForLoading);
    root.dataset.libraryReady = 'true';
  };

  window.DSLibraryLoadFailed = () => {
    if (root.dataset.libraryReady) return;
    clearTimeout(timeout);
    document.removeEventListener('visibilitychange', watchForLoading);
    root.dataset.libraryReady = 'error';
    const message = document.createElement('p');
    message.className = 'library-load-failure';
    message.textContent = 'The library could not load. ';
    const retry = document.createElement('button');
    retry.textContent = 'Try again';
    retry.onclick = () => location.reload();
    message.append(retry);
    document.body.replaceChildren(message);
  };

  document.addEventListener('visibilitychange', watchForLoading);
  watchForLoading();
})();
