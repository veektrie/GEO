# AEOStrata.com — Landing Page Conversion Revamp & Implementation Spec

## 0. Agent Instructions & Execution Protocol

**Role:** Senior Frontend & Conversion Engineer  
**Target Site:** `https://aeostrata.com`  
**Objective:** Refactor and update the existing landing page copy deck and UI hierarchy across 6 sequential tranches to eliminate cognitive friction, unify the GTM Engineering + Autonomous AEO Engine narrative, and maximize diagnostic bookings.

### Rules of Engagement for the Coding Agent

1. **Execute Strictly in Tranches:** Complete **Tranche 1** first, verify rendering and responsiveness, and wait for user approval (or run build verification) before proceeding to **Tranche 2**.
2. **Preserve Existing Design Tokens:** Retain the existing dark-mode aesthetic, typography tokens, border treatments, and brand colors unless a layout modification is explicitly specified in the tranche.
3. **No Copy Hallucination:** Use the exact string values provided in the `Copy Payload` blocks below. Do not summarize, truncate, or revert to corporate buzzwords.
4. **Form Relocation:** Do **NOT** render the 4-step intake form inline directly beneath the Hero/About section. Relocate it into an interactive Modal/Drawer triggered by the primary CTAs (`Book Your 24-Hour GTM Diagnostic →`) OR place it in Tranche 6 as an anchored section (`#diagnostic-form`).

---

## TRANCHE 1: Hero Section & Above-the-Fold Architecture

### 1.1 Architectural Goal

Replace the sparse single-button hero and decorative background with a high-converting 7-part above-the-fold layout that immediately bridges GTM/RevOps Engineering and the Autonomous AEO Engine.

### 1.2 UI Component Requirements

- **Layout:** Two-column responsive grid on desktop (`lg:grid-cols-12`, 7 columns left for copy/CTAs, 5 columns right for the System Architecture Schematic) or centered stacked layout with the schematic immediately visible below the fold line.
- **Eyebrow Badge:** Pill/badge container with subtle border and high-contrast uppercase tracking.
- **CTA Cluster:** Primary solid button + Secondary ghost/outline button with smooth scroll anchor (`#aeo-engine`).
- **De-Risking Microcopy Bar:** Horizontal flex row (`flex-wrap gap-4 text-xs text-muted-foreground`) directly underneath the CTA cluster.
- **Hero Visual Component (`<SystemArchitectureDiagram />`):** Replace the static monumental arches background emphasis with an interactive/structured 3-node dark-mode schematic (Inputs → Strata Architecture Layer → Compounding Output).
- **Bottom-of-Hero Integration Strip:** Full-width logo and infrastructure ticker anchored at the bottom of the hero viewport.

### 1.3 Copy Payload (Master Production Version)

```yaml
eyebrow_badge: "GTM ENGINEERING & AUTONOMOUS REVENUE ARCHITECTURE • FOR FINTECH, PAYMENTS & B2B AI"

h1_headline: "Turn Your Fragmented Sales Stack Into a Predictable Revenue Engine."

h2_subheadline: "Most B2B tech companies don’t have a lead problem—they have a systems problem. We audit your pipeline leaks, sharpen your category positioning, and hardwire your CRM, outbound, and AI search engine into one automated system that scales ARR without adding headcount."

cta_primary:
  label: "Book Your 24-Hour GTM Diagnostic →"
  action: "Open Diagnostic Modal / Scroll to #diagnostic-form"

cta_secondary:
  label: "See How the Engine Works ↓"
  action: "Scroll to #aeo-engine"

de_risking_microcopy:
  - "✓ Written teardown in 1 business day"
  - "✓ Led by Principal Architects"
  - "✓ 100% System Ownership Handoff"

integration_strip:
  label: "We engineer connected growth stacks across your existing infrastructure:"
  logos: ["HubSpot", "Salesforce", "Clay", "Apollo", "Stripe", "Webflow", "Next.js"]
```

### 1.4 Hero Visual Component Spec (`<SystemArchitectureDiagram />`)

Build a clean UI schematic card with three connected vertical or horizontal stages:

- **Node 1 (Inputs & Signals):**
  - Label: `SIGNAL INGESTION`
  - Items: `AEO Search Intent`, `Clay / Apollo Outbound Signals`, `Product Usage Telemetry`
- **Node 2 (Core Processor — Highlighted):**
  - Label: `STRATA ARCHITECTURE LAYER`
  - Items: `Category Positioning Logic`, `Automated CRM Deal Routing (HubSpot / Salesforce)`, `24/7 Verified Content & Inbound Capture`
