/* Simple chat proxy server
   - POST /api/chat { message: string }
   - Forwards to OpenAI Chat Completions if process.env.OPENAI_API_KEY is set
   - Returns { reply: string }

   NOTE: Run with Node 18+ (fetch is global). Keep your OPENAI_API_KEY in env var and do not commit it.
*/

const express = require("express");
require('dotenv').config();
const cors = require("cors");
const bodyParser = require("body-parser");
const path = require("path");
const fs = require('fs');
const chatService = require('./services/chatService');

// Import routes
const chatRoutes = require('./routes/chat');

// Initialize Express app
const app = express();
const port = process.env.PORT || 3002;

// Error handling for uncaught exceptions
process.on('uncaughtException', function(err) {
    console.error('Uncaught Exception:', err);
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(bodyParser.json());

// Routes
app.use('/api/chat', chatRoutes);

// Basic health check
app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
});

app.use(cors());
app.use(bodyParser.json());

// Simple file upload support for user avatars
const multer = require('multer');
const uploadsDir = path.join(__dirname, 'data', 'uploads');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });
const storageM = multer.diskStorage({
  destination: function (req, file, cb) { cb(null, uploadsDir); },
  filename: function (req, file, cb) { const name = Date.now() + '-' + file.originalname.replace(/[^a-zA-Z0-9_.-]/g,''); cb(null, name); }
});
const upload = multer({ storage: storageM, limits: { fileSize: 5 * 1024 * 1024 } });

// Serve uploaded files
app.use('/uploads', express.static(uploadsDir));



// history storage (file-based simple implementation)
const dataDir = path.join(__dirname, "data");
const historyFile = path.join(dataDir, "history.json");

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

function readHistory() {
  try {
    if (!fs.existsSync(historyFile)) return [];
    const raw = fs.readFileSync(historyFile, "utf8");
    return JSON.parse(raw || "[]");
  } catch (err) {
    console.error("readHistory error", err);
    return [];
  }
}

function appendHistory(entry) {
  try {
    const h = readHistory();
    // redact long provider error details before storing to history to avoid leaking secrets
    if (entry && typeof entry.text === 'string') {
      const txt = entry.text;
      // if it's a provider error message, replace with a short, user-friendly text
      if (/OpenAI error:|Gemini error:|API key not valid|Incorrect API key provided/i.test(txt)) {
        entry = { sender: 'bot', text: 'Lỗi server: Lỗi nhà cung cấp (kiểm tra cấu hình API key).', ts: entry.ts || Date.now() };
      }
    }
    h.push(entry);
    fs.writeFileSync(historyFile, JSON.stringify(h, null, 2), "utf8");
  } catch (err) {
    console.error("appendHistory error", err);
  }
}

// Helper to check whether a key looks like a real key or just a placeholder
function keyLooksValid(key) {
  if (!key) return false;
  return !/your[-_ ]?key|\*{3,}|sk-your/i.test(key);
}

// --- Users store & simple API (moved here so dataDir is available) ---
const usersFile = path.join(dataDir, 'users.json');
function readUsers(){ try { if(!fs.existsSync(usersFile)) return []; return JSON.parse(fs.readFileSync(usersFile,'utf8')||'[]'); } catch(e){ console.error('readUsers',e); return []; } }
function writeUsers(u){ try { fs.writeFileSync(usersFile, JSON.stringify(u,null,2),'utf8'); return true; } catch(e){ console.error('writeUsers',e); return false; } }

// Optional nodemailer if SMTP provided
let mailer = null;
if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
  try {
    const nodemailer = require('nodemailer');
    mailer = nodemailer.createTransport({ host: process.env.SMTP_HOST, port: parseInt(process.env.SMTP_PORT || '587',10), secure: !!process.env.SMTP_SECURE, auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } });
  } catch (e) { console.error('nodemailer init failed', e); mailer = null; }
}

