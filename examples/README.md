# Fortune Guide API — Examples

## Example request (POST /api/fortune-guide)

```json
{
  "question": "Will I find new opportunities in the next month?",
  "divination_method": "tarot",
  "zodiac_sign": "Leo",
  "birth_date": "1990-08-15",
  "topic": "career",
  "language": "zh-CN"
}
```

## Example response (200 OK)

```json
{
  "reading": "With tarot in mind: your question carries the energy of possibility. Trust your intuition and take one clear action that feels right—the universe often rewards courage over certainty.",
  "summary": "Tarot energy: The stars suggest a time of gentle shifts and new clarity.",
  "luck_score": 72,
  "recommended_action": "Take one small action this week that aligns with your hope.",
  "caution": "For entertainment only. Not a substitute for professional advice.",
  "entertainment_only": true
}
```

## Minimal request (required fields only)

```json
{
  "question": "What does the week hold for me?",
  "divination_method": "general"
}
```

## Error response (400 — validation)

```json
{
  "error": "Missing or invalid required field: divination_method (string)."
}
```

## cURL

Replace `your-domain.com` with your deployed base URL (HTTPS).

```bash
curl -X POST https://your-domain.com/api/fortune-guide \
  -H "Content-Type: application/json" \
  -d '{"question":"What does the week hold?","divination_method":"zodiac","zodiac_sign":"Scorpio","topic":"love"}'
```
