/**
 * Fortune Guide — Join39 app backend
 * Light, entertainment-only fortune readings. No authentication.
 */

const express = require('express');
const app = express();

app.use(express.json({ limit: '10kb' }));

const DIVINATION_METHODS = ['tarot', 'zodiac', 'numerology', 'general'];
const TOPICS = ['love', 'career', 'money', 'health', 'general'];

/** Simple deterministic hash from string (for reproducible readings). */
function hash(s) {
  let h = 5381;
  const str = String(s);
  for (let i = 0; i < str.length; i++) h = ((h << 5) + h) ^ str.charCodeAt(i);
  return Math.abs(h >>> 0);
}

/** Pick one of n options deterministically from seed. */
function pick(seed, n) {
  return Math.abs(seed) % Math.max(1, n);
}

/** Validate and normalize request body. Returns { ok, data, error }. */
function validate(body) {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Request body must be a JSON object.' };
  }
  const { question, divination_method, zodiac_sign, birth_date, topic, language } = body;

  if (question == null || typeof question !== 'string') {
    return { ok: false, error: 'Missing or invalid required field: question (string).' };
  }
  const q = question.trim();
  if (q.length === 0) {
    return { ok: false, error: 'question cannot be empty.' };
  }
  if (q.length > 500) {
    return { ok: false, error: 'question must be at most 500 characters.' };
  }

  if (divination_method == null || typeof divination_method !== 'string') {
    return { ok: false, error: 'Missing or invalid required field: divination_method (string).' };
  }
  const method = divination_method.trim().toLowerCase();
  if (!DIVINATION_METHODS.includes(method)) {
    return { ok: false, error: `divination_method must be one of: ${DIVINATION_METHODS.join(', ')}.` };
  }

  if (topic != null && topic !== '') {
    const t = String(topic).trim().toLowerCase();
    if (t && !TOPICS.includes(t)) {
      return { ok: false, error: `topic must be one of: ${TOPICS.join(', ')}.` };
    }
  }

  if (birth_date != null && birth_date !== '') {
    const d = String(birth_date).trim();
    const iso = /^\d{4}-\d{2}-\d{2}$/;
    if (d && !iso.test(d)) {
      return { ok: false, error: 'birth_date must be in YYYY-MM-DD format.' };
    }
  }

  const lang = language != null && String(language).trim() !== ''
    ? String(language).trim()
    : 'zh-CN';

  return {
    ok: true,
    data: {
      question: q,
      divination_method: method,
      zodiac_sign: zodiac_sign != null ? String(zodiac_sign).trim() : undefined,
      birth_date: birth_date != null ? String(birth_date).trim() : undefined,
      topic: topic != null ? String(topic).trim().toLowerCase() : undefined,
      language: lang,
    },
  };
}

/** Generate a deterministic, entertainment-only fortune. */
function generateFortune(data) {
  const seedStr = [
    data.question,
    data.divination_method,
    data.topic || 'general',
    data.zodiac_sign || '',
    data.birth_date || '',
  ].join('|');
  const h = hash(seedStr);

  const summaries = [
    'The stars suggest a time of gentle shifts and new clarity.',
    'Your path holds a pleasant surprise in the coming phase.',
    'Energy aligns in your favor when you stay open and curious.',
    'A small step in the right direction will bring light.',
  ];
  const readings = [
    `With ${data.divination_method} in mind: your question carries the energy of possibility. Trust your intuition and take one clear action that feels right—the universe often rewards courage over certainty.`,
    `The cards and signs point to a period of reflection. Your answer lies less in outside prediction and more in what you already sense. Give yourself permission to hope and to act with kindness.`,
    `Your question resonates with a theme of growth. Whether love, work, or wellness—focus on one small, concrete step. The best fortunes are the ones we create by moving forward with heart.`,
    `The veil between question and answer is thin. Stay playful and open; sometimes the best guidance is to laugh, breathe, and choose the option that makes you feel more alive.`,
  ];
  const actions = [
    'Take one small action this week that aligns with your hope.',
    'Share your intention with someone you trust.',
    'Spend 10 minutes in quiet reflection or a short walk.',
    'Write down one thing you can control and do it.',
  ];
  const cautions = [
    'For entertainment only. Not a substitute for professional advice.',
    'This reading is for fun. Important decisions need real-world guidance.',
    'Enjoy the moment. For health, legal, or financial matters, consult experts.',
  ];

  const n = 4;
  const i = pick(h, n);
  const j = pick(h + 1, n);
  const k = pick(h + 2, n);
  const luckScore = 55 + pick(h + 3, 41);

  let reading = readings[i];
  let summary = summaries[j];
  let recommended_action = actions[k];
  let caution = cautions[pick(h + 4, 3)];

  if (data.divination_method === 'tarot') {
    summary = `Tarot energy: ${summary}`;
  } else if (data.divination_method === 'zodiac' && data.zodiac_sign) {
    summary = `${data.zodiac_sign} energy: ${summary}`;
  } else if (data.divination_method === 'numerology') {
    summary = `Numerology suggests: ${summary}`;
  }

  const payload = {
    reading,
    summary,
    luck_score: luckScore,
    recommended_action: recommended_action,
    caution,
    entertainment_only: true,
  };

  const totalLen = JSON.stringify(payload).length;
  if (totalLen > 1900) {
    payload.reading = readings[0];
    payload.summary = summaries[0];
  }

  return payload;
}

app.post('/api/fortune-guide', (req, res) => {
  try {
    const result = validate(req.body);
    if (!result.ok) {
      return res.status(400).json({ error: result.error });
    }
    const fortune = generateFortune(result.data);
    return res.status(200).json(fortune);
  } catch (err) {
    console.error('Fortune Guide error:', err);
    return res.status(500).json({
      error: 'An unexpected error occurred. Please try again.',
    });
  }
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', service: 'fortune-guide' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Fortune Guide backend listening on port ${PORT}`);
});
