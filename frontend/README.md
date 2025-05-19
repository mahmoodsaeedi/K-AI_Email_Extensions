# AI Text Assistant Chrome Extension

A Chrome extension that provides AI-powered text operations (translate, improve, summarize, simplify, adjust tone) using multiple AI providers (OpenAI, Google Gemini).

## Features

- **Multiple AI Providers**: Use OpenAI or Google Gemini for text processing
- **Text Operations**:
  - Translate to English, German, or Persian
  - Improve text quality and clarity
  - Summarize lengthy content
  - Simplify complex text
  - Adjust tone (formal or casual)
- **Gmail Integration**:
  - AI-powered email replies in the same language and tone as the original
  - "AI Reply" button appears in Gmail compose window
  - Analyzes original email content for context-aware responses
- **User-friendly Interface**:
  - Select text → See popup menu → Choose operation → View results
  - Minimalist design with line icons
  - Results displayed in popup (not just copied to clipboard)
- **Configuration**:
  - Set default AI provider
  - Configure API keys for each provider

## Installation

### For Development

1. Clone this repository
2. Run `yarn install` to install dependencies
3. Run `yarn build` to build the extension
4. Open Chrome and navigate to `chrome://extensions/`
5. Enable "Developer mode" in the top-right corner
6. Click "Load unpacked" and select the `build` directory

### For Users

1. Download the extension package
2. Extract the zip file
3. Open Chrome and navigate to `chrome://extensions/`
4. Enable "Developer mode" in the top-right corner
5. Click "Load unpacked" and select the extracted directory

## Configuration

1. After installing the extension, click the extension icon in the toolbar
2. Click the "Settings" button
3. Enter your API keys:
   - OpenAI API key (from [OpenAI Dashboard](https://platform.openai.com/api-keys))
   - Google Gemini API key (from [Google AI Dashboard](https://ai.google.dev/))
4. Select your default AI provider
5. Click "Save"

## Usage

### General Text Operations

1. Select text on any webpage
2. A popup menu will appear near your selection
3. Choose an operation:
   - Improve Text
   - Translate (English, German, Persian)
   - Summarize
   - Simplify
   - Adjust Tone (Formal, Casual)
4. View the processed result in a popup
5. Copy to clipboard if desired

Alternatively, right-click on selected text and choose "AI Text Assistant" from the context menu.

### Gmail Integration

1. When composing a reply in Gmail, you'll see an "AI Reply" button in the compose toolbar
2. Click the button to open the AI Reply dialog
3. Enter instructions for how you want to respond (e.g., "Agree with the proposal" or "Politely decline")
4. Check options to maintain the same language and/or tone as the original email
5. Click "Generate Reply" to create a response
6. Review the generated reply and click "Use This Reply" to insert it into your compose area

## Demo

To see a demonstration of how the extension works without installing it:
- Open `test_page.html` for general text operations demo
- Open `gmail_demo.html` for Gmail integration demo

## Building from Source

```bash
# Install dependencies
yarn install

# Build the extension
yarn build

# The extension will be in the 'build' directory
```

## License

MIT

## Credits

- [React](https://reactjs.org/)
- [Chrome Extension API](https://developer.chrome.com/docs/extensions/)