# Chat proxy setup (Health-Plus)

This project includes a small chat proxy server (`server/chat-proxy.js`) that forwards chat messages to OpenAI and stores a simple file-based history at `server/data/history.json`.

## Quick setup (local)

1. Copy `.env.example` to `.env` and add your OpenAI key:

```powershell
copy .env.example .env
notepad .env
# then edit OPENAI_API_KEY=sk-... and save
```

2. Install server deps (if not yet installed):

```powershell
npm install
```

3. Start server + frontend together:

```powershell
npm run dev
```

This runs the chat proxy on `http://localhost:5000` and the React dev server (CRA). The CRA dev server is configured with `"proxy": "http://localhost:5000"` so calls to `/api/*` will be forwarded automatically.

4. Open the app (CRA will print the URL) and try `Trò chuyện trực tiếp`.

## Notes
- Do NOT commit your `.env` file. Keep the API key secret.
- In production, set `OPENAI_API_KEY` as an environment variable in your hosting provider (Render, Heroku, Azure, etc.).
- File-based history is for demo/dev only. For production use a proper DB and authentication.

If you'd like, I can add a simple deploy guide for Render/Heroku or migrate history to SQLite.

## Google Gemini / Generative Language API (optional)

The chat proxy can optionally call Google's Generative Language API (Gemini). To enable it, add the Gemini/Google keys to your `.env`:

```powershell
# copy the example and edit
Copy-Item .env.example .env
notepad .env
# Set one or more of:
# GEMINI_API_KEY=your-google-api-key
# or
# GOOGLE_API_KEY=your-google-api-key
# GEMINI_MODEL=models/text-bison-001   # or the Gemini model name you have access to
# Optionally force provider selection:
# CHAT_PROVIDER=gemini
```

Notes:
- If `CHAT_PROVIDER` is set to `gemini` the server will try Gemini first. If omitted the server prefers Gemini when a Gemini/Google key is present and falls back to OpenAI when only `OPENAI_API_KEY` is available.
- Ensure the `GEMINI_MODEL` matches a model your Google Cloud account has access to. The default in `.env.example` is `text-bison-001` which works with the Generative Language API when enabled for your project.

### Quick steps to enable Gemini API & create an API key (Google Cloud)

1. Open https://console.cloud.google.com and select your project (or create a new one).
2. In the left menu go to "APIs & Services" → "Library" and search for "Generative Language API" (or "Generative Models"). Click it and choose "Enable".
3. Go to "APIs & Services" → "Credentials" → "Create Credentials" → "API key". Copy the created key.
4. (Optional) Restrict the API key by HTTP referrers or IP addresses for security.
5. Paste the key into your `.env` as `GEMINI_API_KEY=<your-key>` or `GOOGLE_API_KEY=<your-key>` and set `GEMINI_MODEL` appropriately.

If the API responds with "API key not valid", verify billing is enabled for the project and that the key is not restricted in a way that prevents the request.

## Troubleshooting / diagnosing proxy errors (ECONNREFUSED / HTML returned)

If the React dev server shows a proxy error (e.g. "Could not proxy request /api/chat ... (ECONNREFUSED)") or the LiveChat UI shows HTML/`<!DOCTYPE` instead of JSON, do the following:

1. Confirm the chat proxy server is running (in a separate terminal):

```powershell
npm run server
# or run frontend + server together
npm run dev
```

You should see a console message like `Chat proxy listening on http://localhost:5000`.

2. Test the history endpoint in a new terminal (PowerShell):

```powershell
Invoke-RestMethod http://localhost:5000/api/chat/history
```

Expected: JSON array (e.g. `[]` or existing history). If you get HTML (`<!DOCTYPE`) that means the frontend dev server served the request (proxy didn't forward) or the backend returned HTML.

3. If you get `ECONNREFUSED`, check whether port 5000 is listening and which process owns it:

```powershell
netstat -aon | findstr :5000
```

If a PID is listed, find the process:

```powershell
tasklist /FI "PID eq <pid>"
```

4. Check `package.json` contains the CRA proxy field (should already be set):

```powershell
Get-Content package.json | Out-String | Select-String '"proxy"'
```

If you want me to run a verification here (I can start the server in this environment and test `/api/chat/history`), reply with **Run checks here** and I'll execute the checks and paste the outputs.