- **Node 3 (Verified Commercial Output):**
  - Label: `COMPOUNDING OUTPUT`
  - Metric Cards:
    - `E2E` — `End-to-end attribution`
    - `100%` — `100% system ownership`
    - `Full` — `Operational Handoff`

### 1.5 Optional A/B Test Variants (Configure via Feature Flag or Props)

If implementing A/B testing on the Hero, support these 3 alternate copy payloads via a `variant` prop (`"clarity" | "pain" | "roi" | "contrarian"`):

- **Variant B (`"pain"` — Pain-Led):**
  - **Eyebrow:** `STOP RENTING CAMPAIGNS. BUILD YOUR REVENUE SYSTEM.`
  - **H1:** `More Marketing Activity Won’t Fix a Broken Revenue System.`
  - **H2:** `Pouring budget into agencies, outbound reps, and disconnected tools only creates expensive noise when your underlying funnel is leaking. Strata steps in to re-engineer your positioning, automate your RevOps workflows, and deploy autonomous inbound capture—so you own the growth machine forever.`
  - **Primary CTA:** `Audit My Revenue Architecture →`
  - **Secondary CTA:** `Compare Us vs. Traditional Agencies ↓`
  - **Microcopy:** `100% system ownership handoff • Built for Fintech, Payments & B2B AI`

- **Variant C (`"roi"` — Outcome & ROI-Led):**
  - **Eyebrow:** `FOR FINTECH, PAYMENTS & B2B INFRASTRUCTURE LEADERS`
  - **H1:** `Unlock 3.4x Pipeline Velocity in 60 Days—Without Hiring a Single New Rep.`
  - **H2:** `We replace bloated agency retainers with high-precision GTM engineering. From CRM deal-stage logic and automated outbound to autonomous AI search authority, we build and hand over the exact commercial infrastructure your team needs to scale ARR predictably.`
  - **Primary CTA:** `Claim Your Forensic GTM Audit →`
  - **Secondary CTA:** `Explore Client Proof & Metrics ↓`
  - **Microcopy:** `Clarity in Weeks 1–3 • Full RevOps & Playbook Transfer`

- **Variant D (`"contrarian"` — Category-Creator):**
  - **Eyebrow:** `AUTONOMOUS INBOUND MEETS ENGINEERED OUTBOUND`
  - **H1:** `The First GTM Practice Powered by an Autonomous AI Authority Engine.`
  - **H2:** `Why hire separate teams for positioning, SEO/AEO, and RevOps? Our principal architects build your CRM and outbound infrastructure while our proprietary software engine runs 24/7—scanning competitors and publishing fact-verified content that makes your brand the #1 answer on Google and AI search.`
  - **Primary CTA:** `Commission a System Review →`
  - **Secondary CTA:** `Inspect the AEO Software Engine →`
  - **Microcopy:** `Integrates natively with HubSpot, Salesforce, Clay, Next.js & Webflow`

---

## TRANCHE 2: Authority Metrics & The Structural Contrast Table

### 2.1 Architectural Goal

Immediately validate the hero's promise with hard numbers, then agitate the pain of traditional agencies and fragmented DIY stacks using a sharp 3-column comparison table.

### 2.2 Copy Payload: Section 2A — Key Metrics ("Proof Over Promises")

```yaml
section_eyebrow: "THE NUMBERS BEHIND SUCCESS"
section_h2: "Proof Over Promises: What Happens When You Fix the System"
section_subheadline: "Traditional agencies burn your capital on disconnected campaigns. We replace guesswork with engineered revenue systems that your team owns forever."

metrics_cards:
  - value: "3.4x"
    title: "Qualified Pipeline Velocity"
    description: "Achieved by replacing fragmented agency retainers with automated outbound and tight CRM deal-stage logic."
  - value: "98%"
    title: "Funnel Attribution Accuracy"
    description: "Full-funnel tracking from first buyer intent signal to closed-won revenue—so you know exactly which channels print money."
  - value: "100%"
    title: "Turnkey System Ownership"
    description: "No agency hostage situations. We hand over every playbook, workflow, and technical automation to your internal team."
```

### 2.3 Copy Payload: Section 2B — The Structural Contrast Table (`#structural-contrast`)

