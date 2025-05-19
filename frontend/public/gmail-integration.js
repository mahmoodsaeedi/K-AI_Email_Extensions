// Gmail integration for AI Text Assistant

// Observer to detect Gmail interface changes
const gmailObserver = new MutationObserver((mutations) => {
  mutations.forEach(() => {
    // Check if we're in Gmail and there's a compose window
    if (window.location.hostname === 'mail.google.com' && document.querySelector('div[role="dialog"] .Am.Al.editable')) {
      addReplyButtonIfNeeded();
    }
  });
});

// Start observing the Gmail interface
function startGmailObserver() {
  if (window.location.hostname === 'mail.google.com') {
    gmailObserver.observe(document.body, {
      childList: true,
      subtree: true
    });
    
    // Initial check
    if (document.querySelector('div[role="dialog"] .Am.Al.editable')) {
      addReplyButtonIfNeeded();
    }
  }
}

// Add our custom reply button to the Gmail compose window
function addReplyButtonIfNeeded() {
  // Check if our button already exists
  if (document.querySelector('.ai-text-assistant-gmail-button')) {
    return;
  }
  
  // Find Gmail's toolbar
  const toolbar = document.querySelector('div[role="dialog"] .btC');
  if (!toolbar) return;
  
  // Create our button
  const button = document.createElement('div');
  button.className = 'ai-text-assistant-gmail-button T-I J-J5-Ji aoO T-I-atl';
  button.style.marginRight = '8px';
  button.innerHTML = `
    <span class="ai-text-assistant-gmail-button-text">AI Reply</span>
  `;
  button.setAttribute('role', 'button');
  button.setAttribute('tabindex', '0');
  button.setAttribute('data-tooltip', 'Generate AI reply based on email context');
  
  // Add click event
  button.addEventListener('click', handleReplyWithAI);
  
  // Insert before the Send button
  const sendButton = toolbar.querySelector('.T-I.J-J5-Ji.aoO.v7.T-I-atl');
  if (sendButton) {
    toolbar.insertBefore(button, sendButton);
  } else {
    toolbar.appendChild(button);
  }
}

// Handle AI reply generation
function handleReplyWithAI() {
  // Extract original email content
  const originalEmail = extractOriginalEmail();
  
  // Show the AI instruction dialog
  showAIInstructionDialog(originalEmail);
}

// Extract the content of the original email
function extractOriginalEmail() {
  // In Gmail, the original email is usually in elements with class 'h7'
  const emailQuotes = document.querySelectorAll('.h7');
  let originalContent = '';
  
  if (emailQuotes.length > 0) {
    // Get the most recent email (first quote block)
    originalContent = emailQuotes[0].innerText || '';
  }
  
  return originalContent;
}

// Create and show the AI instruction dialog
function showAIInstructionDialog(originalEmail) {
  // Create the dialog elements if they don't exist
  if (!document.querySelector('.ai-text-assistant-email-dialog')) {
    createEmailDialog();
  }
  
  // Show the dialog
  document.getElementById('ai-text-assistant-email-dialog').style.display = 'block';
  document.getElementById('ai-text-assistant-email-overlay').style.display = 'block';
  
  // Store the original email content to be used later
  document.getElementById('ai-text-assistant-original-email').textContent = originalEmail;
  
  // Focus the instruction input
  document.getElementById('ai-text-assistant-instruction').focus();
}

