# Fortune Guide — Join39 submission checklist

Use this before submitting the app to Join39.

## 1. API is live and working

- [ ] Backend is deployed and reachable over **HTTPS** (Join39 requires HTTPS).
- [ ] `GET https://YOUR_BASE_URL/health` returns `{"status":"ok","service":"fortune-guide"}`.
- [ ] `POST https://YOUR_BASE_URL/api/fortune-guide` with body `{"question":"Test?","divination_method":"general"}` returns JSON with `reading`, `summary`, `luck_score`, `recommended_action`, `caution`, `entertainment_only`.

## 2. Replace placeholder URL everywhere

Replace `https://your-domain.com` with your real deployed base URL (no trailing slash) in:

| File | What to replace |
|------|------------------|
| `manifest.json` | `apiEndpoint`: `"https://your-domain.com/api/fortune-guide"` → `"https://YOUR_REAL_DOMAIN/api/fortune-guide"` |
| `examples/README.md` | cURL example: `https://your-domain.com` → your base URL |

## 3. Manifest fields (for Join39)

- **name:** `fortune-guide` (must match app slug; used in `functionDefinition.name`).
- **displayName:** `Fortune Guide`.
- **apiEndpoint:** Full URL to the POST endpoint (HTTPS).
- **httpMethod:** `POST`.
- **auth:** `{ "type": "none" }`.
- **functionDefinition.name:** Exactly `fortune-guide`.
- **functionDefinition.required:** `["question", "divination_method"]`.

## 4. Quick local test (optional)

```bash
npm install && npm start
# In another terminal:
curl -X POST http://localhost:3000/api/fortune-guide -H "Content-Type: application/json" -d '{"question":"Will I have luck?","divination_method":"tarot"}'
```

You should get a JSON object with `reading`, `summary`, `luck_score`, `recommended_action`, `caution`, `entertainment_only: true`.
