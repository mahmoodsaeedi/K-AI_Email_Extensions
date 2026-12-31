'use strict';
document.addEventListener('DOMContentLoaded', async () => {
  document.getElementById('settings-button').addEventListener('click', () => chrome.runtime.openOptionsPage());
  try {
    const keys = await chrome.storage.session.get(['openaiKey', 'geminiKey']);
    const prefs = await chrome.storage.local.get('defaultProvider');
    for (const name of ['openai', 'gemini']) {
      if (keys[`${name}Key`]) {
        const node = document.getElementById(`${name}-status`);
        node.textContent = 'Configured';
        node.className = 'status-indicator status-configured';
      }
    }
    document.getElementById('default-provider').textContent = `Default: ${prefs.defaultProvider === 'gemini' ? 'Google Gemini' : 'OpenAI'}`;
  } catch { document.getElementById('default-provider').textContent = 'Open Settings to configure keys.'; }
});