```yaml
section_eyebrow: "WHY CHOOSE STRATA: THE STRUCTURAL CONTRAST"
section_h2: "Why Your Current Growth Stack Is Stalling"
section_subheadline: "Most B2B companies don't have a marketing problem—they have a plumbing problem. Hiring another agency or buying another SaaS tool on top of a broken funnel only creates more expensive noise."

comparison_columns:
  - column_title: "The Traditional Agency Trap"
    status: "negative"
    rows:
      Approach: "Rent you temporary campaigns and vanity metrics"
      System Coverage: "Surface-level activity, zero underlying architecture"
      Time to Results: "3–6 months ramp time"
      Commercial Outcome: "High monthly OpEx retainer; zero lasting infrastructure when you leave"

  - column_title: "The DIY Tool-Stack Trap"
    status: "warning"
    rows:
      Approach: "HubSpot, Clay, Apollo, and analytics operating in silos"
      System Coverage: "Disconnected tools with no strategic throughline"
      Time to Results: "Unclear and inconsistent"
      Commercial Outcome: "Leads fall through the cracks, reps waste hours on manual data entry, and ROI is impossible to track"

  - column_title: "The Strata GTM Engineering Standard"
    status: "positive_highlighted"
    rows:
      Approach: "Audit your funnel, fix positioning, and hardwire your marketing-to-sales stack"
      System Coverage: "Market → Inbound → Outbound → CRM Revenue, end-to-end"
      Time to Results: "Clear roadmap in Weeks 1–3; measurable pipeline lift in 60 days"
      Commercial Outcome: "Diagnostic-first engagement with a turnkey system you own 100%"

section_cta:
  label: "Explore Full Paradigm Analysis →"
```

---

## TRANCHE 3: Core Value Pillars & Launch Studio Separation

### 3.1 Architectural Goal

Display the 4 core enterprise GTM Engineering pillars in a clean 2x2 grid (`md:grid-cols-2`), and visually decouple **Launch Studio** into a distinct secondary horizontal banner below the grid so pre-product offerings do not dilute enterprise RevOps positioning.

### 3.2 Copy Payload: Section 3A — The Four Pillars

```yaml
section_eyebrow: "SOLUTIONS TAILORED FOR YOUR GROWTH"
section_h2: "Four Pillars of a High-Velocity Revenue System"
section_subheadline: "Every engagement is modular. We diagnose where your funnel is leaking money, then engineer the exact subsystem required to fix it."

pillars:
  - number: "01"
    title: "Forensic GTM Audit"
    description: "Stop guessing where deals are dying. We dissect your historical pipeline, win/loss data, and CRM workflows to pinpoint your highest-leverage revenue bottlenecks before you spend another dollar on growth."
    cta_label: "Explore Pillar →"

  - number: "02"
    title: "Category Positioning & Sales Narrative"
    description: "Stop losing deals to inferior competitors or competing on price. We craft a sharp, defensible enterprise narrative and sales deck that makes your product the obvious choice for high-LTV buyers."
    cta_label: "Explore Pillar →"

  - number: "03"
    title: "Automated RevOps & CRM Infrastructure"
    description: "Eliminate manual rep busywork and messy data. We re-architect your HubSpot or Salesforce instance with automated lead routing, strict deal-stage logic, and real-time executive forecasting."
    cta_label: "Explore Pillar →"

  - number: "04"
    title: "Signal-Based Outbound & Acquisition"
    description: "Replace spray-and-pray cold emails with precision outbound. We wire Clay, Apollo, and buyer intent signals together to automatically reach decision-makers the exact moment they are ready to buy."
    cta_label: "Explore Pillar →"
```

### 3.3 Copy Payload: Section 3B — Secondary Callout Banner (Launch Studio)

Render as a distinct, full-width callout box below the 4-pillar grid with a `NEW • FOR EARLY-STAGE FOUNDERS` badge:

```yaml
badge: "NEW • FOR PRE-PRODUCT & EARLY-STAGE FOUNDERS"
headline: "Building from Scratch? Explore Strata Launch Studio →"
description: "Pre-product or entering African & emerging markets? Our dedicated venture studio serves as your founding execution team for the first 90 days—engineering your MVP, building your web presence, and mapping your market entry."
cta_label: "Explore Launch Studio →"
```

---

## TRANCHE 4: The Software Layer ("Autonomous AEO Engine" — `#aeo-engine`)

### 4.1 Architectural Goal

Connect the software product to the GTM consulting narrative so buyers understand *why* it exists: **While Strata engineers your outbound and CRM, our proprietary software captures your inbound automatically.** Keep the terminal/code snippet UI visuals (`scan()`, `write()`, `publish()`) alongside the updated human-readable copy.

