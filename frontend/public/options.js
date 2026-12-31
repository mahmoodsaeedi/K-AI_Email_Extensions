'use strict';
const keys = ['openaiKey', 'geminiKey'];
const field = id => document.getElementById(id);
function showMessage(text, type) {
  const el = field('message');
  el.textContent = text;
  el.className = `message message-${type}`;
  el.style.display = 'block';
}
async function initialize() {
  await chrome.storage.session.setAccessLevel({ accessLevel: 'TRUSTED_CONTEXTS' });
  await chrome.storage.sync.setAccessLevel({ accessLevel: 'TRUSTED_CONTEXTS' });
  await chrome.storage.sync.remove(keys);
  const settings = await chrome.storage.session.get(keys);
  const prefs = await chrome.storage.local.get('defaultProvider');
  for (const key of keys) field(key).value = settings[key] || '';
  field('defaultProvider').value = prefs.defaultProvider === 'gemini' ? 'gemini' : 'openai';
}
initialize().catch(() => showMessage('Unable to load settings.', 'error'));
field('saveButton').addEventListener('click', async () => {
  try {
    const values = Object.fromEntries(keys.map(k => [k, field(k).value.trim()]));
    if (Object.values(values).some(v => v.length > 512 || /[\r\n]/.test(v))) return showMessage('Invalid API key format.', 'error');
    await chrome.storage.session.set(values);
    await chrome.storage.local.set({ defaultProvider: field('defaultProvider').value === 'gemini' ? 'gemini' : 'openai' });
    await chrome.storage.sync.remove(keys);
    showMessage('Settings saved for this browser session.', 'success');
  } catch { showMessage('Unable to save settings.', 'error'); }
});
field('resetButton').addEventListener('click', async () => {
  if (!confirm('Clear API keys and provider settings?')) return;
  try {
    await chrome.storage.session.remove(keys);
    await chrome.storage.sync.remove(keys);
    await chrome.storage.local.remove('defaultProvider');
    for (const key of keys) field(key).value = '';
    field('defaultProvider').value = 'openai';
    showMessage('Settings reset.', 'success');
  } catch { showMessage('Unable to reset settings.', 'error'); }
});
