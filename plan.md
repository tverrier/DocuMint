# DocuMint — Project Plan

## What We're Building
DocuMint is an AI-powered documentation generator. Users paste a public GitHub repo URL, and DocuMint uses the GitHub API to fetch the codebase, sends it to Claude (Anthropic API), and returns clean, structured documentation. Users can save, view, and export their docs.

---

## Tech Stack
- **Framework:** Next.js (via SupaStarter)
- **Database + Auth:** Supabase
- **Payments:** Stripe (via SupaStarter)
- **AI:** Anthropic Claude API (claude-sonnet-4-6)
- **GitHub Data:** GitHub REST API (public repos, no auth required)
- **Styling:** Tailwind CSS (via SupaStarter)
- **Export:** Markdown download + PDF generation (jsPDF)

---

## Pricing Tiers

| Feature | Free | Pro ($9/mo) |
|---|---|---|
| Generations per month | 3 | Unlimited |
| Doc depth | Basic (README + overview) | Full (README, architecture, functions, API docs) |
| Export formats | Markdown only | Markdown + PDF |
| Saved docs | 5 max | Unlimited |

---

## Pages
1. `/` — Landing page (hero, features, pricing, CTA)
2. `/login` + `/signup` — Auth pages (handled by SupaStarter)
3. `/dashboard` — List of all saved docs
4. `/generate` — Paste GitHub URL and generate docs
5. `/docs/[id]` — View, export, and delete a saved doc
6. `/pricing` — Pricing page with Stripe checkout
7. `/account` — Account settings

---

## Database Schema

### `documents` table
| Column | Type | Description |
|---|---|---|
| id | uuid | Primary key |
| user_id | uuid | Foreign key → auth.users |
| repo_url | text | The GitHub URL submitted |
| repo_name | text | e.g. "facebook/react" |
| content | text | Generated documentation (markdown) |
| tier | text | "basic" or "full" |
| created_at | timestamp | Auto-generated |

---

## Core User Flow
1. User signs up / logs in
2. Goes to `/generate`
3. Pastes a public GitHub repo URL (e.g. `https://github.com/facebook/react`)
4. Clicks "Generate Docs"
5. App fetches repo file tree + key files via GitHub REST API
6. App sends code to Claude with a structured prompt
7. Claude returns formatted markdown documentation
8. Doc is saved to Supabase `documents` table
9. User is redirected to `/docs/[id]` to view their doc
10. User can export as Markdown (free + pro) or PDF (pro only)

---

## Build Steps (in order)

### Step 1 — Environment Setup
Configure all API keys and environment variables in `.env.local`

### Step 2 — Branding
Update SupaStarter's name, logo, colors, and metadata to DocuMint

### Step 3 — Database
Create the `documents` table in Supabase with Row Level Security

### Step 4 — GitHub API Integration
Build a server-side utility that takes a repo URL and returns the file tree and file contents

### Step 5 — Anthropic API Integration
Build a server-side utility that takes repo code and returns structured markdown documentation

### Step 6 — Generate Page
Build the `/generate` page with a URL input form and loading state

### Step 7 — Doc Viewer Page
Build the `/docs/[id]` page with markdown rendering, export buttons, and delete

### Step 8 — Dashboard
Build the `/dashboard` page showing all saved docs with metadata

### Step 9 — Landing Page
Build a polished `/` landing page with hero, features, and pricing sections

### Step 10 — Stripe / Pricing
Configure Stripe products (Free + Pro), build `/pricing` page, enforce tier limits

### Step 11 — Export
Add Markdown download and PDF export (Pro only) to the doc viewer

### Step 12 — Polish + Deploy
Final UI polish, error handling, loading states, then deploy to Vercel

---

## Key API Prompts

### GitHub API (fetch repo contents)
```
GET https://api.github.com/repos/{owner}/{repo}/git/trees/HEAD?recursive=1
GET https://api.github.com/repos/{owner}/{repo}/contents/{path}
```

### Claude Prompt Structure (Basic tier)
```
Analyze the following code from the GitHub repository "{repo_name}" and generate
clean, structured documentation in Markdown format including:
1. Project overview (what it does, who it's for)
2. Tech stack and dependencies
3. Project structure overview
4. Getting started / installation guide
5. Key features summary

Code: {repo_code}
```

### Claude Prompt Structure (Pro tier — adds)
```
Also include:
6. Detailed function/module documentation
7. API endpoints (if applicable)
8. Architecture diagram (text-based)
9. Contributing guidelines
```

---

## Constraints & Rules
- Only public GitHub repos are supported (no auth required)
- Free tier users are limited to 3 generations and 5 saved docs per month
- Pro tier users get unlimited generations and saved docs
- PDF export is Pro only
- All database reads/writes are protected by Supabase Row Level Security (RLS)
- Never expose API keys on the client side — all AI and GitHub calls go through Next.js API routes
