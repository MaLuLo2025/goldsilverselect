# GoldSilverSelect.com

## Shared Conventions
Authoritative shared conventions for all Select properties live at
`../CONVENTIONS.md`. This file documents only property-specific overrides
or details. Do not duplicate shared conventions here; update
`CONVENTIONS.md` instead and propagate as needed.

## Project Overview
Independent directory of precious metals dealers, Gold & Silver IRA custodians, recyclers, and jewelers. Part of the Select Sites portfolio (AestheticSelect, FirearmSelect, GoWeddingSelect, GoLawyerSelect, GoldSilverSelect).

## File Output
All generated files for this project go to `~/Claude Files/goldsilverselect/` — never `~/Downloads/`.

## ECC Workflow

Base checklist and debugging/verification discipline are in
`../CONVENTIONS.md`. Property-specific override: `/plan` especially
carefully before anything touching `/api/prices` — that route's fallback
chain (see Price Data Architecture below) is easy to regress silently.

## Working Practices

**Browser verification requires a production build.** Run `npm run build && npm run start`, never `npm run dev`. Next.js dev mode's HMR uses `eval()`, which this site's own CSP blocks — hydration fails silently, the page renders but interactive components never mount, and browser automation returns misleading results with no visible error. Cost a real debugging detour on 2026-08-17.

**deploy.sh (fixed 2026-08-24).** No longer runs `git add -A` — stage exactly what you want to ship (`git add <files>`) before running it. The script also refuses to run off a branch other than `main`, and refuses to commit if any staged file matches the `../CONVENTIONS.md` blocklist (`.env*`, `*.pem`, `*.key`, `*credentials*`, `node_modules/`, or >5MB).

## Connected Projects
- **Silvester** (`~/Projects/silvester`) — gold/silver ratio signal engine that feeds data context to this site's intelligence section

## Tech Stack
- **Framework:** Next.js 14 (App Router, TypeScript)
- **Styling:** Tailwind CSS + custom CSS in globals.css
- **Hosting:** Vercel (auto-deploy from GitHub)
- **Domain:** goldsilverselect.com (Cloudflare DNS → Vercel)
- **Canonical hostname:** `https://www.goldsilverselect.com` (apex 307s to www)
- **Analytics:** GA4 (G-LZ68P21VGD), enforced via Google Consent Mode v2 — gtag.js loads unconditionally, but `analytics_storage` defaults to denied and only flips to granted once the visitor accepts Analytics cookies (banner or Cookie Preferences panel). Denied visitors still generate Google's anonymized, cookieless modeling signal. `_ga`/`_ga_*` cookies are actively deleted if consent is withdrawn. GSS has its own GA4 property (`goldsilverselect`, 529939149) as of 2026-08-19 — previously this measurement ID (G-B6JLJE474B) was a stream inside FirearmSelect's shared property, which merged both sites' reporting.

## SEO Foundation (see global Section 20)

This project must follow **Section 20 (SEO Foundation)** of the global `~/.claude/CLAUDE.md`. Read it before any content addition or template change.

Project-specific notes:
- Canonical hostname: `https://www.goldsilverselect.com` — `metadataBase` is set in `src/app/layout.tsx`
- Sitemap base URL constant in `src/app/sitemap.ts` must match `metadataBase`
- New blog posts and intelligence entries must appear in the dynamic sitemap on the next deploy — verify before marking work done
- Title suffix: `| GoldSilverSelect`
- Every blog post must have `Article` JSON-LD; vertical hubs may have `FAQPage` JSON-LD where they include FAQs
- Dealer detail pages should have `LocalBusiness` (or relevant business type) JSON-LD

## Design System — "Mint" Theme
- **Ticker bar:** #111110 (near-black)
- **Body:** #FAFAF5 (cream)
- **Gold accent:** #C5A44E
- **Forest green secondary:** #1B3D2F
- **Charcoal:** #1E1E1E (footer, signup)
- **Border:** #e8e5dd
- **Typography:** Georgia serif + Helvetica Neue sans
- **Logo:** Triple concentric ring mark with serif G in gold

## Architecture
- `/dealers/[state]/` — state dealer hub
- `/dealers/[state]/[city]/` — city dealers
- `/dealers/[state]/[city]/[dealer]/` — dealer detail (Schema.org)
- `/online-dealers/` — web-based dealers
- `/gold-silver-iras/` — IRA custodians
- `/recycling/` — precious metals recyclers
- `/jewelry/` — local jewelers
- `/intelligence/` — curated video/research library
- `/blog/[slug]/` — blog articles

