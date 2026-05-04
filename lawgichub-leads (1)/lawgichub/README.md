# LawgicHub Lead Engine

Automated lead generation system for the Indian legal market — small law firms, individual lawyers, and law students.

## Features

- **Dashboard** — Live metrics, pipeline funnel, channel performance, activity feed
- **All Leads** — Full lead table with search, multi-filter, scoring, bulk actions
- **Pipeline** — Kanban board across 5 stages (New → Converted)
- **Sequences** — Email / LinkedIn DM / WhatsApp sequence builder with personalization tokens
- **Sources** — Toggle and monitor all 11 scraping sources with enrichment pipeline

## Deploy to Vercel (3 steps)

### Option A: Vercel CLI (fastest)
```bash
npm install -g vercel
cd lawgichub-leads
npm install
vercel
```
That's it. Vercel auto-detects Next.js and deploys.

### Option B: GitHub → Vercel (recommended for teams)
1. Push this folder to a GitHub repo
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import the repo → click **Deploy**

No environment variables needed — this is a frontend-only demo with mock data.

## Local development
```bash
npm install
npm run dev
# Open http://localhost:3000
```

## Tech stack
- **Next.js 14** (App Router)
- **Tailwind CSS** — utility-first styling
- **Lucide React** — icons
- **Google Fonts** — Playfair Display + DM Sans

## Project structure
```
app/
  page.jsx          → Dashboard
  leads/page.jsx    → Lead table with filters
  pipeline/page.jsx → Kanban pipeline
  sequences/page.jsx→ Outbound sequence builder
  sources/page.jsx  → Source configuration
  globals.css       → Global styles + CSS variables
  layout.jsx        → Root layout with sidebar
components/
  Sidebar.jsx       → Navigation sidebar
lib/
  data.js           → Mock data (replace with real API calls)
```

## Connecting real data
Replace `lib/data.js` exports with API calls:
- Bar Council scraper → store results in Supabase or PlanetScale
- Enrichment results → update CRM via Freshsales API
- Sequence triggers → connect to Instantly.ai / Wati.io webhooks

## Compliance notes
- All email outreach must include unsubscribe links
- WhatsApp messages require Meta BSP (use Wati.io / AiSensy)
- Only scrape publicly accessible data (Bar Council, court records, LinkedIn public)
- Data stored on Indian servers (AWS Mumbai recommended)
