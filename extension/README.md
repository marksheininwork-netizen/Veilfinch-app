# Veilfinch — AI Privacy Check
Experimental desktop Chrome extension. Use synthetic examples only until independently tested.
Unzip, open chrome://extensions, enable Developer mode and choose Load unpacked. Select the folder containing manifest.json. Reload existing AI tabs.
Open the toolbar popup or open index.html directly for offline text review. Try example, redact, then check and copy the selection. TXT, CSV and Markdown up to 250 KB.
The extension runs on chatgpt.com, claude.ai and gemini.google.com. It asks before standard file input, file drop and pasted file events and warns about selected plain text paste patterns. Cancel attempts to stop event propagation. OK releases the original. No automatic file scanning, OCR, typed text monitoring, Gmail, Drive or cloud services. No analytics or network calls in this code.
This is not a security boundary. Sites can read file inputs independently, bypass DOM events, or use other upload flows. Dialogs can be suppressed. Pattern matches can be wrong. Never rely on this to prevent leaks.
Run node test.cjs for simulated checks. For browser testing install Python Playwright and Chromium (python -m playwright install chromium) and run python test.py. The test uses a simulated page with an intercepted URL. Live-site validation remains pending.
