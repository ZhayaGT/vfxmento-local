export function installPreviewDensity({grid, before, storageKey, defaultColumns, storage}) {
  if (!grid || !before) return null;
  if (storage === undefined) {
    try { storage = globalThis.localStorage; } catch { storage = null; }
  }
  const select = grid.ownerDocument.createElement('select');
  select.className = 'preview-density';
  select.setAttribute('aria-label', '每行预览数量');
  select.title = '每行预览数量：列数越少，预览越大';
  for (let columns = 1; columns <= 6; columns++) {
    const option = grid.ownerDocument.createElement('option');
    option.value = String(columns);
    option.textContent = columns + ' 列';
    select.appendChild(option);
  }
  const normalize = value => {
    const number = Number(value);
    return Number.isInteger(number) && number >= 1 && number <= 6 ? number : defaultColumns;
  };
  let columns = defaultColumns;
  try { columns = normalize(storage?.getItem(storageKey)); } catch {}
  const apply = value => {
    columns = normalize(value);
    select.value = String(columns);
    grid.style.setProperty('--preview-columns', String(columns));
    grid.dataset.previewColumns = String(columns);
  };
  apply(columns);
  select.addEventListener('change', () => {
    apply(select.value);
    try { storage?.setItem(storageKey, String(columns)); } catch {}
  });
  before.before(select);
  return select;
}
