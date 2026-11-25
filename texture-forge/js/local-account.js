export function mountSiteAccount(options = {}) {
  const unavailable = () => {
    const toast = document.getElementById('toast');
    if (toast) {
      toast.textContent = 'This feature requires the hosted account or AI service. Use Local library for projects; upscale and frame interpolation run locally.';
      toast.hidden = false;
      setTimeout(() => { toast.hidden = true; }, 6000);
    }
    return false;
  };
  options.onChange?.(null);
  return {
    user: null,
    export: (action) => action(),
    promptLogin: unavailable,
    refresh: () => Promise.resolve(),
    show: unavailable,
    setOwner: () => {},
  };
}
