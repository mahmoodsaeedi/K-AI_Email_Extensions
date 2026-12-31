import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [openaiKey, setOpenaiKey] = useState("");
  const [geminiKey, setGeminiKey] = useState("");
  const [defaultProvider, setDefaultProvider] = useState("openai");
  const [saveStatus, setSaveStatus] = useState("");

  // Load saved settings
  useEffect(() => {
    // Check if we're in a Chrome extension environment
    if (typeof chrome !== 'undefined' && chrome.storage?.session) {
      Promise.all([chrome.storage.session.get(['openaiKey', 'geminiKey']), chrome.storage.local.get('defaultProvider')]).then(([keys, prefs]) => {
        setOpenaiKey(keys.openaiKey || '');
        setGeminiKey(keys.geminiKey || '');
        setDefaultProvider(prefs.defaultProvider === 'gemini' ? 'gemini' : 'openai');
      }).catch(() => setSaveStatus('Unable to load extension settings.'));
    }
  }, []);

  // Save settings
  const saveSettings = async () => {
    if (typeof chrome === 'undefined' || !chrome.storage?.session) {
      setSaveStatus('Install the extension to configure API keys.'); return;
    }
    try {
      await chrome.storage.session.setAccessLevel({ accessLevel: 'TRUSTED_CONTEXTS' });
      await chrome.storage.sync.setAccessLevel({ accessLevel: 'TRUSTED_CONTEXTS' });
      await chrome.storage.session.set({ openaiKey: openaiKey.trim(), geminiKey: geminiKey.trim() });
      await chrome.storage.local.set({ defaultProvider });
      await chrome.storage.sync.remove(['openaiKey', 'geminiKey']);
      setSaveStatus('Settings saved for this browser session.');
    } catch { setSaveStatus('Unable to save settings.'); }
  };

  if (typeof chrome === 'undefined' || !chrome.storage?.session) {
    return <main className="app-container"><h1>KAI Text Assistant</h1><p>AI-powered text transformations using your own provider. Install the extension to configure keys; this public demo does not collect credentials.</p><a href="test_page.html">Open simulated demo</a></main>;
  }
  return (
    <div className="app-container">
      <div className="header">
        <img src="icon48.png" alt="AI Text Assistant" className="app-icon" />
        <h1>AI Text Assistant</h1>
      </div>

      {saveStatus && (
        <div className="save-status">{saveStatus}</div>
      )}

      <div className="settings-container">
        <p>Keys are held only for the browser session. Selected text is sent to the configured AI provider only after you choose an operation.</p>
        <div className="form-group">
          <label htmlFor="defaultProvider">Default AI Provider</label>
          <select 
            id="defaultProvider" 
            value={defaultProvider}
            onChange={(e) => setDefaultProvider(e.target.value)}
          >
            <option value="openai">OpenAI</option>
            <option value="gemini">Google Gemini</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="openaiKey">OpenAI API Key</label>
          <input 
            type="password" 
            id="openaiKey" 
            placeholder="sk-..." 
            value={openaiKey}
            onChange={(e) => setOpenaiKey(e.target.value)}
          />
          <div className="api-info">
            Get your API key from <a href="https://platform.openai.com/api-keys" target="_blank" rel="noreferrer">OpenAI Dashboard</a>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="geminiKey">Google Gemini API Key</label>
          <input 
            type="password" 
            id="geminiKey" 
            placeholder="AI..." 
            value={geminiKey}
            onChange={(e) => setGeminiKey(e.target.value)}
          />
          <div className="api-info">
            Get your API key from <a href="https://ai.google.dev/" target="_blank" rel="noreferrer">Google AI Dashboard</a>
          </div>
        </div>

        <button className="save-button" onClick={saveSettings}>Save Settings</button>
      </div>

      <div className="how-to-use">
        <h2>How to Use</h2>
        <p>
          1. Configure your API keys above<br />
          2. Select text on any webpage<br />
          3. Right-click and choose AI Text Assistant<br />
          4. Choose an operation (Translate, Improve, etc.)<br />
          5. View the AI-processed result in an extension tab
        </p>
      </div>
    </div>
  );
}

export default App;
