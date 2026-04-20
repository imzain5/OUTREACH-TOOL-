# Twitter Outreach Engine

AI-powered lead generation → Notion CRM pipeline.

## Deploy to Vercel (5 mins)

### Option A — Vercel CLI (recommended)
```bash
npm i -g vercel
cd twitter-outreach
vercel
# Follow prompts → deployed instantly
```

### Option B — GitHub + Vercel Dashboard
1. Push this folder to a GitHub repo
2. Go to vercel.com → New Project → Import your repo
3. No build settings needed — Vercel auto-detects
4. Click Deploy

---

## What you need

| Thing | Where to get | Cost |
|---|---|---|
| Twitter Bearer Token | developer.twitter.com | Free (limited) or $100/mo Basic |
| Notion Integration Token | notion.so/my-integrations | Free |
| Notion Database ID | From your DB page URL | Free |

---

## Project structure

```
twitter-outreach/
├── public/
│   └── index.html        ← Full frontend app
├── api/
│   ├── twitter-search.js ← Twitter API proxy (avoids CORS)
│   ├── notion-push.js    ← Push lead to Notion DB
│   └── notion-update.js  ← Update lead status in Notion
├── vercel.json           ← Routing config
└── NOTION_SETUP.md       ← Notion DB setup guide
```

---

## Notion database setup

See `NOTION_SETUP.md` for the full property list to create in your database.

---

## Flow

1. Add keywords → click "Find leads on Twitter"
2. AI qualifies each lead (score 0–100) and writes a personalized DM
3. Review leads, edit DMs
4. Click "Push to Notion" → appears in your CRM
5. Track status (New → DM Sent → Replied → Closed) from the CRM tab
6. Status updates sync back to Notion automatically
