const database = new Promise((resolve, reject) => {
  const request = indexedDB.open('vfxmento-local-library', 1);
  request.onupgradeneeded = () => request.result.createObjectStore('projects', { keyPath: 'id' });
  request.onsuccess = () => resolve(request.result);
  request.onerror = () => reject(request.error);
});

async function records(action, value) {
  const db = await database;
  return new Promise((resolve, reject) => {
    const transaction = db.transaction('projects', action === 'getAll' ? 'readonly' : 'readwrite');
    const request = transaction.objectStore('projects')[action](value);
    transaction.oncomplete = () => resolve(request.result);
    transaction.onerror = () => reject(transaction.error);
  });
}

const dialog = document.createElement('dialog');
dialog.className = 'workshop-dialog local-library';
dialog.innerHTML = `<header class="workshop-dialog-head"><h2>Local project library</h2><button type="button" class="mini-btn" data-close aria-label="Close library">×</button></header>
  <div class="workshop-dialog-body"><p>Projects stay in this browser, including imported images. Download a project backup before clearing browser data.</p>
  <form><label>Project name<input name="name" required maxlength="100" value="Untitled project"></label><button class="btn-primary" type="submit">Save current project</button></form>
  <p role="status" aria-live="polite"></p><div data-projects></div></div>`;
document.body.append(dialog);
const status = dialog.querySelector('[role=status]');
dialog.querySelector('[data-close]').onclick = () => dialog.close();

async function refresh() {
  const projects = (await records('getAll')).sort((a, b) => b.updated - a.updated);
  const list = dialog.querySelector('[data-projects]');
  list.replaceChildren();
  if (!projects.length) { list.textContent = 'No saved projects yet.'; return; }
  for (const project of projects) {
    const row = document.createElement('div');
    row.className = 'sample-manage-row';
    const label = document.createElement('strong');
    label.textContent = project.name;
    row.append(label);
    for (const action of ['Load', 'Download', 'Delete']) {
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'mini-btn'; button.textContent = action;
      button.onclick = async () => {
        try {
          if (action === 'Load') {
            const transfer = new DataTransfer();
            transfer.items.add(new File([project.blob], project.filename, { type: project.blob.type }));
            const input = document.getElementById('file-preset');
            input.files = transfer.files;
            input.dispatchEvent(new Event('change', { bubbles: true }));
            dialog.close();
          } else if (action === 'Download') {
            const url = URL.createObjectURL(project.blob);
            const anchor = document.createElement('a'); anchor.href = url; anchor.download = project.filename;
            anchor.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
          } else if (confirm(`Delete "${project.name}" from this browser?`)) {
            await records('delete', project.id); await refresh();
          }
        } catch (error) { status.textContent = `Could not ${action.toLowerCase()} project: ${error.message}`; }
      };
      row.append(button);
    }
    list.append(row);
  }
}

function captureProject() {
  return new Promise((resolve, reject) => {
    const cleanup = () => { document.removeEventListener('click', capture, true); clearTimeout(timer); };
    const capture = async event => {
      const anchor = event.target.closest?.('a[download]');
      if (!anchor || !anchor.href.startsWith('blob:')) return;
      event.preventDefault(); event.stopImmediatePropagation(); cleanup();
      try { resolve({ blob: await (await fetch(anchor.href)).blob(), filename: anchor.download }); }
      catch (error) { reject(error); }
    };
    const timer = setTimeout(() => { cleanup(); reject(new Error('Project export timed out. Try downloading a backup first.')); }, 20000);
    document.addEventListener('click', capture, true);
    document.getElementById('btn-save').click();
  });
}

dialog.querySelector('form').onsubmit = async event => {
  event.preventDefault();
  const button = event.submitter; button.disabled = true; status.textContent = 'Saving project…';
  try {
    const project = await captureProject();
    await records('put', { ...project, id: crypto.randomUUID(), name: dialog.querySelector('input').value.trim() || 'Untitled project', updated: Date.now() });
    await refresh(); status.textContent = 'Project saved on this computer.';
  } catch (error) { status.textContent = `Could not save project: ${error.message}`; }
  finally { button.disabled = false; }
};

const button = document.getElementById('btn-cloud-presets');
button.hidden = false; button.textContent = 'Local library'; button.title = 'Save and load projects in this browser';
button.addEventListener('click', async event => {
  event.stopImmediatePropagation(); status.textContent = ''; dialog.showModal();
  try { await refresh(); } catch (error) { status.textContent = `Local storage is unavailable: ${error.message}`; }
}, { capture: true });

function connectFilterSave() {
  for (const command of document.querySelectorAll('.layer-filter-stack-commands button')) {
    if (command.dataset.localSave || !['Save', '保存'].includes(command.textContent.trim())) continue;
    command.dataset.localSave = 'true';
    command.textContent = 'Save project locally';
    command.addEventListener('click', event => {
      event.stopImmediatePropagation(); button.click();
    }, { capture: true });
  }
}
new MutationObserver(connectFilterSave).observe(document.getElementById('params-body'), { childList: true, subtree: true });
connectFilterSave();