// Register endpoint: accepts multipart/form-data with optional 'photo'
app.post('/api/register', upload.single('photo'), async (req,res)=>{
  try{
    const { name, email, dob } = req.body || {};
    if(!name) return res.status(400).json({ error: 'Missing name' });
    // generate 10-digit card
    const card = Array.from({length:10}).map(()=>String(Math.floor(Math.random()*10))).join('');
    const last4 = card.slice(-4);
    const users = readUsers();
    const ttlHours = parseInt(process.env.REGISTER_CARD_TTL_HOURS || '24', 10);
    const created = Date.now();
    const expiresAt = created + ttlHours * 60 * 60 * 1000;
    const u = { id: Date.now(), name: name, email: email||null, dob: dob||null, card, cardLast4: last4, photoUrl: null, created, expiresAt };
    if(req.file){
      // expose via /uploads
      u.photoUrl = `/uploads/${path.basename(req.file.path)}`;
    }
    users.push(u);
    writeUsers(users);
    // attempt to send email with card if mailer configured
    let emailSent = false;
    if (mailer && u.email) {
      try {
        await mailer.sendMail({ from: process.env.FROM_EMAIL || process.env.SMTP_USER, to: u.email, subject: 'Mã thẻ đăng ký Health-Plus', text: `Mã thẻ của bạn: ${card}\nHạn sử dụng: ${new Date(expiresAt).toLocaleString()}` });
        emailSent = true;
      } catch (err) { console.error('send email failed', err); }
    }
    return res.json({ ok:true, card, expiresAt: u.expiresAt, emailSent, user: { name: u.name, cardLast4: u.cardLast4, photoUrl: u.photoUrl, email: u.email, dob: u.dob } });
  }catch(err){ console.error('register err',err); return res.status(500).json({ error: 'server error' }); }
});

// resend email
app.post('/api/send-card-email', async (req, res) => {
  const { card } = req.body || {};
  if (!card) return res.status(400).json({ error: 'Missing card' });
  const users = readUsers();
  const u = users.find(x => x.card === String(card));
  if (!u) return res.status(404).json({ error: 'Not found' });
  if (!mailer) return res.json({ ok: false, message: 'SMTP not configured' });
  try { await mailer.sendMail({ from: process.env.FROM_EMAIL || process.env.SMTP_USER, to: u.email, subject: 'Mã thẻ đăng ký Health-Plus', text: `Mã thẻ của bạn: ${u.card}\nHạn sử dụng: ${new Date(u.expiresAt).toLocaleString()}` }); return res.json({ ok: true }); } catch (err) { console.error('resend err', err); return res.status(500).json({ ok: false }); }
});

// Login endpoint: expects JSON { card }
app.post('/api/login', bodyParser.json(), (req,res)=>{
  try{
    const { card } = req.body || {};
    if(!card) return res.status(400).json({ error: 'Missing card' });
    const users = readUsers();
    const found = users.find(u => u.card === String(card));
    if(!found) return res.status(404).json({ error: 'Not found' });
    return res.json({ ok:true, user: { name: found.name, cardLast4: found.cardLast4, photoUrl: found.photoUrl, email: found.email, dob: found.dob } });
  }catch(err){ console.error('login err',err); return res.status(500).json({ error: 'server error' }); }
});

// Get user by last4 (convenience; not secure) - returns first match
app.get('/api/user/by-last4/:last4', (req,res)=>{
  try{
    const { last4 } = req.params;
    const users = readUsers();
    const found = users.find(u => u.cardLast4 === String(last4));
    if(!found) return res.status(404).json({ error: 'Not found' });
    return res.json({ ok:true, user: { name: found.name, cardLast4: found.cardLast4, photoUrl: found.photoUrl, email: found.email, dob: found.dob } });
  }catch(err){ console.error('get by last4 err',err); return res.status(500).json({ error: 'server error' }); }
});

// Update user (allow multipart/form-data with optional photo) - identifies by card in URL
app.put('/api/users/:card', upload.single('photo'), (req, res) => {
  try {
    const card = req.params.card;
    const users = readUsers();
    const idx = users.findIndex(u => u.card === String(card));
    if (idx === -1) return res.status(404).json({ error: 'Not found' });
    const body = req.body || {};
    if (body.name) users[idx].name = body.name;
    if (body.email) users[idx].email = body.email;
    if (body.dob) users[idx].dob = body.dob;
    if (req.file) {
      users[idx].photoUrl = `/uploads/${path.basename(req.file.path)}`;
    }
    writeUsers(users);
    return res.json({ ok: true, user: users[idx] });
  } catch (err) { console.error('update user err', err); return res.status(500).json({ error: 'server error' }); }
});


