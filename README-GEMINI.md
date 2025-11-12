Google Gemini (Generative Language) integration

This project can optionally forward chat requests to Google Gemini (Generative Language API).

How to enable

1. Copy `.env.example` to `.env` and set one or both keys:
   - `GEMINI_API_KEY` (or `GOOGLE_API_KEY`) — your Google API key with access to the Generative Language API
   - `GEMINI_MODEL` — model name (example: `text-bison-001`; if you have a Gemini model name use that)
   - Optionally, set `CHAT_PROVIDER=gemini` to force using Gemini. By default, the server prefers Gemini when available.

2. Start the server (`npm run server`) or `npm run dev` to run server + frontend.

Notes
- This is a lightweight, best-effort integration: the Generative Language API response shapes may vary. The server attempts to read common fields from the response but you should verify your model name and response format.
- For production use you may prefer to use OAuth2 / Google Cloud service accounts and the official client libraries for authentication. This example uses an API key query parameter for simplicity.
- If Gemini calls fail the server will fall back to OpenAI (when available).

If you want, I can try to add a more robust Gemini integration using Google Cloud client libraries (service account + token exchange).