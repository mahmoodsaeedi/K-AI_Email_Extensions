import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [openaiKey, setOpenaiKey] = useState("");
  const [geminiKey, setGeminiKey] = useState("");
  const [defaultProvider, setDefaultProvider] = useState("openai");
  const [saveStatus, setSaveStatus] = useState("");

  // Load saved settings
  useEffect(() => {
    // Check if we're in a Chrome extension environment
    if (typeof chrome !== 'undefined' && chrome.storage) {
      chrome.storage.sync.get(['openaiKey', 'geminiKey', 'defaultProvider'], (result) => {
        setOpenaiKey(result.openaiKey || '');
        setGeminiKey(result.geminiKey || '');
        setDefaultProvider(result.defaultProvider || 'openai');
      });
    }
  }, []);

  // Save settings
  const saveSettings = () => {
    if (typeof chrome !== 'undefined' && chrome.storage) {
      chrome.storage.sync.set({
        openaiKey,
        geminiKey,
        defaultProvider
      }, () => {
        setSaveStatus("Settings saved successfully!");
        setTimeout(() => setSaveStatus(""), 3000);
      });
    }
  };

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
          3. Use the popup menu or right-click context menu<br />
          4. Choose an operation (Translate, Improve, etc.)<br />
          5. View the AI-processed result
        </p>
      </div>
    </div>
  );
}

export default App;
