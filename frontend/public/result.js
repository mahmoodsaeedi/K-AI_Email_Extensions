'use strict';
const id = new URLSearchParams(location.search).get('id');
const valid = /^result:[0-9a-f-]{36}$/.test(id || '');
const status = document.getElementById('status');
const output = document.getElementById('result');
const copy = document.getElementById('copy');
let timer;
function render(record) {
  clearTimeout(timer);
  output.textContent = '';
  copy.disabled = true;
  if (!record || record.expires <= Date.now()) {
    status.textContent = 'This result has expired or was cleared.';
    if (valid) chrome.storage.session.remove(id).catch(() => {});
    return;
  }
  timer = setTimeout(() => render(null), record.expires - Date.now());
  document.getElementById('title').textContent = record.title || 'AI result';
  status.textContent = record.status === 'error' ? record.message : record.status === 'done' ? `Processed by ${record.provider}. Review the result before using it.` : 'Processing selection…';
  if (record.status === 'done') {
    output.textContent = record.text;
    copy.disabled = false;
  }
}
if (valid) {
  chrome.storage.onChanged.addListener((changes, area) => { if (area === 'session' && Object.hasOwn(changes, id)) render(changes[id].newValue); });
  chrome.storage.session.get(id).then(r => render(r[id])).catch(() => render(null));
} else render(null);
copy.addEventListener('click', async () => { try { await navigator.clipboard.writeText(output.textContent); status.textContent = 'Copied.'; } catch { status.textContent = 'Copy failed.'; } });
document.getElementById('clear').addEventListener('click', async () => { if (valid) await chrome.storage.session.remove(id); render(null); });
