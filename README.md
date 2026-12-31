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
  - Select text → Right-click → Choose operation → View results in an extension tab
  - Minimalist design with line icons
  - Results displayed in an extension-owned tab (not just copied to clipboard)
- **Configuration**:
  - Set default AI provider
  - Configure API keys for each provider

## Installation

Requires Node.js 22.12+ (Node.js 24 recommended). The build uses Vite.

### For Development

1. Clone this repository
2. Change to `frontend/` and run `yarn install` to install dependencies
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
2. Right-click and choose “AI Text Assistant — send selection to AI”
3. Choose an operation:
   - Improve Text
   - Translate (English, German, Persian)
   - Summarize
   - Simplify
   - Adjust Tone (Formal, Casual)
4. View the result in a private extension tab
5. Copy to clipboard if desired

The extension does not automatically read pages or send selected text until you choose an operation.

## Demo

To see a demonstration of how the extension works without installing it, open `test_page.html` in a browser.

## Building from Source

```bash
cd frontend
# Install dependencies
yarn install --frozen-lockfile

# Build the extension
yarn build

# The extension will be in the 'build' directory
```

## License

MIT

## Credits

- [React](https://reactjs.org/)
- [Chrome Extension API](https://developer.chrome.com/docs/extensions/)

## Security and privacy

API keys are session-only (re-enter them after restarting Chrome). Previously synced keys are removed on upgrade; rotate those old keys in your provider dashboard. Only the chosen text is sent to the selected provider when you explicitly choose an operation. No telemetry is included. Do not send confidential or regulated data without permission. The optional status API is not needed for extension operation and requires a separately configured bearer token. See [SECURITY.md](SECURITY.md) for deployment guidance. Model availability depends on your provider account; this is a portfolio prototype.

### Security checks

Run `cd frontend && yarn test` for extension checks and `python -m unittest tests.test_backend_security` from the repository root with backend and test requirements installed.
