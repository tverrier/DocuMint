# DocuMint — Step-by-Step Build Prompts

Use these prompts in order. Complete each step fully before moving to the next.
Each prompt is labeled by where to run it: **Claude Code** (in VS Code terminal) or **Cowork** (Claude desktop).

---

## Step 1 — Environment Setup
**Run in: Cowork**

```
I have a SupaStarter Next.js project called DocuMint open in VS Code at ~/DocuMint.

Please help me set up my .env.local file. The project already has a .env.local.example file.
I need to add the following environment variables to .env.local:

- ANTHROPIC_API_KEY (I will provide the value)
- Keep all existing Supabase and Stripe variables as placeholders for now

Show me exactly what the .env.local file should look like, with clear labels for which values I need to fill in.
Do not change any other files.
```

---

## Step 2 — Supabase Project Setup
**Run in: Cowork**

```
Walk me through creating a new Supabase project for DocuMint step by step.
I need to:
1. Create a new project at supabase.com
2. Get my NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY
3. Run this SQL to create the documents table:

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

Tell me exactly where to click and what to do at each step.
```

---

## Step 3 — Branding
**Run in: Claude Code (VS Code terminal)**

```
Update the branding of this SupaStarter project to match DocuMint.

Make the following changes only:
1. Replace all instances of the app name with "DocuMint" in config files and metadata
2. Update the app description to "AI-powered documentation generator for GitHub repositories"
3. Update the page title tag to "DocuMint"

Only change name/description/title fields in config files. Do not redesign any pages yet.
Show me every file you change before making the change.
```

---

## Step 4 — Run the App Locally
**Run in: Cowork**

```
I have a SupaStarter Next.js project at ~/DocuMint with my .env.local configured.
Help me run the app locally for the first time.

1. Tell me what command to run in Terminal
2. Tell me what URL to open in my browser
3. Tell me what I should see when it's working correctly
4. If there are any errors, help me fix them one at a time
```

---

## Step 5 — GitHub API Utility
**Run in: Claude Code (VS Code terminal)**

```
Create a server-side utility function for DocuMint that fetches code from a public GitHub repository.

Create the file at: apps/saas/lib/github.ts

The function should:
1. Accept a full GitHub URL (e.g. "https://github.com/facebook/react")
2. Parse the owner and repo name from the URL
3. Use the GitHub REST API to fetch the repository file tree (recursive)
4. Filter to only include relevant code files (.ts, .tsx, .js, .jsx, .py, .md, .json config files)
5. Fetch the content of up to 20 of the most important files (prioritise README, index, config, main entry files)
6. Return an object with: repoName, fileTree (list of paths), and fileContents (array of {path, content})
7. Handle errors gracefully (repo not found, rate limit, invalid URL)

Use only the native fetch API. Do not install any new packages.
Add TypeScript types for all inputs and outputs.
```

---

## Step 6 — Anthropic API Utility
**Run in: Claude Code (VS Code terminal)**

```
Create a server-side utility function for DocuMint that generates documentation using the Anthropic Claude API.

Create the file at: apps/saas/lib/anthropic.ts

The function should:
1. Accept: repoName (string), fileContents (array of {path, content}), and tier ("basic" | "full")
2. For "basic" tier, prompt Claude to generate:
   - Project overview (what it does, who it's for)
   - Tech stack and dependencies
   - Project structure overview
   - Getting started / installation steps
   - Key features summary
3. For "full" tier, include everything in basic plus:
   - Detailed function/module documentation
   - API endpoints (if applicable)
   - Architecture overview
   - Contributing guidelines
4. Return the generated documentation as a markdown string
5. Handle API errors gracefully

Use the Anthropic SDK. Install it with: npm install @anthropic-ai/sdk
Use the model: claude-sonnet-4-6
Read the API key from: process.env.ANTHROPIC_API_KEY
Do not expose the API key to the client.
```

---

## Step 7 — Generate API Route
**Run in: Claude Code (VS Code terminal)**

```
Create a Next.js API route for DocuMint that handles documentation generation.

Create the file at: apps/saas/app/api/generate/route.ts

The route should:
1. Accept a POST request with body: { repoUrl: string }
2. Verify the user is authenticated via Supabase (reject if not logged in)
3. Check how many documents the user has generated this month
   - If free tier: reject if they have 3 or more docs this month
   - If pro tier: allow unlimited
4. Call the GitHub utility to fetch the repo code
5. Determine tier based on user's subscription status
6. Call the Anthropic utility to generate documentation
7. Save the result to the Supabase "documents" table
8. Return the new document id and content

Handle all errors with clear error messages and correct HTTP status codes.
Do not expose any API keys in the response.
```

---

## Step 8 — Generate Page
**Run in: Claude Code (VS Code terminal)**

```
Create the documentation generation page for DocuMint.

Create the file at: apps/saas/app/(dashboard)/generate/page.tsx

The page should:
1. Show a heading "Generate Documentation"
2. Show a text input for pasting a GitHub repo URL with placeholder "https://github.com/username/repo"
3. Show a "Generate Docs" button
4. On submit, call POST /api/generate with the URL
5. Show a loading state while generating (spinner + message "Analysing repository...")
6. On success, redirect to /docs/[id] using the returned document id
7. On error, show a clear error message below the input
8. Show the user's remaining free generations if they are on the free tier (e.g. "2 of 3 free generations remaining")

Use only existing SupaStarter UI components and Tailwind classes. Do not install any new UI libraries.
Make sure the page is only accessible to logged-in users.
```

