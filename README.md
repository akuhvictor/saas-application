# TalentPulse — Modern Technical Talent & Hiring SaaS Dashboard (2026)

> A production-grade, human-centric SaaS web application engineered with **React, HTML5, CSS3**, featuring **Authentication, an Interactive Candidate Pipeline, Real Human Photography, and Stripe Subscription Billing**.

Built by **Victor** as a flagship software engineering showcase for 2026.

---

## 🚀 Live Demo & Zero-Friction Preview

* **Instant Browser Launch**: Zero build tools required. Double-click `index.html` to open directly in Chrome, Edge, Safari, or Firefox.
* **Instant Netlify Deployment**:
  1. Open [app.netlify.com](https://app.netlify.com)
  2. Drag and drop the `talentpulse-saas` folder into the upload zone.
  3. Your SaaS is live worldwide with SSL in under 15 seconds!

---

## 🎯 The Problem This Solves

Engineering recruitment and talent acquisition in 2026 is overwhelmed by fragmented tools, noisy candidate pipelines, and high agency fees ($15k–$25k per hire).

**TalentPulse** consolidates the recruitment lifecycle into a single, intuitive interface:
1. **Applicant Tracking & Evaluation**: Visual Kanban and Table views for moving candidates across evaluation stages.
2. **Human-Centric Review**: Deep-dive candidate profiles with verified real human photography, salary expectations, skill tags, and interview notes.
3. **Monetization & Tiered Access**: Stripe-powered subscription models (Free Starter, Pro Recruiter $49/mo, Enterprise Fleet $149/mo) with simulated card checkout and invoice receipts.
4. **Data Portability**: Instant CSV export engine generating RFC4180-compliant reports for leadership sync.

---

## 🧠 Architectural & Technical Decisions

### 1. Zero-Friction Client Architecture (React 18 + Babel Standalone)
* **Rationale**: Enabled instant previewability and 10-second drag-and-drop deployment to Netlify/Vercel without requiring complex Node/Docker server configurations for hiring managers reviewing the repository.
* **Component-Driven State**: Structured into modular React components (`Navbar`, `Sidebar`, `Metrics`, `Pipeline`, `CandidateDrawer`, `BillingModal`, `AuthModal`, `ToastContainer`).

### 2. Human Element & High-Resolution Real Imagery
* **Decision**: 100% real human photography sourced from curated, high-traffic Unsplash portraits (no uncanny AI-generated faces).
* **Impact**: Creates immediate emotional connection and credibility for recruiters testing the tool.

### 3. Stripe Subscriptions & Billing Flow
* Integrated sandbox credit card checkout flow:
  * Automatic digit formatting (`4242 4242 4242 4242`).
  * Quick-fill button (`⚡ Fill Stripe 4242 Test Card`) for instant reviewer testing.
  * Real-time network delay simulation and confirmation receipt generation with Stripe Charge ID (`ch_3O...`).
  * Real-time plan status synchronization with the sidebar usage progress bar.

### 4. 1-Click Persona Authentication
* In addition to standard email/password authentication, the auth modal features **1-Click Demo Personas**:
  * **Victor Doe** (Lead Technical Recruiter — Pro Plan)
  * **Jordan Taylor** (VP of Engineering — Enterprise Plan)
  * **Guest Recruiter** (Trial Specialist — Free Tier)
* Saves session and candidate updates in `localStorage` so refreshing the browser retains full state.

---

## 📁 File Structure

```text
talentpulse-saas/
├── index.html                 # Semantic HTML5 shell with React 18 & Babel standalone
├── package.json               # Package config for optional npm dev scripts
├── README.md                  # Comprehensive technical documentation
├── css/
│   ├── style.css              # Custom CSS variables, color tokens, and button systems
│   ├── dashboard.css          # Top navbar, sidebar navigation, and KPI metric cards
│   ├── pipeline.css           # Kanban board columns, candidate cards, and table layout
│   ├── modals.css             # Slide-out drawers, Stripe checkout form, and toast alerts
│   └── responsive.css         # Breakpoint queries for mobile (375px), tablet, and desktop
└── js/
    ├── data/
    │   ├── candidates.js      # Candidate dataset with real human portraits & scores
    │   └── plans.js           # Stripe subscription tiers, limits, and pricing models
    ├── components/
    │   ├── Toast.js           # Animated notification alerts
    │   ├── Navbar.js          # Search bar, theme switcher, and profile pill
    │   ├── Sidebar.js         # Nav items, counter pills, and plan usage meter
    │   ├── Metrics.js         # Live KPI counters and instant CSV exporter
    │   ├── Pipeline.js        # Interactive Kanban board and sortable table
    │   ├── CandidateDrawer.js # Deep-dive profile drawer with recruiter notes
    │   ├── AddCandidateModal.js # Candidate intake modal with real avatar selector
    │   ├── AuthModal.js       # 1-click persona login and email authentication
    │   └── BillingModal.js    # Stripe checkout modal with test card autofill
    └── app.js                 # React root component and global state coordinator
```

---

## 🧪 Verification & Feature Walkthrough

| Feature | How to Test | Expected Result |
|---------|-------------|-----------------|
| **Stripe Billing** | Click **"Billing"** or **"Manage Subscription"** -> click **"⚡ Auto-Fill Test Card"** -> click **"Pay"** | Payment processes with loading animation, displays receipt card with Charge ID, updates user badge to Pro/Enterprise. |
| **Kanban Stage Advance** | On any candidate card, click **"Advance →"** | Candidate transitions to next stage (e.g. Applied -> Screening) and shows success toast. |
| **Candidate Deep Dive** | Click on **Sarah Jenkins** | Slide-out drawer opens from right with bio, salary, and notes. Type a note and click **"Add Note"** to persist feedback. |
| **Add Candidate** | Click **"+ Add Candidate"** in header | Fill in modal, choose one of the real human avatars, click submit -> candidate appears instantly in the Applied column. |
| **Instant CSV Export** | Click **"Export CSV"** in header | Browser immediately downloads `talentpulse_candidates_YYYY-MM-DD.csv` formatted with full candidate records. |
| **Theme Engine** | Click the **Sun / Moon icon** in navbar | Smoothly switches between Dark Mode (`#090d16`) and Light Mode (`#ffffff`) across all components. |
| **Persona Switcher** | Click user profile top-right | Click any of the 1-click personas to instantly switch between Recruiter, VP, and Guest roles. |

---

## 💼 What I Learned Building This

* **Client-Side State Coordination**: Managing inter-connected state across pipeline columns, candidate drawers, and active subscription tiers while maintaining persistent browser storage.
* **Designing for Business Users**: Structuring information density so hiring managers can parse critical decision data (match score, salary, interview status) in seconds.
* **Payment UX Patterns**: Replicating Stripe's card validation, security cues, and post-purchase confirmation receipts to build user trust.
