# Fortune Guide — Join39 App Backend

Minimal production-ready Node.js + Express backend for the **Fortune Guide** Join39 app. Provides a light, entertainment-only fortune reading API.

## Quick start

```bash
npm install
npm start
```

Server runs at `http://localhost:3000`. Set `PORT` to override.

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST   | `/api/fortune-guide` | Get a fortune (JSON body, JSON response) |
| GET    | `/health`            | Health check |

## Request (POST /api/fortune-guide)

- **Required:** `question` (string), `divination_method` (one of `tarot`, `zodiac`, `numerology`, `general`)
- **Optional:** `zodiac_sign`, `birth_date` (YYYY-MM-DD), `topic` (love, career, money, health, general), `language` (default `zh-CN`)

## Response

- `reading` (string), `summary` (string), `luck_score` (number), `recommended_action` (string), `caution` (string), `entertainment_only` (boolean)
- Responses are kept under 2000 characters. Same inputs produce the same reading (deterministic for testing).

## Join39 manifest

Use `manifest.json` when registering the app with Join39.

**Before submitting:** Replace `https://your-domain.com` in `manifest.json` (and in `examples/README.md` cURL) with your deployed HTTPS base URL. See `SUBMISSION_CHECKLIST.md` for a full pre-submit checklist.

## Examples

See `examples/` for sample request/response and cURL.