## Five Verticals
1. Local Coin & Bullion Dealers
2. Online Coin & Bullion Dealers
3. Gold & Silver IRAs
4. Precious Metals Recycling
5. Jewelry Stores & Custom Jewelers

## Key Features
- Scrolling live price ticker (Gold, Silver, Platinum, Palladium)
- Market hours display (Hong Kong, London, Chicago, Shanghai — Eastern Time)
- Au:Ag ratio display
- Market Intelligence section (curated YouTube embeds + research links)
- Unified email signup with checkboxes (price alerts, % change, ratio, intel summaries)

## Content Standards
- **NEVER** use superlative claims in dealer descriptions (no "best," "top," "leading," "#1")
- All descriptions must be factual only — certifications, services, location
- No CTA buttons unless connected to a real system — use dealer website links
- Editorial voice: summarize, synthesize, bullet point — NEVER advocate or opine
- Outbound links to authoritative .gov/.org sources on every content page

## Statutory Terminology (precious metals / IRA content)

Do NOT use "IRS-approved" or similar phrasings ("IRS-authorized," "IRS-certified," "IRS-qualified") to describe bullion products, depositories, or custodians. The IRS does not approve any of these.

The actual statutory framework:
- IRC § 408(m) lists what precious metals may be held in an IRA (fineness standards, permitted coins).
- IRC § 408(a)(2) requires a qualified trustee — a bank or a non-bank trustee formally recognized by the IRS under a separate application process.
- Custodians choose depositories that meet their qualified-trustee criteria; the IRS does not approve depositories directly.

Correct terminology by context:
- Bullion, coins, products → "IRA-eligible"
- Depositories → "qualified depository" or "custodian-approved depository"
- Custodians or trustees → "qualified custodian" or "qualified trustee"
- The process itself → "IRC § 408(m) requires..." or "the qualified-trustee requirement is..."

Exception: the IRS does approve Form 5305 model trust documents used by custodians and does formally recognize non-bank trustees under § 408(a)(2). If content genuinely references one of those specific approvals, "IRS-approved" is accurate — but flag for review before publishing, since this is rare and usually the phrase is being misused.

Applies to blog articles (`blog.ts` + `blog/[slug]/page.tsx`), FAQ (`faq.ts`), and any other content string. Sweep completed 2026-09-28 (commit e0270ff); remaining "IRS-approved non-bank trustee" hits are the flagged legitimate exception.

## Legal Standards
- Florida law, Volusia County venue, binding arbitration + class action waiver in TOS (matches the live terms page; updated 2026-12-20)
- Cookie consent banner with Accept/Reject/Manage
- Privacy policy, terms, cookie policy from day one
- Financial disclaimer on every page

## Deployment
- `./deploy.sh "commit message"` — stage the files you want to ship
  (`git add <files>`) first, then run it: branch check, blocklist guard,
  commit, fetch-and-verify, push (Vercel auto-deploys). Updated 2026-08-24
  to the `../CONVENTIONS.md` deploy-script standard — no property-specific
  override on the script itself
- Template literal handling and file-modification pattern are in
  `../CONVENTIONS.md` (Deployment Workflow) — no property-specific override
- Always verify Vercel status after push
- Run `~/scripts/check-rendered-markdown.sh goldsilverselect` after deploy to catch renderer regressions (literal `###`, `**bold**`, `1.` etc. showing up in production posts).

## Price Data Architecture (read before touching /api/prices)

### Current Architecture (as of 2026-08-27)
`/api/prices` does **not** call metals.dev, and has **no Redis/Upstash dependency**. It reads TGW's public dashboard snapshot HTTP endpoint:

1. **Primary — TGW's snapshot API** (`GET https://thegoldwindow.ai/api/dashboard/snapshot`, no auth, no env vars — a public read-only HTTP call)
   - Server-side cached by TGW itself (~30s); we additionally cache the fetch with `next: { revalidate: 60 }`
   - Response includes `pm: []` (gold/silver/platinum/palladium) and `pmStale: boolean`. `pmStale: true` means the underlying price is a closed-market last-close value, not a live quote — it does **not** mean the data is missing. We treat `pm` containing valid gold+silver as usable either way, tagging the response `marketOpen: !pmStale`.
   - Only a genuine failure (fetch error, non-OK response, malformed body, or `pm` yielding no valid gold/silver at all) is treated as "no data."
   - On success (live or closed-market): warm-written into the Vercel Runtime Cache (key `gss:metals:spot`, 20-min TTL, tag `prices`) to keep the fallback current.
   - Log: `[metals-call] key=tgw-snapshot ts=<ISO> marketOpen=<bool>`

