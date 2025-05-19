document.addEventListener('DOMContentLoaded', () => {
  // Get status elements
  const openaiStatus = document.getElementById('openai-status');
  const geminiStatus = document.getElementById('gemini-status');
  const defaultProviderEl = document.getElementById('default-provider');
  
  // Load API key status
  chrome.storage.sync.get(['openaiKey', 'geminiKey', 'defaultProvider'], (result) => {
    // Update OpenAI status
    if (result.openaiKey) {
      openaiStatus.textContent = 'Configured';
      openaiStatus.className = 'status-indicator status-configured';
    }
    
    // Update Gemini status
    if (result.geminiKey) {
      geminiStatus.textContent = 'Configured';
      geminiStatus.className = 'status-indicator status-configured';
    }
    
    // Update default provider
    const defaultProvider = result.defaultProvider || 'openai';
    defaultProviderEl.textContent = `Default: ${defaultProvider === 'openai' ? 'OpenAI' : 'Google Gemini'}`;
  });
  
  // Settings button
  document.getElementById('settings-button').addEventListener('click', () => {
    chrome.runtime.openOptionsPage();
  });
});
