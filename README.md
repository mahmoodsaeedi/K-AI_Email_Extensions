AI Text Assistant Chrome Extension
A Chrome extension that provides AI-powered text operations (translate, improve, summarize, simplify, adjust tone) using multiple AI providers (OpenAI, Google Gemini).

Features
Multiple AI Providers: Use OpenAI or Google Gemini for text processing
Text Operations:
Translate to English, German, or Persian
Improve text quality and clarity
Summarize lengthy content
Simplify complex text
Adjust tone (formal or casual)
User-friendly Interface:
Select text → See popup menu → Choose operation → View results
Minimalist design with line icons
Results displayed in popup (not just copied to clipboard)
Configuration:
Set default AI provider
Configure API keys for each provider
Installation
For Development
Clone this repository
Run yarn install to install dependencies
Run yarn build to build the extension
Open Chrome and navigate to chrome://extensions/
Enable "Developer mode" in the top-right corner
Click "Load unpacked" and select the build directory
For Users
Download the extension package
Extract the zip file
Open Chrome and navigate to chrome://extensions/
Enable "Developer mode" in the top-right corner
Click "Load unpacked" and select the extracted directory
Configuration
After installing the extension, click the extension icon in the toolbar
Click the "Settings" button
Enter your API keys:
OpenAI API key (from OpenAI Dashboard)
Google Gemini API key (from Google AI Dashboard)
Select your default AI provider
Click "Save"
Usage
Select text on any webpage
A popup menu will appear near your selection
Choose an operation:
Improve Text
Translate (English, German, Persian)
Summarize
Simplify
Adjust Tone (Formal, Casual)
View the processed result in a popup
Copy to clipboard if desired
Alternatively, right-click on selected text and choose "AI Text Assistant" from the context menu.

Demo
To see a demonstration of how the extension works without installing it, open test_page.html in a browser.

Building from Source
# Install dependencies
yarn install

# Build the extension
yarn build

# The extension will be in the 'build' directory
License
MIT

Credits
React
Chrome Extension API
