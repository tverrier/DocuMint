# DocuMint

**AI-powered documentation generator for GitHub repositories.**

Paste any public GitHub repo URL and DocuMint instantly generates clean, structured documentation using Claude AI. Save, view, and export your docs in Markdown or PDF.

---

## Features

- **Instant docs** — Paste a GitHub URL and get full documentation in seconds
- **AI-powered** — Powered by Anthropic's Claude for accurate, readable output
- **Save & revisit** — All your generated docs are saved to your account
- **Export** — Download as Markdown (free) or PDF (Pro)
- **Free + Pro tiers** — Start free, upgrade for unlimited generations and PDF export

---

## Tech Stack

- [Next.js](https://nextjs.org) — React framework
- [Supabase](https://supabase.com) — Database, auth, and storage
- [Anthropic Claude API](https://anthropic.com) — AI documentation generation
- [GitHub REST API](https://docs.github.com/en/rest) — Repo code fetching
- [Stripe](https://stripe.com) — Payments and subscription management
- [Tailwind CSS](https://tailwindcss.com) — Styling
- [SupaStarter](https://supastarter.dev) — Next.js + Supabase boilerplate

---

## Getting Started

### Prerequisites
- Node.js 18+
- A [Supabase](https://supabase.com) account
- An [Anthropic](https://console.anthropic.com) API key
- A [Stripe](https://stripe.com) account

### 1. Clone the repo
```bash
git clone git@github.com:tverrier/DocuMint.git
cd DocuMint
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up environment variables
Copy the example file and fill in your keys:
```bash
cp .env.local.example .env.local
```

Required variables:
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
ANTHROPIC_API_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
```

### 4. Set up the database
Run the following SQL in your Supabase SQL editor:
```sql
create table documents (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  repo_url text not null,
  repo_name text not null,
  content text not null,
  tier text not null default 'basic',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table documents enable row level security;

create policy "Users can only access their own documents"
  on documents for all
  using (auth.uid() = user_id);
```

### 5. Run locally
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Pricing

| | Free | Pro ($9/mo) |
|---|---|---|
| Generations/month | 3 | Unlimited |
| Saved docs | 5 | Unlimited |
| Export to Markdown | ✅ | ✅ |
| Export to PDF | ❌ | ✅ |
| Doc depth | Basic | Full |

---

## Project Structure

```
DocuMint/
├── apps/
│   └── saas/
│       ├── app/              # Next.js app router pages
│       │   ├── (dashboard)/  # Protected pages
│       │   │   ├── dashboard/
│       │   │   ├── generate/
│       │   │   └── docs/[id]/
│       │   ├── (marketing)/  # Public pages
│       │   │   ├── page.tsx  # Landing page
│       │   │   └── pricing/
│       │   └── api/          # API routes
│       │       ├── generate/
│       │       └── documents/
│       └── components/       # Reusable UI components
├── packages/                 # Shared packages (SupaStarter)
└── .env.local               # Environment variables (never commit)
```

---

## Roadmap

- [ ] Private repo support (via GitHub OAuth)
- [ ] Shareable doc links
- [ ] Version history (re-generate and compare)
- [ ] Team workspaces
- [ ] VS Code extension

---

## License
MIT
