// Content script for AI Text Assistant

// Create and inject CSS styles
const style = document.createElement('style');
style.textContent = `
  .ai-text-assistant-menu {
    position: absolute;
    z-index: 10000;
    background: white;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    padding: 8px;
    min-width: 200px;
    display: none;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    animation: fadeIn 0.2s ease-out;
  }
  
  .ai-text-assistant-menu-title {
    font-size: 12px;
    color: #888;
    padding: 4px 8px;
    margin-bottom: 4px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  
  .ai-text-assistant-menu-item {
    display: flex;
    align-items: center;
    padding: 8px;
    color: #333;
    font-size: 14px;
    cursor: pointer;
    border-radius: 6px;
  }
  
  .ai-text-assistant-menu-item:hover {
    background-color: #f5f5f7;
  }
  
  .ai-text-assistant-menu-item svg {
    margin-right: 8px;
    width: 18px;
    height: 18px;
  }
  
  .ai-text-assistant-results {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 10001;
    background: white;
    border-radius: 12px;
    box-shadow: 0 4px 24px rgba(0, 0, 0, 0.2);
    padding: 16px;
    max-width: 90vw;
    width: 500px;
    max-height: 80vh;
    display: none;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    animation: fadeIn 0.3s ease-out;
    overflow: auto;
  }
  
  .ai-text-assistant-results-title {
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 12px;
    color: #333;
    padding-bottom: 8px;
    border-bottom: 1px solid #eee;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .ai-text-assistant-results-content {
    font-size: 15px;
    line-height: 1.5;
    color: #333;
    white-space: pre-wrap;
  }
  
  .ai-text-assistant-loading {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 32px;
  }
  
  .ai-text-assistant-loading-spinner {
    width: 24px;
    height: 24px;
    border: 3px solid #f3f3f3;
    border-top: 3px solid #3498db;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }
  
  .ai-text-assistant-error {
    color: #e74c3c;
    padding: 12px;
    background-color: #fef2f2;
    border-radius: 8px;
    margin-top: 8px;
  }
  
  .ai-text-assistant-button {
    background: none;
    border: none;
    cursor: pointer;
    color: #888;
    border-radius: 4px;
    padding: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .ai-text-assistant-button:hover {
    background-color: #f5f5f7;
    color: #555;
  }
  
  .ai-text-assistant-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.3);
    z-index: 10000;
    display: none;
  }
  
  .ai-text-assistant-button-group {
    display: flex;
    gap: 8px;
    margin-top: 12px;
  }
  
  .ai-text-assistant-copy-button {
    flex: 1;
    padding: 8px 16px;
    background-color: #f5f5f7;
    border: none;
    border-radius: 6px;
    font-size: 14px;
    font-weight: 500;
    color: #333;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
  }
  
  .ai-text-assistant-copy-button:hover {
    background-color: #e5e5ea;
  }
  
  .ai-text-assistant-done-button {
    flex: 1;
    padding: 8px 16px;
    background-color: #0066ff;
    border: none;
    border-radius: 6px;
    font-size: 14px;
    font-weight: 500;
    color: white;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
  }
  
  .ai-text-assistant-done-button:hover {
    background-color: #0055e5;
  }
  
  .ai-text-assistant-submenu {
    margin-left: 8px;
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.2s ease-out;
  }
  
  .ai-text-assistant-submenu.active {
    max-height: 200px;
  }
  
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;
document.head.appendChild(style);

// Create DOM elements
let menu = null;
let results = null;
let overlay = null;
let selectedText = "";

function createMenu() {
  if (menu) return;
  
  menu = document.createElement('div');
  menu.className = 'ai-text-assistant-menu';
  menu.innerHTML = `
    <div class="ai-text-assistant-menu-title">
      AI Text Assistant
      <button class="ai-text-assistant-button" id="ai-text-assistant-close-menu">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
    </div>
    
    <div class="ai-text-assistant-menu-item" data-operation="improve">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      Improve Text
    </div>
    
    <div class="ai-text-assistant-menu-item" data-operation="translate">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 5H15M9 3V5M10.5 19L15 9M13.5 19L19 9M12 15H18M10 12L4 19M7.5 15H2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      Translate
      <div class="ai-text-assistant-submenu" id="translate-submenu">
        <div class="ai-text-assistant-menu-item" data-operation="translate-en">English</div>
        <div class="ai-text-assistant-menu-item" data-operation="translate-de">German</div>
        <div class="ai-text-assistant-menu-item" data-operation="translate-fa">Persian</div>
      </div>
    </div>
    
    <div class="ai-text-assistant-menu-item" data-operation="summarize">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 6H20M4 12H12M4 18H20" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      Summarize
    </div>
    
    <div class="ai-text-assistant-menu-item" data-operation="simplify">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 9L11 12L8 15M13 15H16M5 3H19C20.1046 3 21 3.89543 21 5V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V5C3 3.89543 3.89543 3 5 3Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      Simplify
    </div>
    
    <div class="ai-text-assistant-menu-item" data-operation="tone">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14.5 14H18M10 14H3M3 8H10M14 8H21M11 17L13 8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      Adjust Tone
      <div class="ai-text-assistant-submenu" id="tone-submenu">
        <div class="ai-text-assistant-menu-item" data-operation="formal">Formal</div>
        <div class="ai-text-assistant-menu-item" data-operation="casual">Casual</div>
      </div>
    </div>
  `;
  
  document.body.appendChild(menu);
  
  // Add event listeners
  menu.querySelector('#ai-text-assistant-close-menu').addEventListener('click', hideMenu);
  
  // Toggle submenus
  menu.querySelector('[data-operation="translate"]').addEventListener('click', (e) => {
    const submenu = document.getElementById('translate-submenu');
    submenu.classList.toggle('active');
    e.stopPropagation();
  });
  
  menu.querySelector('[data-operation="tone"]').addEventListener('click', (e) => {
    const submenu = document.getElementById('tone-submenu');
    submenu.classList.toggle('active');
    e.stopPropagation();
  });
  
  // Handle menu item clicks
  const menuItems = menu.querySelectorAll('.ai-text-assistant-menu-item[data-operation]');
  menuItems.forEach(item => {
    item.addEventListener('click', (e) => {
      const operation = e.currentTarget.getAttribute('data-operation');
      if (operation !== 'translate' && operation !== 'tone') {
        processOperation(operation);
      }
    });
  });
}

function createResults() {
  if (results) return;
  
  results = document.createElement('div');
  results.className = 'ai-text-assistant-results';
  results.innerHTML = `
    <div class="ai-text-assistant-results-title">
      <span id="ai-text-assistant-results-title-text">AI Assistant Result</span>
      <button class="ai-text-assistant-button" id="ai-text-assistant-close-results">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
    </div>
    
    <div class="ai-text-assistant-results-content" id="ai-text-assistant-results-content"></div>
    
    <div class="ai-text-assistant-button-group">
      <button class="ai-text-assistant-copy-button" id="ai-text-assistant-copy">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M8 4V16C8 17.1046 8.89543 18 10 18H18C19.1046 18 20 17.1046 20 16V7.41421C20 6.88378 19.7893 6.37507 19.4142 6L16 2.58579C15.6249 2.21071 15.1162 2 14.5858 2H10C8.89543 2 8 2.89543 8 4Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M16 18V20C16 21.1046 15.1046 22 14 22H6C4.89543 22 4 21.1046 4 20V8C4 6.89543 4.89543 6 6 6H8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        Copy to Clipboard
      </button>
      <button class="ai-text-assistant-done-button" id="ai-text-assistant-done">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M5 13L9 17L19 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        Done
      </button>
    </div>
  `;
  
  document.body.appendChild(results);
  
  // Add event listeners
  results.querySelector('#ai-text-assistant-close-results').addEventListener('click', hideResults);
  results.querySelector('#ai-text-assistant-done').addEventListener('click', hideResults);
  
  results.querySelector('#ai-text-assistant-copy').addEventListener('click', () => {
    const content = document.getElementById('ai-text-assistant-results-content').textContent;
    navigator.clipboard.writeText(content)
      .then(() => {
        const copyButton = document.getElementById('ai-text-assistant-copy');
        const originalText = copyButton.innerHTML;
        copyButton.innerHTML = `
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5 13L9 17L19 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          Copied!
        `;
        
        setTimeout(() => {
          copyButton.innerHTML = originalText;
        }, 2000);
      });
  });
}

function createOverlay() {
  if (overlay) return;
  
  overlay = document.createElement('div');
  overlay.className = 'ai-text-assistant-overlay';
  document.body.appendChild(overlay);
  
  overlay.addEventListener('click', () => {
    hideMenu();
    hideResults();
  });
}

function showMenu(x, y) {
  createMenu();
  
  menu.style.display = 'block';
  menu.style.left = `${x}px`;
  menu.style.top = `${y}px`;
  
  // Ensure menu stays within viewport
  const rect = menu.getBoundingClientRect();
  if (rect.right > window.innerWidth) {
    menu.style.left = `${window.innerWidth - rect.width - 10}px`;
  }
  if (rect.bottom > window.innerHeight) {
    menu.style.top = `${y - rect.height}px`;
  }
}

function hideMenu() {
  if (menu) {
    menu.style.display = 'none';
    
    // Reset submenus
    const submenus = document.querySelectorAll('.ai-text-assistant-submenu');
    submenus.forEach(submenu => submenu.classList.remove('active'));
  }
  
  if (overlay) {
    overlay.style.display = 'none';
  }
}

function showResults() {
  createResults();
  createOverlay();
  
  results.style.display = 'block';
  overlay.style.display = 'block';
}

function hideResults() {
  if (results) {
    results.style.display = 'none';
  }
  
  if (overlay) {
    overlay.style.display = 'none';
  }
}

function setLoading(isLoading) {
  const contentEl = document.getElementById('ai-text-assistant-results-content');
  
  if (isLoading) {
    contentEl.innerHTML = `
      <div class="ai-text-assistant-loading">
        <div class="ai-text-assistant-loading-spinner"></div>
      </div>
    `;
  }
}

function showError(message) {
  const contentEl = document.getElementById('ai-text-assistant-results-content');
  contentEl.innerHTML = `
    <div class="ai-text-assistant-error">${message}</div>
  `;
}

// Process the selected operation
function processOperation(operation) {
  hideMenu();
  showResults();
  setLoading(true);
  
  // Update the title based on operation
  const titleEl = document.getElementById('ai-text-assistant-results-title-text');
  switch (operation) {
    case 'improve':
      titleEl.textContent = 'Improved Text';
      break;
    case 'translate-en':
      titleEl.textContent = 'Translated to English';
      break;
    case 'translate-de':
      titleEl.textContent = 'Translated to German';
      break;
    case 'translate-fa':
      titleEl.textContent = 'Translated to Persian';
      break;
    case 'summarize':
      titleEl.textContent = 'Summary';
      break;
    case 'simplify':
      titleEl.textContent = 'Simplified Text';
      break;
    case 'formal':
      titleEl.textContent = 'Formal Tone';
      break;
    case 'casual':
      titleEl.textContent = 'Casual Tone';
      break;
    default:
      titleEl.textContent = 'AI Assistant Result';
  }
  
  // Get provider settings from storage
  chrome.storage.sync.get('defaultProvider', (result) => {
    const provider = result.defaultProvider || 'openai';
    
    // Send message to background script for processing
    chrome.runtime.sendMessage({
      action: 'processText',
      text: selectedText,
      operation: operation,
      provider: provider
    }, (response) => {
      setLoading(false);
      
      if (response.error) {
        showError(response.error);
      } else {
        document.getElementById('ai-text-assistant-results-content').textContent = response.processedText;
      }
    });
  });
}

// Initialize
document.addEventListener('mouseup', function(e) {
  const selection = window.getSelection();
  
  if (selection.toString().trim().length > 0) {
    selectedText = selection.toString().trim();
    
    // Don't show the menu if clicking on our own UI elements
    if (e.target.closest('.ai-text-assistant-menu') || 
        e.target.closest('.ai-text-assistant-results')) {
      return;
    }
    
    const rect = selection.getRangeAt(0).getBoundingClientRect();
    const x = rect.left + (rect.width / 2) + window.scrollX;
    const y = rect.bottom + window.scrollY;
    
    showMenu(x, y);
  } else {
    // Only hide the menu when clicking outside of it
    if (!e.target.closest('.ai-text-assistant-menu')) {
      hideMenu();
    }
  }
});

// Listen for messages from background script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "showMenu" && request.text) {
    selectedText = request.text;
    const x = Math.max(window.innerWidth / 2, 100);
    const y = Math.max(window.innerHeight / 2, 100);
    showMenu(x, y);
  }
});
