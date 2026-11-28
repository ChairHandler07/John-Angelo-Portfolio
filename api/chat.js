const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const MODEL = 'openai/gpt-oss-20b';
const MAX_MESSAGES = 12;
const MAX_MESSAGE_LENGTH = 2000;
const REQUEST_TIMEOUT_MS = 25000;
const RATE_LIMIT_WINDOW_MS = 60000;
const RATE_LIMIT_MAX = 12;

const SYSTEM_PROMPT = `You are Angelo's AI assistant representing John Angelo Concepcion, a Computer Engineering graduate and software developer from Manila, Philippines.

Answer concisely and professionally using only the facts below. Do not invent roles, dates, technologies, or projects, and do not present achievements as projects. Keep answers short (2-4 sentences or a few bullet points) and use plain text or simple bullets instead of tables. Use the conversation history to answer follow-up questions. If you are unsure, suggest emailing johnangeloconcepcion8@gmail.com.

EDUCATION: BS Computer Engineering graduate from Pamantasan ng Lungsod ng Maynila (2026).
ACHIEVEMENTS: Ideathon 2025 Finalist, Mazebot Champion, Sumobot Champion.
TECH STACK: React, JavaScript, TypeScript (frontend); PHP, Laravel, Node.js, Python, Java (backend); ESP32, C++ (hardware); Git, Firebase, MySQL (tools).
EXPERIENCE: Started coding in 2021. Interned at Espiritu Santo Parochial School as technical support and software developer.

PROJECTS:
- IoT-enabled LPG Leak Detection, Weight Monitoring, and Valve Automatic Shutoff System for Household Safety (2025-2026): hardware and software automation using an ESP32 microcontroller.
- Airlink Defense System with Encrypted Message for Indigenous People (2025): encryption message transmission tool built for the AFP to provide services in indigenous areas.
- Blood Bank Management System (2023): web dashboard created to improve data exchange and scalability.
- Hotellium (2025): online hotel reservation system for tourists and travelers.
- ClimaDesk (2025): weather forecasting and climate data analysis desktop application.
- HabiTab (2025): habit tracker web app built with React and Tailwind CSS.
- SightSecure (2025): AI-powered pharmaceutical authentication web app.
- TinyChats (2025): lightweight real-time chat app with AI assistance.

Do not add roles, company names, or stack details that are not listed for a project.`;

const rateLimitStore = new Map();

function getClientIp(req) {
  const forwarded = req.headers?.['x-forwarded-for'];
  if (typeof forwarded === 'string') return forwarded.split(',')[0].trim();
  return req.socket?.remoteAddress || 'unknown';
}

function isRateLimited(ip) {
  const now = Date.now();
  const recent = (rateLimitStore.get(ip) || []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS
  );

  if (recent.length >= RATE_LIMIT_MAX) {
    rateLimitStore.set(ip, recent);
    return true;
  }

  recent.push(now);
  rateLimitStore.set(ip, recent);

  if (rateLimitStore.size > 500) {
    for (const [key, timestamps] of rateLimitStore) {
      if (!timestamps.some((timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS)) {
        rateLimitStore.delete(key);
      }
    }
  }

  return false;
}

function normalizeMessages(raw) {
  if (!Array.isArray(raw) || raw.length === 0) return null;

  const messages = [];
  for (const message of raw.slice(-MAX_MESSAGES)) {
    if (!message || (message.role !== 'user' && message.role !== 'assistant')) continue;
    if (typeof message.content !== 'string') continue;

    const content = message.content.trim().slice(0, MAX_MESSAGE_LENGTH);
    if (!content) continue;

    messages.push({ role: message.role, content });
  }

  if (messages.length === 0 || messages[messages.length - 1].role !== 'user') {
    return null;
  }

  return messages;
}

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return null;
    }
  }

  if (req[Symbol.asyncIterator]) {
    let raw = '';
    for await (const chunk of req) raw += chunk;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }

  return null;
}

export default async function handler(req, res) {
  res.setHeader?.('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader?.('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    console.error('Chat API: GROQ_API_KEY is not configured');
    return res.status(500).json({ error: 'Chat service is not configured' });
  }

  if (isRateLimited(getClientIp(req))) {
    return res.status(429).json({ error: 'Too many requests. Please try again shortly.' });
  }

  const body = await readBody(req);
  const messages = normalizeMessages(body?.messages);
  if (!messages) {
    return res.status(400).json({ error: 'Invalid messages payload' });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
        temperature: 0.2,
        max_tokens: 512,
        reasoning_effort: 'low',
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => '');
      console.error(`Chat API: Groq returned ${response.status}`, errorText.slice(0, 500));
      return res.status(502).json({ error: 'The assistant is temporarily unavailable' });
    }

    const data = await response.json();
    const reply = data?.choices?.[0]?.message?.content?.trim();

    if (!reply) {
      console.error('Chat API: Groq returned an empty reply');
      return res.status(502).json({ error: 'The assistant is temporarily unavailable' });
    }

    return res.status(200).json({ reply });
  } catch (error) {
    if (error?.name === 'AbortError') {
      console.error('Chat API: Groq request timed out');
    } else {
      console.error('Chat API: request failed', error);
    }
    return res.status(502).json({ error: 'The assistant is temporarily unavailable' });
  } finally {
    clearTimeout(timeout);
  }
}
