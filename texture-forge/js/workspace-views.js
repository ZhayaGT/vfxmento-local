const workspace = document.querySelector('.workspace');
const buttons = [...document.querySelectorAll('[data-workspace-view]')];

for (const button of buttons) {
  button.addEventListener('click', () => {
    const view = button.dataset.workspaceView;
    workspace.dataset.view = view;
    if (view === 'library') {
      if (document.getElementById('rail-library').classList.contains('collapsed')) {
        document.getElementById('btn-reopen-lib').click();
      }
      document.getElementById('btn-collapse-lib').setAttribute('aria-expanded', 'true');
    }
    for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
    window.dispatchEvent(new Event('resize'));
  });
}

workspace.dataset.view = 'canvas';

// The desktop collapse action returns to the canvas on small screens, too.
document.getElementById('btn-collapse-lib').addEventListener('click', () => {
  if (matchMedia('(max-width: 900px)').matches) buttons[0].click();
});

const samples = document.getElementById('btn-samples');
samples.textContent = 'Quick presets';
samples.title = 'Open the locally available quick-start presets';
samples.addEventListener('click', event => {
  event.stopImmediatePropagation();
  document.querySelector('[data-pane="quick"]').click();
  if (matchMedia('(max-width: 900px)').matches) document.getElementById('dock').scrollIntoView();
}, { capture: true });

document.addEventListener('keydown', event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's' && !event.shiftKey && !event.altKey) {
    event.preventDefault();
    event.stopImmediatePropagation();
    document.getElementById('btn-save').click();
  }
}, { capture: true });