2. **Secondary — Vercel Runtime Cache** (`gss:metals:spot`, via `src/lib/cache/runtime-cache.ts` → `getCache()` from `@vercel/functions`; no env vars)
   - Used when the TGW snapshot fetch fails or yields no usable gold/silver
   - Carries forward whatever `marketOpen` value was stored at warm-write time, if any
   - Regional and LRU-evicted: each Vercel region has its own copy, so a hit is never guaranteed. It is a backup, not the primary read path. Off-platform (`next dev`, CI) it degrades to a no-op
   - Only plain get/set — never build atomic read-modify-write (counters, rate limits) on it
   - Log: `[metals-call] key=runtime-cache-fallback ts=<ISO>` (response `_source: "runtime-cache"`)

3. **Tertiary — 503, no hardcoded fallback**
   - Used only when neither of the above yields valid gold/silver — a genuine failure, not a closed market (a closed market is a 200 from tier 1, tagged `marketOpen: false`)
   - No static/hardcoded prices are ever served — removed 2026-07-01 (see History below)
   - Log: `[metals-call] key=error ts=<ISO>`

`TickerBanner.tsx`'s three-state UI reads the `marketOpen` field from the response (when present) and prefers it over its own local-clock guess (`src/lib/marketHours.ts`, a hardcoded COMEX-hours table) — the two are independently maintained and can legitimately disagree, so the API's determination wins whenever the fetch actually resolves with one. The local clock is only a fallback for before the fetch resolves, or for a genuine error response (which carries no market-state opinion).

### metals.dev quota is managed entirely by TGW
This project makes zero metals.dev API calls, direct or indirect. TGW's `/api/dashboard/snapshot` is the only price dependency; its own metals.dev plan, TTL, and quota calculations are owned by the TGW project (`~/Projects/sgi-analytics`). Do not add metals.dev calls here without explicit owner approval.

### Env vars
None. The snapshot URL is a public constant in `src/app/api/prices/route.ts`, and the Runtime Cache needs no credentials. `@upstash/redis` was removed from dependencies.

### Daily % change requirement
**Daily % change is still a REQUIREMENT** — the ticker must always show price + daily change. Sourced from TGW's snapshot `changePercent` field, which TGW derives from metals.dev. If TGW stops populating change data, investigate TGW's `src/app/api/dashboard/snapshot/route.ts` / `src/lib/data/metals-dev.ts`, not this project.

### History: how this project's price source has changed (March 2026 – present)
- March 2026: switching to 4× `/v1/metal/spot` with 60-second client-side polling burned the entire monthly metals.dev quota in ~8 hours. Happened twice.
- June 2026: quota exhaustion recurred even after moving to 20-min server-side cache, because the in-memory cache didn't survive serverless cold starts.
- July 2026: architecture changed to read TGW's Redis directly (`sgi:metals:spot:all`, `UPSTASH_REDIS_REST_URL_TGW`). GSS no longer needed its own metals.dev subscription. Hardcoded fallback prices removed the same month.
- August 2026 (`eb41a8c`): architecture changed again, to TGW's public snapshot HTTP endpoint instead of a direct Redis connection — no TGW-specific credentials needed at all. This is the current architecture described above. The direct-Redis env vars (`UPSTASH_REDIS_REST_URL_TGW` / `UPSTASH_REDIS_REST_TOKEN_TGW`) are no longer used by this project.
- August 27, 2026 (`f7ff261`): the GSS fallback cache moved from the shared Upstash Redis instance (also used by TGW) to the Vercel Runtime Cache. `@upstash/redis` dropped; `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` are obsolete and can be removed from Vercel.
- August 2026: fixed `/api/prices` treating TGW's `pmStale: true` as "no data" and returning 503 on closed markets, discarding valid last-close prices TGW provides. Now returns 200 with a `marketOpen` flag; see current architecture above.

## Vendor Data Standards

