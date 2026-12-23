/**
 * TalentPulse Subscription Plans & Stripe Billing Configurations
 */
const PRICING_PLANS = [
  {
    id: "plan_free",
    name: "Starter",
    priceMonthly: 0,
    priceAnnually: 0,
    description: "Perfect for independent recruiters or early-stage hiring teams getting started.",
    badge: "Free Forever",
    featured: false,
    limits: {
      candidates: 10,
      activePipelines: 1,
      teamSeats: 1,
      aiSummaries: "3 / month",
      support: "Community"
    },
    features: [
      "Track up to 10 active candidates",
      "Standard Kanban candidate pipeline",
      "Manual candidate notes & ratings",
      "Standard CSV export",
      "Community forum support"
    ]
  },
  {
    id: "plan_pro",
    name: "Pro Recruiter",
    priceMonthly: 49,
    priceAnnually: 39, // Billed annually ($468/yr)
    description: "The ideal toolkit for fast-moving startups and dedicated technical recruiters.",
    badge: "Most Popular",
    featured: true,
    stripePriceId: "price_1Oq8ProRecruiterMonthly",
    limits: {
      candidates: "Unlimited",
      activePipelines: "Unlimited",
      teamSeats: 5,
      aiSummaries: "Unlimited",
      support: "Priority 24/7"
    },
    features: [
      "Unlimited active candidates & pipelines",
      "Real-time team collaboration (5 seats included)",
      "Instant Stripe invoice receipts & tax handling",
      "AI Candidate Fit & Summary Generator",
      "Interactive stage transition automation",
      "Priority 24/7 technical support"
    ]
  },
  {
    id: "plan_enterprise",
    name: "Enterprise Fleet",
    priceMonthly: 149,
    priceAnnually: 119, // Billed annually ($1,428/yr)
    description: "Full-scale ATS integration, compliance, and dedicated talent infrastructure.",
    badge: "Maximum Scale",
    featured: false,
    stripePriceId: "price_1Oq8EnterpriseFleetMonthly",
    limits: {
      candidates: "Unlimited",
      activePipelines: "Unlimited",
      teamSeats: "Unlimited",
      aiSummaries: "Custom LLM Fine-Tuning",
      support: "Dedicated Account Manager"
    },
    features: [
      "Everything in Pro Recruiter",
      "Unlimited recruiter & hiring manager seats",
      "Greenhouse, Lever & Workday two-way sync",
      "Custom role-based access control (RBAC)",
      "Automated candidate interview scheduling via SMS & Calendar",
      "SOC2 Type II & GDPR compliance reports",
      "Dedicated Talent Advisor & SLA guarantee"
    ]
  }
];

if (typeof window !== "undefined") {
  window.PRICING_PLANS = PRICING_PLANS;
}