// Create the email AI dialog
function createEmailDialog() {
  // Create the dialog
  const dialog = document.createElement('div');
  dialog.id = 'ai-text-assistant-email-dialog';
  dialog.className = 'ai-text-assistant-email-dialog';
  dialog.innerHTML = `
    <div class="ai-text-assistant-email-dialog-title">
      <span>Generate AI Email Reply</span>
      <button id="ai-text-assistant-email-close" class="ai-text-assistant-email-close-button">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
    </div>
    
    <div class="ai-text-assistant-email-dialog-content">
      <div class="ai-text-assistant-email-instruction-container">
        <label for="ai-text-assistant-instruction">How would you like to reply?</label>
        <input type="text" id="ai-text-assistant-instruction" placeholder="e.g., 'Agree with the proposal' or 'Politely decline'">
      </div>
      
      <div class="ai-text-assistant-email-options">
        <div class="ai-text-assistant-email-option">
          <input type="checkbox" id="ai-text-assistant-same-language" checked>
          <label for="ai-text-assistant-same-language">Maintain same language</label>
        </div>
        <div class="ai-text-assistant-email-option">
          <input type="checkbox" id="ai-text-assistant-same-tone" checked>
          <label for="ai-text-assistant-same-tone">Match tone of original email</label>
        </div>
      </div>
      
      <div id="ai-text-assistant-email-result-container" class="ai-text-assistant-email-result-container" style="display: none;">
        <label>Generated Reply:</label>
        <div id="ai-text-assistant-email-result" class="ai-text-assistant-email-result"></div>
      </div>
      
      <!-- Hidden element to store original email content -->
      <div id="ai-text-assistant-original-email" style="display: none;"></div>
      
      <div class="ai-text-assistant-email-actions">
        <button id="ai-text-assistant-email-cancel" class="ai-text-assistant-email-button ai-text-assistant-email-button-cancel">Cancel</button>
        <button id="ai-text-assistant-email-generate" class="ai-text-assistant-email-button ai-text-assistant-email-button-generate">Generate Reply</button>
        <button id="ai-text-assistant-email-use" class="ai-text-assistant-email-button ai-text-assistant-email-button-use" style="display: none;">Use This Reply</button>
      </div>
    </div>
  `;
  
  // Create the overlay
  const overlay = document.createElement('div');
  overlay.id = 'ai-text-assistant-email-overlay';
  overlay.className = 'ai-text-assistant-email-overlay';
  
  // Add styles
  const styles = document.createElement('style');
  styles.textContent = `
    .ai-text-assistant-email-dialog {
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: white;
      border-radius: 12px;
      box-shadow: 0 4px 24px rgba(0, 0, 0, 0.2);
      width: 600px;
      max-width: 90vw;
      z-index: 10001;
      display: none;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }
    
    .ai-text-assistant-email-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.3);
      z-index: 10000;
      display: none;
    }
    
    .ai-text-assistant-email-dialog-title {
      font-size: 16px;
      font-weight: 600;
      padding: 16px;
      border-bottom: 1px solid #eee;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .ai-text-assistant-email-close-button {
      background: none;
      border: none;
      cursor: pointer;
      color: #888;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 4px;
      border-radius: 4px;
    }
    
    .ai-text-assistant-email-close-button:hover {
      background-color: #f5f5f7;
      color: #555;
    }
    
    .ai-text-assistant-email-dialog-content {
      padding: 16px;
    }
    
    .ai-text-assistant-email-instruction-container {
      margin-bottom: 16px;
    }
    
    .ai-text-assistant-email-instruction-container label {
      display: block;
      font-size: 14px;
      font-weight: 500;
      margin-bottom: 8px;
      color: #555;
    }
    
    #ai-text-assistant-instruction {
      width: 100%;
      padding: 10px 12px;
      font-size: 14px;
      border: 1px solid #ddd;
      border-radius: 6px;
      background-color: #f8f8fa;
    }
    
    #ai-text-assistant-instruction:focus {
      outline: none;
      border-color: #0066ff;
      box-shadow: 0 0 0 2px rgba(0, 102, 255, 0.1);
    }
    
    .ai-text-assistant-email-options {
      display: flex;
      gap: 16px;
      margin-bottom: 16px;
    }
    
    .ai-text-assistant-email-option {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    
    .ai-text-assistant-email-option label {
      font-size: 14px;
      color: #555;
    }
    
    .ai-text-assistant-email-result-container {
      margin-top: 16px;
      margin-bottom: 16px;
    }
    
    .ai-text-assistant-email-result-container label {
      display: block;
      font-size: 14px;
      font-weight: 500;
      margin-bottom: 8px;
      color: #555;
    }
    
    .ai-text-assistant-email-result {
      padding: 12px;
      background-color: #f8f8fa;
      border: 1px solid #eee;
      border-radius: 6px;
      font-size: 14px;
      line-height: 1.5;
      max-height: 200px;
      overflow-y: auto;
      white-space: pre-wrap;
    }
    
    .ai-text-assistant-email-actions {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
      margin-top: 16px;
    }
    
    .ai-text-assistant-email-button {
      padding: 10px 16px;
      font-size: 14px;
      font-weight: 500;
      border: none;
      border-radius: 6px;
      cursor: pointer;
    }
    
    .ai-text-assistant-email-button-cancel {
      background-color: #f5f5f7;
      color: #333;
    }
    
    .ai-text-assistant-email-button-cancel:hover {
      background-color: #e5e5ea;
    }
    
    .ai-text-assistant-email-button-generate, .ai-text-assistant-email-button-use {
      background-color: #0066ff;
      color: white;
    }
    
    .ai-text-assistant-email-button-generate:hover, .ai-text-assistant-email-button-use:hover {
      background-color: #0055e5;
    }
    
    .ai-text-assistant-gmail-button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background-color: #0066ff;
      color: white;
      cursor: pointer;
      padding: 0 16px;
      height: 36px;
      border-radius: 4px;
      font-size: 14px;
      font-weight: 500;
    }
    
    .ai-text-assistant-gmail-button:hover {
      background-color: #0055e5;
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
      animation: ai-text-assistant-spin 1s linear infinite;
    }
    
    @keyframes ai-text-assistant-spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `;
  
  // Append elements to body
  document.body.appendChild(styles);
  document.body.appendChild(dialog);
  document.body.appendChild(overlay);
  
  // Add event listeners
  document.getElementById('ai-text-assistant-email-close').addEventListener('click', hideEmailDialog);
  document.getElementById('ai-text-assistant-email-cancel').addEventListener('click', hideEmailDialog);
  document.getElementById('ai-text-assistant-email-overlay').addEventListener('click', hideEmailDialog);
  document.getElementById('ai-text-assistant-email-generate').addEventListener('click', generateEmailReply);
  document.getElementById('ai-text-assistant-email-use').addEventListener('click', useGeneratedReply);
  
  // Add Enter key press to generate reply
  document.getElementById('ai-text-assistant-instruction').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      generateEmailReply();
    }
  });
}