---

## Step 9 — Doc Viewer Page
**Run in: Claude Code (VS Code terminal)**

```
Create the documentation viewer page for DocuMint.

Create the file at: apps/saas/app/(dashboard)/docs/[id]/page.tsx

The page should:
1. Fetch the document from Supabase by id (only if it belongs to the logged-in user)
2. Display the repo name as the page heading
3. Render the markdown content with proper formatting (use the "react-markdown" package — install it)
4. Show the date it was generated
5. Show an "Export as Markdown" button that downloads the content as a .md file
6. Show an "Export as PDF" button — if the user is on the free tier, show it as disabled with a tooltip "Upgrade to Pro to export PDF"
7. Show a "Delete" button that deletes the doc and redirects to /dashboard
8. Show a "Generate New Doc" link back to /generate

Make sure only the owner of the document can view it.
```

---

## Step 10 — Dashboard Page
**Run in: Claude Code (VS Code terminal)**

```
Create the dashboard page for DocuMint.

Create the file at: apps/saas/app/(dashboard)/dashboard/page.tsx

The page should:
1. Show a heading "My Documentation"
2. Fetch all documents belonging to the logged-in user from Supabase, ordered by most recent
3. Display each document as a card showing:
   - Repo name
   - Date generated
   - A "View" button linking to /docs/[id]
4. If the user has no documents, show an empty state with a message and a link to /generate
5. Show a prominent "Generate New Docs" button at the top
6. For free tier users, show their usage (e.g. "2/3 generations used this month")

Use only existing SupaStarter UI components and Tailwind. Keep the design clean and simple.
```

---

## Step 11 — Landing Page
**Run in: Claude Code (VS Code terminal)**

```
Redesign the landing page for DocuMint.

Update the file at: apps/saas/app/(marketing)/page.tsx

The landing page should have these sections in order:
1. Hero: Big headline "Turn any GitHub repo into clean documentation", subheadline "Paste a URL. Get instant AI-generated docs. Save, export, and share.", and two CTA buttons: "Get Started Free" (→ /signup) and "See an Example" (→ /generate)
2. How it works: 3 steps with icons — "Paste a GitHub URL", "AI analyses the code", "Get instant docs"
3. Features: 4 feature cards — "Instant Generation", "Save & Organise", "Export to Markdown & PDF", "Free to Start"
4. Pricing: Two pricing cards — Free ($0) and Pro ($9/mo) with the feature comparison from the plan
5. Footer: Simple footer with links

Use only existing SupaStarter components and Tailwind. Do not install any new packages.
Keep it clean, minimal, and developer-focused.
```

---

## Step 12 — Stripe / Pricing Setup
**Run in: Cowork**

```
Walk me step by step through setting up Stripe for DocuMint with two pricing tiers:
- Free tier: $0/month
- Pro tier: $9/month

I'm using SupaStarter which already has Stripe integration built in.

Tell me:
1. How to create the products and prices in the Stripe dashboard
2. Which environment variables I need to add to .env.local
3. How to configure the pricing in SupaStarter's config files
4. How to test a payment locally using Stripe's test mode

Do one step at a time and wait for me to confirm each step before continuing.
```

---

## Step 13 — PDF Export
**Run in: Claude Code (VS Code terminal)**

```
Add PDF export functionality to DocuMint's doc viewer page.

In the file: apps/saas/app/(dashboard)/docs/[id]/page.tsx

Add a working "Export as PDF" button that:
1. Is only enabled for Pro tier users
2. When clicked, converts the markdown documentation to a well-formatted PDF
3. Automatically downloads the PDF with the filename "{repo-name}-docs.pdf"

Install jsPDF: npm install jspdf
Use jsPDF to generate the PDF client-side (no server needed).
Format the PDF with: title at top, repo name, date generated, then the documentation content.

Only modify the doc viewer page. Do not change any other files.
```

---

## Step 14 — Final Polish
**Run in: Claude Code (VS Code terminal)**

```
Review the DocuMint app and fix any remaining issues before deployment.

Go through each page and check for:
1. Loading states — every button that triggers an async action should show a spinner
2. Error handling — every API call should show a user-friendly error message if it fails
3. Empty states — every list page should handle the case where there is no data
4. Mobile responsiveness — check that all pages look good on small screens
5. Console errors — fix any TypeScript or React errors in the console

Fix issues one file at a time. Show me what you're changing before you change it.
Do not add new features — only fix existing issues.
```

---

## Step 15 — Deploy to Vercel
**Run in: Cowork**

```
Walk me step by step through deploying DocuMint to Vercel.

The project is a Next.js monorepo using SupaStarter at ~/DocuMint.
My GitHub repo is at github.com/tverrier/DocuMint.

Tell me:
1. How to create a Vercel account and connect it to my GitHub
2. How to import the DocuMint repo
3. Which environment variables to add in Vercel's dashboard
4. How to trigger the first deployment
5. How to verify it's working once deployed

Do one step at a time.
```

---

## Tips for Using These Prompts

- **Always do one step at a time.** Don't skip ahead.
- **After each Claude Code change**, run `git add . && git commit -m "step X: description"` to save your progress.
- **If something breaks**, tell Claude Code exactly what error you see and ask it to fix only that error.
- **Test each feature** before moving to the next step.
- **Never commit your `.env.local` file** — it contains your secret API keys.