### 4.2 Copy Payload: Section 4

```yaml
section_eyebrow: "PROPRIETARY INTELLIGENCE. BUILT IN."
section_h2: "Your Unfair Inbound Advantage: The Autonomous AEO Engine"
section_subheadline: "While We Wire Your Outbound & CRM, Our Software Captures Your Inbound—Automatically. Modern B2B buyers don't just search Google—they ask ChatGPT, Claude, and Perplexity who to trust. Every Strata engagement includes access to our proprietary Answer Engine Optimization (AEO) software, turning your website into the #1 cited authority in your category without hiring a content team."

steps:
  - step_number: "Step 01"
    badge: "24/7 Scanning"
    code_snippet: |
      1 scan(domain, competitors)
      2   .find_gaps()
      3   .rank_by_priority() # 47 gaps found
      EXECUTED SUCCESSFULLY
    title: "Automated Competitor Gap Radar"
    description: "Our engine crawls your competitors weekly to uncover the exact high-intent buyer questions and keywords they rank for that you are missing."

  - step_number: "Step 02"
    badge: "99.8% Fact-Verified"
    code_snippet: |
      1 write(topic, check_with=["gpt","gemini","mistral"])
      2   .verify_facts(accuracy=0.97)
      EXECUTED SUCCESSFULLY
    title: "Hallucination-Free Technical Writing"
    description: "Instead of generic AI slop, our engine drafts deep industry guides and cross-verifies every statistic across Gemini, Claude, and Mistral so your brand stays 100% credible."

  - step_number: "Step 03"
    badge: "Direct to Production"
    code_snippet: |
      1 publish(article, schema=jsonld)
      2   .to(target="nextjs") # 200 OK
      EXECUTED SUCCESSFULLY
    title: "Zero-Touch CMS Deployment"
    description: "Articles are automatically formatted with the exact JSON-LD structured schema that AI search engines crave and pushed straight to your Next.js, Webflow, or WordPress site."

  - step_number: "Step 04"
    badge: "Cryptographic Timestamping"
    title: "Verified Proof of Originality"
    description: "Every published asset is cryptographically signed and timestamped, protecting your domain authority and proving original authorship to search algorithms."

section_links:
  - "Explore Engine Architecture →"
  - "View Proof & Case Studies →"
  - "View RevOps System →"
```

---

## TRANCHE 5: Engagement Models, Testimonials & FAQ

### 5.1 Architectural Goal

Add self-selection qualifier lines (`Best for...`) to the 3 pricing/engagement cards so executives can pick their tier in 2 seconds. Retain the testimonial carousel and FAQ accordion below.

### 5.2 Copy Payload: Section 5A — Engagement Models

```yaml
section_eyebrow: "ENGAGEMENT MODELS"
section_h2: "Clear Engagement Models. Zero Open-Ended Retainer Traps."
section_subheadline: "Every partnership begins with a 2-week Forensic GTM Diagnostic. From there, choose how you want to deploy your new revenue system based on your internal team's bandwidth:"

tiers:
  - badge: "Fixed Scope • 8–13 Weeks"
    title: "Project-Based Build"
    best_for: "Best for teams with internal operators who need the system architected and wired."
    description: "We run the diagnostic, build 3 core GTM pillars (Positioning, CRM RevOps, and Outbound/AEO), and hand over all technical playbooks to your team."
    cta_label: "Book a Diagnostic →"
    features:
      - "Forensic commercial baseline audit"
      - "Quantitative ICP priority & scoring matrix"
      - "Defensible category positioning playbook"
      - "RevOps infrastructure & sales playbooks"
      - "Complete technical artifact & team handoff"

  - badge: "Monthly Retainer"
    title: "Fractional GTM Engineer"
    highlighted: true
    best_for: "Best for lean scaling teams that want us to run the machine week-to-week."
    description: "Everything in the fixed-scope build, plus our engineers stay embedded to run weekly growth sprints, optimize pipeline conversion, and manage your outbound and AEO stack."
    cta_label: "Start With a Diagnostic →"
    features:
      - "Everything in Project-Based Build"
      - "Direct execution & weekly sprint ownership"
      - "CRM deal velocity & pipeline optimization"
      - "Outbound & partnership channel systems"
      - "Executive revenue ledger & forecast accuracy"

  - badge: "6–12 Months Embedded"
    title: "Embedded Revenue Lead"
    best_for: "Best for funded companies expanding into new markets or rebuilding from the ground up."
    description: "We embed full-time as your interim revenue leadership—building the stack, closing early enterprise pipeline, hiring and training your permanent in-house GTM team, and handing you the keys."
    cta_label: "Request Custom Scope →"
    features:
      - "Full-time embedded revenue leadership"
      - "Custom RevOps & CRM infrastructure build"
      - "Hiring & onboarding of internal GTM team"
      - "Multi-segment market & expansion mapping"
      - "Complete operational capability transfer"

### 5.2.1 Canonical Software Plans
Official AEO Engine software subscription plans:
- **Foundation Node**: $1,500/mo (35,000 monthly credits)
- **Growth Architect**: $3,800/mo (150,000 monthly credits)
- **Master Architect**: Custom (Unlimited enterprise SLA)
```

