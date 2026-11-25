window.__LOCAL_TEXTURE_MODE__ = true;
const nativeFetch = window.fetch.bind(window);
Object.defineProperty(window, 'fetch', {
  configurable: false,
  writable: false,
  value(input, init) {
    const url = new URL(input instanceof Request ? input.url : String(input), location.href);
    if ((url.protocol === 'http:' || url.protocol === 'https:') && (url.origin !== location.origin || url.pathname.startsWith('/api/'))) {
      return Promise.reject(new Error('Network features are unavailable in local mode.'));
    }
    return nativeFetch(input, init);
  }
});
document.addEventListener('texture-local-unavailable', () => {
  const toast = document.getElementById('toast');
  if (toast) {
    toast.textContent = 'Cloud, sign-in, and online generation features are unavailable in local mode.';
    toast.hidden = false;
    setTimeout(() => { toast.hidden = true; }, 2600);
  }
});
