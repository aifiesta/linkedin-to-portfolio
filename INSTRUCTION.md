# Deploy your portfolio in ~5 minutes

This is a single-page portfolio template. No build step, no framework, no
dependencies — just `index.html` and an `images/` folder. You edit the text,
swap a few photos, and put it online.

This guide takes you from zero to a live URL.

---

## Step 0 — Preview it locally (optional)

You don't need anything installed to look at the site — just **double-click
`index.html`** and it opens in your browser.

If you want auto-refresh while editing, run any static server from this folder:

```bash
# Python (already on most Macs/Linux)
python3 -m http.server 8000

# or Node
npx serve
```

Then open <http://localhost:8000>.

---

## Step 1 — Make it yours

Open `index.html` in any text editor and **search-and-replace** these. That's
the whole personalization — see `README.md` for the full reference table.

| Search for | Replace with | Appears in |
|---|---|---|
| `Vaibhav Vardhan` | Your name | Nav brand, headline, footer |
| `Co-Founder & CEO · Inc42 Media · Delhi, India` | Your role · company · city | Hero eyebrow |
| `vaibhav@inc42.com` | Your email | Footer + "Let's build" CTA |
| `linkedin.com/in/vaibhav-vardhan-inc42` | Your LinkedIn URL | All LinkedIn links |
| `<title>…</title>` (line 6) | Your name + role | Browser tab / SEO |

**Swap the photos:** drop your own images into `images/`, keeping the same
filenames. The hero portrait (`portrait-vaibhav.jpg`) looks best as a
~900×1200 (4:5) JPG.

> Tip: the colours and fonts live in the `:root{ … }` block near the top of
> `index.html`. `README.md` explains how to recolour and re-type.

Save the file. Refresh your browser to check it looks right before deploying.

---

## Step 2 — Deploy to Vercel

Vercel hosts static sites for free and gives you an HTTPS URL instantly. Pick
**one** of the three paths below.

### Option A — Vercel CLI (fastest, no GitHub needed)

```bash
npm i -g vercel     # install once
vercel              # run from this folder, follow the prompts
vercel --prod       # publish to your production URL
```

The first `vercel` run asks you to log in and a couple of setup questions —
**accept the defaults** (it auto-detects a static site, no build command). You
get a preview URL immediately; `vercel --prod` gives you the final one.

### Option B — Import from GitHub (best for ongoing edits)

1. Push this folder to a new GitHub repository.
2. Go to **<https://vercel.com/new>** and sign in with GitHub.
3. Click **Import** next to your repo.
4. Leave every setting at its default — Framework Preset: **Other**, no build
   command, output directory: the repo root — and click **Deploy**.

Every future `git push` now redeploys automatically.

### Option C — One-click Deploy button

This repo's README already has a one-click deploy button. The clone URL is:

```markdown
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/aifiesta/linkedin-to-portfolio)
```

---

## Step 3 — Use your own domain (optional)

In the Vercel dashboard: open your project → **Settings → Domains → Add**, type
your domain, and follow the DNS instructions Vercel shows you. SSL is automatic.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| Images don't show after deploy | Filenames are case-sensitive on Vercel. Keep them exactly as in `images/` (all lowercase here). |
| Vercel asks for a build command | It shouldn't — choose Framework Preset **Other** and leave build/output empty. This is plain static HTML. |
| Page looks unstyled | All CSS is inlined in `index.html`; make sure you deployed that file and didn't delete the `<style>` block. |
| Fonts look wrong | The page loads Google Fonts over the network. Check you're online and the `<link>` on line 9 is intact. |

That's it — share your URL. 🎉