### 5.3 Copy Payload: Section 5B — Social Proof Quote & FAQ

Preserve the existing Alexander Wright (Cohorte Financial) testimonial block and the existing 8-item FAQ accordion, ensuring the FAQ copy reflects the updated positioning between GTM Engineering, the AEO Engine, and Launch Studio.

---

## TRANCHE 6: Diagnostic Intake Flow & Bottom Hero CTA

### 6.1 Architectural Goal

Replace the intimidating "audit your codebase" copy on the 4-step intake form with high-trust GTM/RevOps diagnostic framing, and finish the page with the high-urgency Bottom Hero section.

### 6.2 Copy Payload: Section 6A — The 24-Hour GTM Diagnostic Intake (`#diagnostic-form` or Modal)

```yaml
eyebrow: "WHY GTM ENGINEERING?"
pre_form_headline: "Revenue Growth Isn’t About More Activity. It’s About Better Architecture."
pre_form_body: "Built for Fintech, Payments, and B2B AI leaders, Strata bridges the gap between a great product and repeatable enterprise sales. We don't run one-off marketing campaigns—we engineer your positioning, wire your CRM and outbound stack, and hand your team a turnkey system that compounds revenue."

form_header: "Request a 24-Hour GTM & RevOps Diagnostic"
form_subheader: "Work directly with Principal Architect Victory Adugbo and our lead systems engineers. We audit your funnel leaks, inspect your CRM and data flows, and deliver a written teardown of your fastest path to pipeline growth within one business day."

trust_guarantees:
  - title: "24-Hour Turnaround"
    detail: "Written diagnostic delivered in 1 business day."
  - title: "Principal-Led"
    detail: "Zero junior account managers—direct access to lead engineers."
  - title: "100% Confidential"
    detail: "Protected by a standard Mutual NDA before we inspect your stack."

form_steps:
  - "01 Company"
  - "02 GTM & CRM Stack"
  - "03 Revenue Goals"
  - "04 Review & Send"
```

*(Note to Agent: Keep the existing form input fields—Company Website, Full Name, Work Email, Role, Stage, ARR, Region—intact and wired to the existing submission handler).*

### 6.3 Copy Payload: Section 6B — Bottom Hero / Final Call-to-Action

```yaml
eyebrow: "STRATA GTM ENGINEERING"
h2_headline: "Your Product Deserves a Revenue System That Works as Hard as It Does."
subheadline: "Stop losing winnable deals to messy CRM workflows, vague positioning, and disconnected agencies. Start with a Forensic GTM Diagnostic: we’ll map every pipeline leak, quantify your fastest revenue wins, and hand you a 90-day architectural roadmap before you commit to a build."

cta_primary:
  label: "Book Your 24-Hour GTM Diagnostic →"
  action: "Open Diagnostic Modal / Scroll to #diagnostic-form"

cta_secondary:
  label: "Inspect Sample Diagnostic Deliverables →"

trust_footer_note: "Trusted by B2B AI, Fintech, and Payments leaders across North America, Europe, and Africa."
```

---

## 7. Post-Implementation QA Checklist for the Coding Agent

Before marking all tranches complete, verify the following:

- [ ] Zero references to `"audit your codebase"` remain in the GTM Diagnostic form copy.
- [ ] All primary CTAs (`Book Your 24-Hour GTM Diagnostic →`) smoothly trigger the diagnostic modal or scroll to `#diagnostic-form`.
- [ ] Secondary Hero CTA (`See How the Engine Works ↓`) scrolls smoothly to `#aeo-engine`.
- [ ] Launch Studio is visually separated from the 4 core enterprise RevOps pillars.
- [ ] Mobile responsiveness (`375px` to `1440px+`) preserves scannability on the `<SystemArchitectureDiagram />` and 3-column comparison table.