app.get("/api/chat/history", (req, res) => {
  const h = readHistory();
  res.json({ history: h });
});

// delete/clear history
app.delete("/api/chat/history", (req, res) => {
  try {
    fs.writeFileSync(historyFile, JSON.stringify([], null, 2), "utf8");
    return res.json({ ok: true });
  } catch (err) {
    console.error("clear history error", err);
    return res.status(500).json({ error: "Could not clear history" });
  }
});

// Return safe config info (no secrets) to help debugging provider selection
app.get('/api/chat/config', (req, res) => {
  const hasGeminiKey = keyLooksValid(process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '');
  const hasOpenAIKey = keyLooksValid(process.env.OPENAI_API_KEY || '');
  const providerEnv = (process.env.CHAT_PROVIDER || '').toLowerCase();
  // Prefer explicit env override first. If none set, prefer OpenAI when available (more likely to be configured by devs),
  // otherwise fall back to Gemini. This makes local testing with OpenAI easier when a Gemini placeholder exists.
  let chosen = null;
  if (providerEnv === 'gemini' && hasGeminiKey) chosen = 'gemini';
  else if (providerEnv === 'openai' && hasOpenAIKey) chosen = 'openai';
  else if (hasOpenAIKey) chosen = 'openai';
  else if (hasGeminiKey) chosen = 'gemini';
  else chosen = null;

  return res.json({
    chosenProvider: chosen,
    envCHAT_PROVIDER: process.env.CHAT_PROVIDER || null,
    hasOpenAIKey: hasOpenAIKey,
    hasGeminiKey: hasGeminiKey,
    geminiModel: process.env.GEMINI_MODEL || null,
    openaiModel: process.env.OPENAI_MODEL || null,
  });
});

// Lightweight Gemini / Google Generative Language API key+model check
async function checkGeminiKey() {
  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '';
  const model = process.env.GEMINI_MODEL || process.env.GEMINI_DEFAULT_MODEL || 'text-bison-001';
  const base = process.env.GEMINI_API_URL || 'https://generativelanguage.googleapis.com/v1beta2';

  if (!keyLooksValid(apiKey)) {
    return { ok: false, reason: 'no_key', message: 'No Gemini/Google API key configured or key looks like a placeholder.' };
  }

  const url = `${base}/models/${encodeURIComponent(model)}?key=${encodeURIComponent(apiKey)}`;
  try {
    const resp = await fetch(url, { method: 'GET' });
    if (resp.ok) {
      // model exists and key is valid for that model
      return { ok: true, status: resp.status, message: 'Model available' };
    }
  // don't return raw provider internals to caller; summarize
  return { ok: false, status: resp.status, reason: 'provider_response', message: `Provider returned status ${resp.status}` };
  } catch (err) {
    return { ok: false, reason: 'network_error', message: String(err) };
  }
}

// Expose an endpoint to let front-end/devs validate Gemini config without making a generateText call
app.get('/api/chat/check-gemini', async (req, res) => {
  const result = await checkGeminiKey();
  // only expose safe fields
  const safe = {
    ok: !!result.ok,
    reason: result.reason || null,
    status: result.status || null,
    checkedModel: process.env.GEMINI_MODEL || process.env.GEMINI_DEFAULT_MODEL || 'text-bison-001',
  };
  return res.json(safe);
});