### Required Fields (every vendor, no exceptions)
- Name
- Address (full street address with zip)
- Phone number
- Website URL (verified — must load)
- City/State
- Type: local or online
- Vertical: as defined per site taxonomy
- Description: 2-3 sentences, factual only, written by the directory. No superlatives ("best," "top-rated," "leading," "premier," "#1"). No unverifiable claims.

### Ratings (required for Featured tier)
- Google rating + review count (from Google Maps knowledge panel)
- BBB rating + accreditation status (from bbb.org)
- Featured tier requires BOTH Google rating AND BBB rating. No exceptions unless manually approved by site owner with documented reason.

### Exclusion Rules
- Any vendor with government enforcement actions (state AG, FTC, or relevant regulatory body) is excluded entirely.
- Any vendor whose primary business model conflicts with the directory's editorial standards is excluded from the relevant vertical. May appear in a different vertical with factual framing if appropriate.
- Any vendor that appears permanently closed on Google Maps is removed.

### Adding New Vendors — Standard Process
1. Research phase produces a data file with all fields populated. Fields that couldn't be confirmed are marked (verify).
2. Before submitting to Claude Code, resolve as many (verify) fields as possible via web search. Every vendor entry should have name, address, phone, website, and description confirmed. Ratings should be looked up and included wherever possible.
3. Claude Code receives the vendor data file WITH cleanup instructions in a single command:
   - Add all vendors from the file
   - Programmatically verify: website URLs load, Google Maps listings exist, BBB profiles exist
   - Look up any remaining missing ratings, phone numbers, addresses
   - Apply Featured tier rule (requires both Google and BBB ratings)
   - Remove any permanently closed businesses
   - Flag any BBB complaints or government actions for review
   - Remove existing template/sample vendors that don't match real businesses
   - Generate a summary report of all changes
   - Deploy
4. This is ONE command, not separate steps.

### Description Content Standards
- Factual only: certifications, services offered, location, year founded, verifiable third-party designations, notable operational details
- Never imply the directory endorses or recommends a specific vendor
- Never use: "number one," "best," "top-rated," "leading," "premier," "voted #1," or unverifiable rankings
- Include where available: founded year, headquarters/city, services offered, relevant professional certifications or accreditations, distinguishing factual details (e.g., "open Saturdays," "multiple locations," "offers free consultations")

### Vendor Card Display Standards
- Description truncation: 3 lines, cut at end of last complete sentence
- Show Google rating + BBB rating where available; omit cleanly if unavailable (no empty badges)
- Website as clickable link (domain only, opens in new tab)
- Phone as clickable tel: link
- Detail pages: website and phone prominently visible near top

