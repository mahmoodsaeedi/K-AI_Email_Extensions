// Background script for AI Text Assistant

// Initialize context menu
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "ai-text-assistant",
    title: "AI Text Assistant",
    contexts: ["selection"]
  });
});

// Handle context menu clicks
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "ai-text-assistant" && info.selectionText) {
    chrome.tabs.sendMessage(tab.id, {
      action: "showMenu",
      text: info.selectionText
    });
  }
});

// Listen for messages from content script or popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  // Process text with AI
  if (request.action === "processText") {
    const { text, operation, provider } = request;
    
    // Get API keys from storage
    chrome.storage.sync.get(["openaiKey", "geminiKey", "defaultProvider"], async (result) => {
      const apiKey = provider === "openai" ? result.openaiKey : 
                    provider === "gemini" ? result.geminiKey : 
                    result.defaultProvider === "openai" ? result.openaiKey : 
                    result.geminiKey;
      
      let processedText = "";
      let error = null;
      
      try {
        if (provider === "openai" || (provider === "auto" && result.defaultProvider === "openai")) {
          processedText = await processWithOpenAI(text, operation, apiKey);
        } else {
          processedText = await processWithGemini(text, operation, apiKey);
        }
      } catch (err) {
        error = err.message;
      }
      
      sendResponse({ processedText, error });
    });
    
    // Return true to indicate we'll respond asynchronously
    return true;
  }
  
  // Process email reply
  if (request.action === "processEmailReply") {
    const { prompt, provider } = request;
    
    // Get API keys from storage
    chrome.storage.sync.get(["openaiKey", "geminiKey", "defaultProvider"], async (result) => {
      const apiKey = provider === "openai" ? result.openaiKey : 
                    provider === "gemini" ? result.geminiKey : 
                    result.defaultProvider === "openai" ? result.openaiKey : 
                    result.geminiKey;
      
      let processedText = "";
      let error = null;
      
      try {
        if (provider === "openai" || (provider === "auto" && result.defaultProvider === "openai")) {
          processedText = await processEmailWithOpenAI(prompt, apiKey);
        } else {
          processedText = await processEmailWithGemini(prompt, apiKey);
        }
      } catch (err) {
        error = err.message;
      }
      
      sendResponse({ processedText, error });
    });
    
    // Return true to indicate we'll respond asynchronously
    return true;
  }
});

// Process text with OpenAI
async function processWithOpenAI(text, operation, apiKey) {
  if (!apiKey) {
    throw new Error("OpenAI API key is not configured");
  }
  
  let prompt = "";
  
  switch (operation) {
    case "translate-en":
      prompt = `Translate the following text to English: "${text}"`;
      break;
    case "translate-de":
      prompt = `Translate the following text to German: "${text}"`;
      break;
    case "translate-fa":
      prompt = `Translate the following text to Persian: "${text}"`;
      break;
    case "improve":
      prompt = `Improve this text while maintaining its original meaning: "${text}"`;
      break;
    case "summarize":
      prompt = `Summarize the following text concisely: "${text}"`;
      break;
    case "simplify":
      prompt = `Simplify the following text to make it easier to understand: "${text}"`;
      break;
    case "formal":
      prompt = `Rewrite the following text in a formal tone: "${text}"`;
      break;
    case "casual":
      prompt = `Rewrite the following text in a casual, friendly tone: "${text}"`;
      break;
    default:
      prompt = `Process this text: "${text}"`;
  }
  
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: "You are a helpful assistant that processes text." },
        { role: "user", content: prompt }
      ],
      max_tokens: 1000
    })
  });
  
  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.error?.message || "Error processing with OpenAI");
  }
  
  return data.choices[0].message.content.trim();
}

// Process text with Gemini
async function processWithGemini(text, operation, apiKey) {
  if (!apiKey) {
    throw new Error("Gemini API key is not configured");
  }
  
  let prompt = "";
  
  switch (operation) {
    case "translate-en":
      prompt = `Translate the following text to English: "${text}"`;
      break;
    case "translate-de":
      prompt = `Translate the following text to German: "${text}"`;
      break;
    case "translate-fa":
      prompt = `Translate the following text to Persian: "${text}"`;
      break;
    case "improve":
      prompt = `Improve this text while maintaining its original meaning: "${text}"`;
      break;
    case "summarize":
      prompt = `Summarize the following text concisely: "${text}"`;
      break;
    case "simplify":
      prompt = `Simplify the following text to make it easier to understand: "${text}"`;
      break;
    case "formal":
      prompt = `Rewrite the following text in a formal tone: "${text}"`;
      break;
    case "casual":
      prompt = `Rewrite the following text in a casual, friendly tone: "${text}"`;
      break;
    default:
      prompt = `Process this text: "${text}"`;
  }
  
  const response = await fetch(`https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent?key=${apiKey}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            { text: prompt }
          ]
        }
      ],
      generationConfig: {
        maxOutputTokens: 1000
      }
    })
  });
  
  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.error?.message || "Error processing with Gemini");
  }
  
  return data.candidates[0].content.parts[0].text.trim();
}

// Process email with OpenAI
async function processEmailWithOpenAI(prompt, apiKey) {
  if (!apiKey) {
    throw new Error("OpenAI API key is not configured");
  }
  
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: "You are a helpful assistant that generates email replies based on the original email content." },
        { role: "user", content: prompt }
      ],
      max_tokens: 1000
    })
  });
  
  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.error?.message || "Error processing with OpenAI");
  }
  
  return data.choices[0].message.content.trim();
}

// Process email with Gemini
async function processEmailWithGemini(prompt, apiKey) {
  if (!apiKey) {
    throw new Error("Gemini API key is not configured");
  }
  
  const response = await fetch(`https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent?key=${apiKey}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            { text: prompt }
          ]
        }
      ],
      generationConfig: {
        maxOutputTokens: 1000
      }
    })
  });
  
  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.error?.message || "Error processing with Gemini");
  }
  
  return data.candidates[0].content.parts[0].text.trim();
}