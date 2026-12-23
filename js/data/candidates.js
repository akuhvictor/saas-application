/**
 * TalentPulse Candidate Dataset
 * Real human photography sourced from curated high-resolution Unsplash portraits.
 */
const INITIAL_CANDIDATES = [
  {
    id: "cand-1",
    name: "Sarah Jenkins",
    role: "Staff Frontend Engineer",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    stage: "interview",
    matchScore: 98,
    department: "Engineering",
    experience: "7+ years",
    location: "San Francisco, CA (Remote)",
    salaryExpectation: "$165,000 - $185,000",
    email: "sarah.jenkins@example.com",
    phone: "+1 (415) 882-9012",
    skills: ["React", "TypeScript", "Next.js", "GraphQL", "Performance Optimization"],
    appliedDate: "Nov 2, 2026",
    summary: "Led frontend architecture across 3 distributed engineering teams. Specialized in micro-frontends, design systems, and Web Vitals score optimization (95+ Lighthouse).",
    notes: [
      { author: "Victor Doe", date: "Nov 3, 2026", text: "Exceptional portfolio with deep React internals knowledge. Passed initial screening with flying colors." },
      { author: "Jordan Taylor", date: "Nov 6, 2026", text: "System design interview went smoothly. Handled state synchronisation and cache invalidation questions flawlessly." }
    ],
    interviews: [
      { stage: "Recruiter Screen", date: "Nov 4, 2026", status: "Completed", score: "5/5" },
      { stage: "Technical Deep-Dive", date: "Nov 7, 2026", status: "Completed", score: "5/5" },
      { stage: "Executive Culture Fit", date: "Nov 12, 2026", status: "Scheduled", score: "Pending" }
    ]
  },
  {
    id: "cand-2",
    name: "David Chen",
    role: "Principal Product Designer",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    stage: "offer",
    matchScore: 95,
    department: "Design",
    experience: "8 years",
    location: "Austin, TX (Hybrid)",
    salaryExpectation: "$150,000 - $170,000",
    email: "david.chen@example.com",
    phone: "+1 (512) 431-7729",
    skills: ["Figma Systems", "UI/UX Architecture", "Prototyping", "User Research", "HTML/CSS"],
    appliedDate: "Oct 28, 2026",
    summary: "Created comprehensive multi-brand design systems that reduced engineering handoff time by 40%. Passionate about accessible, typography-led digital interfaces.",
    notes: [
      { author: "Elena Rostova", date: "Nov 1, 2026", text: "Stunning design portfolio. Very pragmatic approach to business constraints and developer handoffs." }
    ],
    interviews: [
      { stage: "Portfolio Review", date: "Nov 2, 2026", status: "Completed", score: "5/5" },
      { stage: "Design Exercise", date: "Nov 5, 2026", status: "Completed", score: "4.8/5" }
    ]
  },
  {
    id: "cand-3",
    name: "Amara Okafor",
    role: "Senior Full-Stack Engineer",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    stage: "screening",
    matchScore: 92,
    department: "Engineering",
    experience: "5 years",
    location: "New York, NY (Remote)",
    salaryExpectation: "$140,000 - $160,000",
    email: "amara.okafor@example.com",
    phone: "+1 (212) 674-8831",
    skills: ["Node.js", "React", "PostgreSQL", "Docker", "REST & tRPC"],
    appliedDate: "Nov 5, 2026",
    summary: "Built scalable payment pipelines and API gateways handling over 100k requests/sec. Experience with zero-downtime database migrations.",
    notes: [
      { author: "Victor Doe", date: "Nov 6, 2026", text: "Strong background in PostgreSQL optimization and distributed systems. Screening scheduled for tomorrow." }
    ],
    interviews: [
      { stage: "Recruiter Screen", date: "Nov 10, 2026", status: "Scheduled", score: "Pending" }
    ]
  },
  {
    id: "cand-4",
    name: "Marcus Vance",
    role: "Cloud DevOps & Platform Architect",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    stage: "hired",
    matchScore: 97,
    department: "Infrastructure",
    experience: "9 years",
    location: "Seattle, WA (On-site)",
    salaryExpectation: "$175,000 - $195,000",
    email: "marcus.vance@example.com",
    phone: "+1 (206) 554-1299",
    skills: ["AWS", "Kubernetes", "Terraform", "CI/CD GitOps", "Grafana / Prometheus"],
    appliedDate: "Oct 20, 2026",
    summary: "Architected multi-region Kubernetes clusters with automated canary rollouts and 99.99% uptime SLAs. Champion of Infrastructure-as-Code.",
    notes: [
      { author: "Jordan Taylor", date: "Nov 1, 2026", text: "Offer accepted! Candidate will officially start on Dec 1st." }
    ],
    interviews: [
      { stage: "Systems & Infrastructure", date: "Oct 25, 2026", status: "Completed", score: "5/5" },
      { stage: "Live Incident Triage", date: "Oct 29, 2026", status: "Completed", score: "5/5" }
    ]
  },
  {
    id: "cand-5",
    name: "Elena Rostova",
    role: "Engineering Manager (Frontend)",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
    stage: "interview",
    matchScore: 94,
    department: "Leadership",
    experience: "10+ years",
    location: "Boston, MA (Hybrid)",
    salaryExpectation: "$180,000 - $210,000",
    email: "elena.rostova@example.com",
    phone: "+1 (617) 902-3341",
    skills: ["Team Leadership", "Agile Coaching", "React Architecture", "Career Mentorship", "OKRs"],
    appliedDate: "Nov 1, 2026",
    summary: "Scaled engineering orgs from 8 to 45 engineers while preserving high morale, psychological safety, and velocity. Former staff frontend engineer.",
    notes: [
      { author: "Victor Doe", date: "Nov 4, 2026", text: "Superb communication skills. Demonstrated how she mentors junior engineers into seniors." }
    ],
    interviews: [
      { stage: "Leadership Philosophy", date: "Nov 5, 2026", status: "Completed", score: "4.9/5" },
      { stage: "Cross-Functional Peer Panel", date: "Nov 11, 2026", status: "Scheduled", score: "Pending" }
    ]
  },
  {
    id: "cand-6",
    name: "Lucas Silva",
    role: "AI / ML Solutions Engineer",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80",
    stage: "applied",
    matchScore: 89,
    department: "Data & AI",
    experience: "4 years",
    location: "Toronto, Canada (Remote)",
    salaryExpectation: "$130,000 - $150,000",
    email: "lucas.silva@example.com",
    phone: "+1 (416) 710-4490",
    skills: ["Python", "PyTorch", "LLM Fine-tuning", "LangChain", "Vector DBs"],
    appliedDate: "Nov 8, 2026",
    summary: "Built enterprise RAG search engines and semantic recommendation pipelines. Experienced with embedding models and prompt evaluation suites.",
    notes: [],
    interviews: []
  },
  {
    id: "cand-7",
    name: "Maya Patel",
    role: "QA & Test Automation Lead",
    avatar: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=80",
    stage: "screening",
    matchScore: 91,
    department: "Quality",
    experience: "6 years",
    location: "Chicago, IL (Remote)",
    salaryExpectation: "$125,000 - $145,000",
    email: "maya.patel@example.com",
    phone: "+1 (312) 890-5512",
    skills: ["Playwright", "Cypress", "Jest", "CI/CD Testing", "Load Testing (k6)"],
    appliedDate: "Nov 6, 2026",
    summary: "Automated regression testing pipelines that caught 120+ release-blocking bugs before production. Expertise in visual regression and accessibility testing.",
    notes: [
      { author: "Victor Doe", date: "Nov 7, 2026", text: "Great automated testing mindset. Exactly what we need to increase test coverage." }
    ],
    interviews: [
      { stage: "Screening Call", date: "Nov 10, 2026", status: "Scheduled", score: "Pending" }
    ]
  },
  {
    id: "cand-8",
    name: "Alex Morgan",
    role: "Senior Go / Distributed Systems Developer",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
    stage: "applied",
    matchScore: 88,
    department: "Engineering",
    experience: "6 years",
    location: "Denver, CO (Remote)",
    salaryExpectation: "$145,000 - $165,000",
    email: "alex.morgan@example.com",
    phone: "+1 (303) 778-9901",
    skills: ["Golang", "gRPC", "Kafka", "PostgreSQL", "Redis"],
    appliedDate: "Nov 7, 2026",
    summary: "Passionate about low-latency distributed microservices, message streaming architectures, and high-concurrency Go routines.",
    notes: [],
    interviews: []
  }
];

if (typeof window !== "undefined") {
  window.INITIAL_CANDIDATES = INITIAL_CANDIDATES;
}
