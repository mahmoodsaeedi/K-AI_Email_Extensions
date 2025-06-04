# KAI Text Assistant Chrome Extension

KAI is a Chrome extension that provides AI-powered text operations (translate, improve, summarize, simplify, adjust tone) using multiple AI providers (OpenAI, Google Gemini).

## Features

- **Multiple AI Providers**: Use OpenAI or Google Gemini for text processing
- **Text Operations**:
  - Translate to English, German, or Persian
  - Improve text quality and clarity
  - Summarize lengthy content
  - Simplify complex text
  - Adjust tone (formal or casual)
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

## Demo

To see a demonstration of how the extension works without installing it, open `test_page.html` in a browser.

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