app.post("/api/chat", async (req, res) => {
  const { message } = req.body || {};
  if (!message) return res.status(400).json({ error: "Missing message" });

  // Get user language preference
  const lang = req.headers['accept-language']?.includes('vi') ? 'vi' : 'en';

  // Process message through chat service
  const reply = await chatService.processMessage(message, lang);

  // Save messages to history
  const userEntry = { sender: "user", text: message, ts: Date.now() };
  const botEntry = { sender: "bot", text: reply, ts: Date.now() };
  appendHistory(userEntry);
  appendHistory(botEntry);

  // choose provider: CHAT_PROVIDER env can be 'gemini' or 'openai'
  const provider = (process.env.CHAT_PROVIDER || '').toLowerCase();
  // validate keys (treat placeholders as absent)
  const rawGeminiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '';
  const geminiKeyLooksValid = keyLooksValid(rawGeminiKey);
  const hasGemini = geminiKeyLooksValid;
  // Treat OpenAI key as present only if it looks like a real key (not the example placeholder)
  const rawOpenAIKey = process.env.OPENAI_API_KEY || '';
  const openAIKeyLooksValid = !!rawOpenAIKey && keyLooksValid(rawOpenAIKey);
  const hasOpenAI = openAIKeyLooksValid;
  // Respect explicit CHAT_PROVIDER if set; otherwise prefer OpenAI when available, then Gemini.
  let chosen = null;
  if (provider === 'gemini' && hasGemini) chosen = 'gemini';
  else if (provider === 'openai' && hasOpenAI) chosen = 'openai';
  else if (hasOpenAI) chosen = 'openai';
  else if (hasGemini) chosen = 'gemini';
  else chosen = null;

  if (!chosen) {
    const fallback = "Chat chưa được cấu hình trên server. Vui lòng cấu hình OPENAI_API_KEY hoặc GEMINI_API_KEY (Google API key).";
    appendHistory({ sender: "bot", text: fallback, ts: Date.now() });
    return res.json({ reply: fallback });
  }

  // Helper: call OpenAI (existing behavior)
  async function callOpenAI(userMessage) {
    const apiKey = process.env.OPENAI_API_KEY;
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        // Default to gpt-5-mini for clients if OPENAI_MODEL isn't explicitly set.
        // Ensure your OpenAI account has access to this model (billing/quota).
        model: process.env.OPENAI_MODEL || "gpt-5-mini",
        messages: [
          { role: "system", content: "Bạn là trợ lý chăm sóc sức khỏe thân thiện, trả lời ngắn gọn, hữu ích và lịch sự." },
          { role: "user", content: userMessage },
        ],
        max_tokens: 500,
        temperature: parseFloat(process.env.OPENAI_TEMPERATURE || "0.2"),
      }),
    });

    if (!response.ok) {
      const text = await response.text();
      throw new Error(`OpenAI error: ${text}`);
    }

    const data = await response.json();
    return data?.choices?.[0]?.message?.content || "";
  }

  // Helper: call Google Gemini / Generative Language API (best-effort)
  async function callGemini(userMessage) {
    // You can set GEMINI_API_KEY (or GOOGLE_API_KEY), GEMINI_MODEL, GEMINI_API_URL
    const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
    const model = process.env.GEMINI_MODEL || process.env.GEMINI_DEFAULT_MODEL || 'text-bison-001';
    // Default base URL for Generative Language API (v1beta2)
    const base = process.env.GEMINI_API_URL || 'https://generativelanguage.googleapis.com/v1beta2';

    const url = `${base}/models/${model}:generateText?key=${encodeURIComponent(apiKey)}`;

    const body = {
      prompt: { text: userMessage },
      temperature: parseFloat(process.env.GEMINI_TEMPERATURE || '0.2'),
      maxOutputTokens: parseInt(process.env.GEMINI_MAX_OUTPUT_TOKENS || '512', 10),
    };

    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const txt = await response.text();
      throw new Error(`Gemini error: ${txt}`);
    }

    const data = await response.json();
    // response shape may vary; try common fields
    const candidates = data?.candidates || data?.outputs || null;
    if (Array.isArray(candidates) && candidates.length > 0) {
      // try a few shapes
      const c = candidates[0];
      return c?.content || c?.output || c?.text || c?.message || JSON.stringify(c);
    }

    // fallback: attempt to extract a string from top-level
    return data?.output?.[0]?.content || data?.content || '';
  }

  try {
    let replyText = '';
    if (chosen === 'gemini') {
      // pre-check Gemini key/model availability to give clearer errors and avoid expensive calls
      const geminiCheck = await checkGeminiKey();
      if (!geminiCheck.ok) {
        console.error('Gemini pre-check failed:', geminiCheck);
        // fall back to OpenAI if available
        if (hasOpenAI) {
          replyText = await callOpenAI(message);
        } else {
          throw new Error('Gemini configuration invalid or key missing');
        }
      } else {
        try {
          replyText = await callGemini(message);
        } catch (err) {
          // If Gemini fails at runtime and OpenAI is available, fall back
          console.error('Gemini call failed:', err);
          if (hasOpenAI) {
            replyText = await callOpenAI(message);
          } else {
            throw err;
          }
        }
      }
    } else {
      // chosen === 'openai'
      replyText = await callOpenAI(message);
    }

    // sanitize provider replies: if provider returned an error string, hide internals
    let trimmed = (replyText || '').toString().trim();
    const providerErrorPattern = /Gemini error:|OpenAI error:|API key not valid|Incorrect API key provided|API_KEY_INVALID/i;
    if (providerErrorPattern.test(trimmed) || trimmed.length === 0) {
      trimmed = 'Lỗi server: Lỗi cấu hình API của dịch vụ chat. Vui lòng kiểm tra biến môi trường API key.';
    }
    appendHistory({ sender: "bot", text: trimmed, ts: Date.now() });
    return res.json({ reply: trimmed });
  } catch (err) {
    console.error(err);
    const msg = err?.message || String(err);

    // Detect API key invalid messages from providers
    const isGeminiKeyInvalid = /API key not valid|API_KEY_INVALID/i.test(msg);
    const isOpenAIKeyInvalid = /invalid_api_key|Incorrect API key provided/i.test(msg);

    // Friendly short message to send to clients (avoid dumping provider internals)
    let friendly = 'Lỗi server: Lỗi cấu hình API của dịch vụ chat. Vui lòng kiểm tra biến môi trường API key.';

    // If the error is caused by an invalid Gemini key and OpenAI is available, try falling back
    if (isGeminiKeyInvalid && hasOpenAI) {
      try {
        const fb = await callOpenAI(message);
        const trimmedFb = (fb || '').toString().trim();
        appendHistory({ sender: 'bot', text: trimmedFb, ts: Date.now() });
        return res.json({ reply: trimmedFb });
      } catch (fbErr) {
        console.error('Fallback to OpenAI failed after Gemini key invalid:', fbErr);
        appendHistory({ sender: 'bot', text: friendly, ts: Date.now() });
        return res.json({ reply: friendly });
      }
    }

    // If the error is caused by an invalid OpenAI key and Gemini is available, try falling back
    if (isOpenAIKeyInvalid && hasGemini) {
      try {
        const fb = await callGemini(message);
        const trimmedFb = (fb || '').toString().trim();
        appendHistory({ sender: 'bot', text: trimmedFb, ts: Date.now() });
        return res.json({ reply: trimmedFb });
      } catch (fbErr) {
        console.error('Fallback to Gemini failed after OpenAI key invalid:', fbErr);
        appendHistory({ sender: 'bot', text: friendly, ts: Date.now() });
        return res.json({ reply: friendly });
      }
    }

    // General invalid-key case or other provider errors: return friendly message
    appendHistory({ sender: "bot", text: friendly, ts: Date.now() });
    return res.json({ reply: friendly });
  }
});

// compute key-valid flags for startup diagnostics
const _rawOpenAIKey = process.env.OPENAI_API_KEY || '';
const openAIKeyLooksValid = keyLooksValid(_rawOpenAIKey);
const _rawGeminiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '';
const geminiKeyLooksValid = keyLooksValid(_rawGeminiKey);

app.listen(port, () => {
  // Startup info: show which provider will be used by default (no keys printed)
  const providers = [];
  if (openAIKeyLooksValid) providers.push('OpenAI');
  if (geminiKeyLooksValid) providers.push('Gemini');
  console.log(`Chat proxy listening on http://localhost:${port}`);
  if (providers.length === 0) {
    console.warn('Warning: No valid chat provider keys detected. Copy .env.example to .env and set OPENAI_API_KEY or GEMINI_API_KEY/GOOGLE_API_KEY.');
  } else {
    console.log(`Detected provider keys: ${providers.join(', ')} (keys not displayed)`);
  }
});
