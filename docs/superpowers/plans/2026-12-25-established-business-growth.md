# Established-Business Growth Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add established-business positioning, an after-commission savings calculator, practical buyer resources, and deployment documentation without unsupported marketing claims.

**Architecture:** Extend the existing static-generated React site with focused page components and data-driven content. Isolate the calculator and its pure TypeScript calculation function so the formula is independently testable before browser verification.

**Tech Stack:** React 19, TypeScript, Vite, vite-react-ssg, Playwright, Node.js test runner, Vercel, GitHub Actions.

## Global Constraints

- Preserve original Lumenix colours `#e10600`, `#e8332a`, `#0a0a0a`, `#f4f3ee`, `#fafafa`, and `#e5e7eb`.
- No watch-related content, fake savings figures, fake testimonials, or confidential client/supplier data.
- Label the calculator scenario as illustrative and show formula and assumptions.
- Keep all links fixed and internal except approved contact and reference links.
- Validate desktop/mobile, all public routes, downloads, and excluded terms before deployment.

---

### Task 1: Calculator logic and tests

**Files:**
- Create: `src/lib/savings-calculator.ts`
- Create: `scripts/test-savings-calculator.mjs`

**Interfaces:**
- Produces: `calculateSavings(input: SavingsInput): SavingsResult` with `commission`, `assistedTotal`, `netDifference`, and `percentage`.

- [ ] **Step 1: Write failing tests**

Test the illustrative values `currentTotal=20000`, `alternativeExFactory=15000`, `domestic=500`, `international=2500`, `other=400`, `rate=6`: commission `930`, assisted total `19330`, net difference `670`, and percentage `3.35`. Also test zero inputs, negative commission clamping, and negative net difference.

- [ ] **Step 2: Run tests and confirm failure**

Run: `node scripts/test-savings-calculator.mjs`
Expected: failure because `src/lib/savings-calculator.ts` does not exist.

- [ ] **Step 3: Implement the pure calculation**

Validate and clamp each input to a finite non-negative number. Compute `commission=(alternativeExFactory+domestic)*rate/100`, `assistedTotal=alternativeExFactory+domestic+international+other+commission`, `netDifference=currentTotal-assistedTotal`, and `percentage=currentTotal>0 ? netDifference/currentTotal*100 : 0`.

- [ ] **Step 4: Run tests and confirm pass**

Run: `node scripts/test-savings-calculator.mjs`
Expected: all assertions pass.

- [ ] **Step 5: Commit**

```bash
git add src/lib/savings-calculator.ts scripts/test-savings-calculator.mjs
git commit -m "Add after-commission savings calculation"
```

### Task 2: Established-brands page and interactive calculator

**Files:**
- Create: `src/components/SavingsCalculator.tsx`
- Create: `src/pages/CostCalculatorPage.tsx`
- Modify: `src/content/pages.ts`
- Modify: `src/main.tsx`
- Modify: `src/components/SiteLayout.tsx`
- Modify: `src/pages/HomePage.tsx`
- Modify: `src/index.css`

**Interfaces:**
- Consumes: `calculateSavings` from Task 1.
- Produces: `/china-sourcing-for-established-brands/`, `/after-commission-savings-calculator/`, and `/resources/` routes.

- [ ] **Step 1: Add the established-brands content model**

Add a `PageContent` entry describing established businesses, procurement teams, agencies, and repeat buyers. Explain comparable quotations, supplier verification, recurring operations, and the possibility of net savings after commission without claiming a rate or guaranteed outcome.

- [ ] **Step 2: Build the accessible calculator**

Use labelled numeric inputs for current total, alternative ex-factory cost, domestic freight, international freight, other costs, and commission rate. Display commission, assisted total, and net savings or additional cost. Include an illustrative-scenario label, formula, assumptions, and a link to the sourcing brief.

- [ ] **Step 3: Register routes and navigation**

Register the calculator with `Seo` and `BriefForm`, add `resources` to the content model, and use compact navigation labels: Verification, Replenishment, For businesses, Calculator, Resources, About. Add links to the footer and the homepage established-business section.

- [ ] **Step 4: Verify build and calculator behaviour**

Run: `npm run build`
Expected: all routes generate, including the three new pages. Use Playwright to edit the illustrative inputs and verify the result changes from savings to additional cost.

- [ ] **Step 5: Commit**

```bash
git add src/components/SavingsCalculator.tsx src/pages/CostCalculatorPage.tsx src/content/pages.ts src/main.tsx src/components/SiteLayout.tsx src/pages/HomePage.tsx src/index.css
git commit -m "Add established-business calculator and positioning"
```

### Task 3: Buyer resources, downloads, and deployment guide

**Files:**
- Create: `public/resources/rfq-template.csv`
- Create: `public/resources/quote-comparison-template.csv`
- Create: `public/resources/supplier-verification-checklist.md`
- Create: `public/resources/reorder-control-checklist.md`
- Create: `DEPLOYMENT.md`
- Modify: `src/content/pages.ts`
- Modify: `public/sitemap.xml`
- Modify: `public/llms.txt`

**Interfaces:**
- Produces: downloadable templates at `/resources/<filename>` and `/sourcing-agent-vs-factory-direct/`.

- [ ] **Step 1: Create publication-safe downloads**

Include specification, quantity, destination, MOQ, price tiers, sample, packaging, inspection, freight, duties, FX, and approval fields. Do not include client or supplier identities or watch content.

- [ ] **Step 2: Add resource and comparison content**

Describe when factory-direct is appropriate, when an agent reduces coordination risk, and how to compare total cost rather than headline fees. Link every download with the native `download` attribute.

- [ ] **Step 3: Document deployment and rollback**

Document GitHub Actions, `VERCEL_TOKEN`, project `spry-sapphire-dekrwf1`, Node 24, manual runs, live verification, and rollback to the previous ready deployment using Vercel dashboard or `vercel rollback`.

- [ ] **Step 4: Verify files and metadata**

Run: `npm run build && python scripts/verify-build.py`
Expected: sitemap includes all indexable routes, downloads exist, no forbidden term appears.

- [ ] **Step 5: Commit**

```bash
git add public/resources DEPLOYMENT.md src/content/pages.ts public/sitemap.xml public/llms.txt
git commit -m "Add buyer resources and deployment guide"
```

### Task 4: Full verification and production deployment

**Files:**
- Modify only files required to correct defects found in Tasks 1–3.

- [ ] **Step 1: Run the complete local suite**

Run: `npm run test:browser`
Expected: every route passes at desktop and mobile widths, navigation works, brief builder works, calculator works, no console errors or broken images.

- [ ] **Step 2: Merge the reviewed branch**

Run: `git checkout main && git merge --no-ff marketing-website-improvements`
Expected: reviewed additions enter `main` without unrelated changes.

- [ ] **Step 3: Push and watch GitHub Actions**

Run: `git push && gh run list --workflow deploy.yml --limit 1`
Expected: a new `Deploy production` run starts. Watch it with `gh run watch <run-id> --exit-status` and require success.

- [ ] **Step 4: Verify the live website**

Run the browser suite with `BASE_URL=https://lumenixsourcing.com` and check new route content, downloads, calculator results, redirects, and excluded terms.
