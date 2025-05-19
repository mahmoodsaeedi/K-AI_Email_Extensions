// Load saved settings
document.addEventListener('DOMContentLoaded', () => {
  chrome.storage.sync.get(['openaiKey', 'geminiKey', 'defaultProvider'], (result) => {
    document.getElementById('openaiKey').value = result.openaiKey || '';
    document.getElementById('geminiKey').value = result.geminiKey || '';
    document.getElementById('defaultProvider').value = result.defaultProvider || 'openai';
  });
});

// Save settings
document.getElementById('saveButton').addEventListener('click', () => {
  const openaiKey = document.getElementById('openaiKey').value.trim();
  const geminiKey = document.getElementById('geminiKey').value.trim();
  const defaultProvider = document.getElementById('defaultProvider').value;
  
  chrome.storage.sync.set({
    openaiKey,
    geminiKey,
    defaultProvider
  }, () => {
    showMessage('Settings saved successfully!', 'success');
  });
});

// Reset settings
document.getElementById('resetButton').addEventListener('click', () => {
  if (confirm('Are you sure you want to reset all settings?')) {
    chrome.storage.sync.clear(() => {
      document.getElementById('openaiKey').value = '';
      document.getElementById('geminiKey').value = '';
      document.getElementById('defaultProvider').value = 'openai';
      
      showMessage('All settings have been reset.', 'success');
    });
  }
});

// Helper function to show messages
function showMessage(text, type) {
  const messageEl = document.getElementById('message');
  messageEl.textContent = text;
  messageEl.className = `message message-${type}`;
  messageEl.style.display = 'block';
  
  setTimeout(() => {
    messageEl.style.display = 'none';
  }, 3000);
}