## Search Console
- When submitting sitemaps to Google Search Console, the full URL is required (e.g., https://www.goldsilverselect.com/sitemap.xml), not just the filename.
- Every site must have a dynamic sitemap.xml generated at build time that includes all pages — homepage, dealer/vendor pages, city pages, state pages, blog articles, FAQ, and legal pages.

## Vertical Descriptions

Each vertical landing page displays a warm, informative description box above the dealer listings. These explain why the curated selection is different from a generic directory. Tone: factual, direct, reassuring — never salesy.

### Local Coin & Bullion (/dealers)
"Brick-and-mortar coin shops and bullion dealers you can walk into, inspect inventory, and transact in person. Every shop in our directory is an established, independent dealer — not a franchise, not a cash-for-gold kiosk. We verify addresses, check BBB profiles, and write every description ourselves. If you're buying your first gold coin or selling a collection, these are the local dealers in our directory."

### Online Coin & Bullion (/online-dealers)
"Reputable online dealers that post their premiums publicly, ship with insurance, and maintain buyback programs. We list only established operations with verifiable track records — no pop-up shops, no social media sellers, no dealers who hide their pricing behind a phone call. Compare premiums across multiple dealers before you buy. Every link goes directly to the dealer's own website."

### Jewelry (/jewelry)
"Independent shops in your area that buy, sell, and craft gold and silver jewelry. These are local goldsmiths, silversmiths, estate jewelers, and precious metals specialists — not chain stores or pawn shops. Whether you're looking to sell inherited jewelry, commission a custom piece, or find estate gold and silver at fair prices, these shops work directly with precious metals every day."

### Recycling (/recycling)
"Vetted recyclers, refiners, and precious metals buyers who pay based on current spot prices — not the 30 cents on the dollar you'll get at a mall kiosk. These are established operations with transparent testing, published buy rates, and a track record of fair dealing. Whether you're selling scrap gold, inherited sterling silver, dental gold, or industrial precious metals, start here."

### Gold & Silver IRAs (/gold-silver-iras)
"Self-directed precious metals IRAs are a legitimate product — but the industry that sells them is one of the most aggressively marketed corners of the financial world. We list IRA providers with factual descriptions only. We do not receive referral fees, we do not endorse any provider, and we strongly recommend reading our warnings below before contacting any company. Know the fees before you sign anything."

## Homepage Search & Browse UX Standard

### Search Flow
- User selects State → City dropdown populates dynamically from vendor data (every city with at least one vendor must appear)
- After geography is selected, vertical category boxes appear (e.g., Coin & Bullion, Jewelry, Recycling — varies per site)
- User clicks a category → taken to that vertical's listings filtered by selected city
- No generic "Browse" button — the category boxes ARE the browse mechanism
- If no geography is selected and user clicks a local vertical, prompt them to select a location first
- Online/national verticals (e.g., Online Coin & Bullion) are always clickable regardless of geography selection

### Category Filtering
- Each vertical shows ONLY its own vendors — never mixed results
- Clicking "Jewelry" shows only jewelry stores, clicking "Coin & Bullion" shows only coin dealers, etc.
- Same pattern as AestheticSelect: clicking "Injectables" shows only injectables providers, not plastic surgery

### Vertical Filtering Rule
- When a user selects a vertical category, the results page shows ONLY vendors tagged to that vertical.
- Coin & Bullion shows only coin and bullion dealers. Jewelry shows only jewelry stores. Recycling shows only recyclers. Gold IRAs shows only IRA providers.
- No cross-vertical mixing in results unless explicitly designed (e.g., online recyclers displayed under a separate Online heading within the Recycling vertical).
- This is the foundational UX principle established in AestheticSelect — selecting Injectables never shows plastic surgery providers.
- Any deviation from this rule requires explicit instruction and documented reasoning in this file.
- This applies to ALL Select directory sites.

### Navigation State Persistence
- Browser back button must preserve geography selection (state + city)
- If user is in Texas → Dallas → Coin & Bullion and hits back, they return to Texas → Dallas with category boxes visible — not a blank state
- Use URL params or session state to preserve selections

### City List
- Always generated dynamically from vendor data — never a separate static list
- If a vendor exists in a city, that city must appear in the dropdown
- This prevents city lists from falling out of sync when new vendors are added

### Online Vendors Within Verticals
- Every vertical displays local vendors first (filtered by geography) followed by an Online section showing national/online vendors in the same vertical.
- Verticals with online vendors are always accessible regardless of geography selection. This prevents any vertical from appearing empty when online options exist.
- On city and state pages, online dealer and IRA provider sections appear below local results, separated by a divider with contextual copy (e.g., "Ship to [City] and everywhere in [State] with insured delivery").

### Empty State Handling
- When a user selects a state with no vendors/cities in the database, the city dropdown shows "No cities yet" and a friendly message appears: "We're expanding our directory — if you don't see your city yet, check out our well-reviewed online dealers below."
- Online/national vertical category boxes get a subtle gold border highlight to draw attention when no local dealers exist for the selected geography
- On results pages where a city has no vendors in a specific vertical, show: "No [category] listings in [city] yet. Browse our online dealers or check nearby cities."
- Always provide an actionable next step — never a dead end. Link to online dealers, nearby cities, or the state page.
- This pattern applies to ALL Select directory sites

### Pattern Reference
- AestheticSelect.com is the reference implementation: geography first, then service category

## Search UX Standard

All search functions on Select directory sites must use inclusive word-independent matching, not exact phrase matching:
- Split queries into individual words, match ANY word independently ("gold silver ratio" matches results containing "gold" OR "silver" OR "ratio")
- Rank results by relevance — items matching more search words rank higher
- Include fuzzy matching for hyphens, plurals, and minor variations ("gold-silver" matches "gold silver," "premiums" matches "premium")
- Search should surface both FAQ answers AND related blog articles under a "Related Articles" heading
- Over-disclose rather than under-disclose — better to show 8 results with 2 less relevant than 0 results when content exists
- Search on Select directory sites surfaces all content types: FAQs, blog articles, and video summaries. Results are grouped by type with clear headings (FAQ, Related Articles, Videos & Research). As content is added to any section of the site, it must be indexed by the search function automatically. This creates a unified discovery experience across all site content.
- This applies to ALL Select directory sites

## Blog-FAQ Integration Rule

Every time a new blog article is deployed on any Select directory site, Code MUST also review the FAQ hub and:
1. Check every existing FAQ — if the new blog provides a deeper answer to an existing FAQ, add a "Learn More" link to that blog in the FAQ answer.
2. Review the blog content for topics not covered by any existing FAQ — draft new FAQ entries for uncovered topics, add them to the appropriate FAQ category, and include a link to the blog article in the answer.
3. Deploy FAQ updates at the same time as the blog article.

This is not optional — it happens every time a blog is published. This applies to ALL Select directory sites that have an FAQ hub.

## Command Shortcuts

When the site owner types **"full audit"** — run a complete vendor data standards audit across ALL verticals, then fix everything fixable:
1. Check all required fields — name, address, phone, website, city/state, type, vertical, description.
2. For every missing address, phone, or website: look up the business on Google Maps and BBB. Fill in any data that can be found. Verify website URLs load.
3. If a business cannot be found on Google Maps at all, flag for removal — it may be closed.
4. Check descriptions are 2-3 sentences, factual only, no superlatives. Fix any violations.
5. Verify Featured tier rule — every Featured dealer has BOTH Google rating AND BBB rating. Demote any that don't.
6. Check for unintentional duplicates across verticals.
7. Remove any template/sample dealers.
8. Verify correct vertical tagging.
9. Verify vertical description text displays on each category page.
10. Generate a before/after report showing what was found and what was fixed, organized by vertical and city.
11. Deploy all fixes.

This applies to ALL Select directory sites.

## Content operations (adopted 2026-10-06)
- Known errors are fixed in the next deploy: if published content is factually
  or legally wrong and we know it, fix it in the next deploy session (including
  a weekly-cycle deploy) and log it. Gaps, improvements and judgment calls go to
  docs/CONTENT-BACKLOG.md for the audit. (Revised 2026-10-17.)
- Standing authority: during any deploy session, fix mechanical issues
  without asking: broken or moved links (same-site current URL first, then
  an equivalent authoritative source), renderer conversions, banned-phrase
  rewrites, lint failures. Report judgment calls only.
- Report format: one short report per session: commit SHA, what shipped,
  mechanical fixes (one line each), judgment calls (numbered, each with a
  recommended option), and anything logged to the backlog.
- The content lint must pass. Never edit content-lint.allow.json to get a
  build through without a reason a reviewer would accept.
- Monthly audit: run the prompt in docs/CONTENT-AUDIT.md when asked.

## Security Standards (Non-Negotiable)

These apply to ALL projects. No exceptions without explicit owner approval.

### Authentication
- All internal user accounts require 2FA via authenticator app (TOTP)
  — no SMS 2FA, no email 2FA for internal users
- Use Supabase Auth as the standard auth provider across all projects
- Passwords: minimum 12 characters, bcrypt hashing (Supabase handles this)
- Session tokens: httpOnly cookies, secure flag, sameSite=strict
- Never store plaintext passwords, tokens, or secrets anywhere

### API Keys & Secrets
- All secrets in environment variables — never hardcoded, never committed
- `.env` is always in `.gitignore` — verify before every commit
- `.env.example` documents required variables without values
- Rotate any key that is accidentally exposed immediately
- Run `/security-scan` after adding any new API integration

### Database (Supabase)
- Row Level Security (RLS) enabled on every table — no exceptions
- Never expose the Supabase service role key to the client
- Use the anon key on the frontend, service role only in server-side code
- All PII columns encrypted at rest
- Database backups enabled and tested

### Data Handling
- Collect only what you need — no speculative data collection
- PII (names, emails, addresses) stored in Supabase only — never in
  logs, never in third-party analytics
- Health/medical data: treated as PHI regardless of HIPAA status —
  same protection level, no exceptions
- Financial data: use Stripe for all payment processing — never store
  card numbers or CVVs anywhere
- User data deletion must be complete — all tables, all backups

### Frontend Security
- Content Security Policy (CSP) headers on all projects
- HTTPS enforced — no mixed content
- All user inputs sanitized and validated server-side (never trust
  the client)
- Run `/security-scan` before every production deploy

### Incident Protocol
- If a breach is suspected: take affected system offline first,
  investigate second
- Notify affected users within 72 hours of confirmed breach
- Document everything — what happened, when, what data was affected,
  what was done

## Git Permissions
- Allowed: git add/commit without asking in this project