// Hide the email dialog
function hideEmailDialog() {
  document.getElementById('ai-text-assistant-email-dialog').style.display = 'none';
  document.getElementById('ai-text-assistant-email-overlay').style.display = 'none';
  
  // Reset the dialog
  document.getElementById('ai-text-assistant-instruction').value = '';
  document.getElementById('ai-text-assistant-email-result-container').style.display = 'none';
  document.getElementById('ai-text-assistant-email-generate').style.display = 'inline-block';
  document.getElementById('ai-text-assistant-email-use').style.display = 'none';
}

// Generate AI reply for email
function generateEmailReply() {
  const instruction = document.getElementById('ai-text-assistant-instruction').value.trim();
  const originalEmail = document.getElementById('ai-text-assistant-original-email').textContent;
  const sameLang = document.getElementById('ai-text-assistant-same-language').checked;
  const sameTone = document.getElementById('ai-text-assistant-same-tone').checked;
  
  if (!instruction) {
    alert('Please provide instructions for the AI reply.');
    return;
  }
  
  if (!originalEmail) {
    alert('Could not detect the original email content.');
    return;
  }
  
  // Show loading
  const resultContainer = document.getElementById('ai-text-assistant-email-result-container');
  resultContainer.style.display = 'block';
  document.getElementById('ai-text-assistant-email-result').innerHTML = `
    <div class="ai-text-assistant-loading">
      <div class="ai-text-assistant-loading-spinner"></div>
    </div>
  `;
  
  // Hide generate button, show use button later
  document.getElementById('ai-text-assistant-email-generate').style.display = 'none';
  
  // Create a prompt for the AI that includes instructions to maintain language and tone
  let prompt = `Original email: "${originalEmail}"\n\n`;
  prompt += `Instructions: ${instruction}\n\n`;
  
  if (sameLang) {
    prompt += "Maintain the same language as the original email. ";
  }
  
  if (sameTone) {
    prompt += "Match the tone, formality level, and style of the original email. ";
  }
  
  prompt += "Generate a complete, ready-to-send email reply.";
  
  // Get the default provider from storage
  chrome.storage.sync.get('defaultProvider', (result) => {
    const provider = result.defaultProvider || 'openai';
    
    // Send message to background script for processing
    chrome.runtime.sendMessage({
      action: 'processEmailReply',
      prompt: prompt,
      provider: provider
    }, (response) => {
      if (response.error) {
        document.getElementById('ai-text-assistant-email-result').textContent = `Error: ${response.error}`;
      } else {
        document.getElementById('ai-text-assistant-email-result').textContent = response.processedText;
        document.getElementById('ai-text-assistant-email-use').style.display = 'inline-block';
      }
    });
  });
}

// Use the generated reply in Gmail compose
function useGeneratedReply() {
  const generatedReply = document.getElementById('ai-text-assistant-email-result').textContent;
  
  // Find Gmail compose area
  const composeArea = document.querySelector('div[role="dialog"] .Am.Al.editable');
  if (composeArea) {
    // Set the reply text
    composeArea.innerHTML = generatedReply;
    
    // Focus on the compose area
    composeArea.focus();
  }
  
  // Hide the dialog
  hideEmailDialog();
}

// Initialize Gmail integration
startGmailObserver();
