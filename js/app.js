/**
 * TalentPulse Main React Application
 * Orchestrates global state, authentication, candidate pipeline, Stripe billing, and CSV exports.
 */

const { useState, useEffect } = React;

function App() {
  // Theme Engine State
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("talentpulse_theme") || "dark";
  });

  // Candidate Data State
  const [candidates, setCandidates] = useState(() => {
    const saved = localStorage.getItem("talentpulse_candidates");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return window.INITIAL_CANDIDATES || [];
  });

  // User Authentication State
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem("talentpulse_user");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return {
      id: "user-victor",
      name: "Victor Doe",
      role: "Lead Technical Recruiter",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
      planId: "plan_pro",
      email: "victor.doe@talentpulse.io"
    };
  });

  // Subscription Plan State
  const [currentPlanId, setCurrentPlanId] = useState(() => {
    return localStorage.getItem("talentpulse_plan") || "plan_pro";
  });

  // Navigation & Filtering State
  const [activeNav, setActiveNav] = useState("pipeline");
  const [searchQuery, setSearchQuery] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [stageFilter, setStageFilter] = useState("all");
  const [viewMode, setViewMode] = useState("kanban");

  // Modals & Drawers State
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [isAddCandidateOpen, setIsAddCandidateOpen] = useState(false);
  const [isBillingOpen, setIsBillingOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Toast Notifications State
  const [toasts, setToasts] = useState([]);

  const addToast = (title, message, type = "info") => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Sync theme with document element
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("talentpulse_theme", theme);
  }, [theme]);

  // Sync candidates with localStorage
  useEffect(() => {
    localStorage.setItem("talentpulse_candidates", JSON.stringify(candidates));
  }, [candidates]);

  // Sync plan with localStorage
  useEffect(() => {
    localStorage.setItem("talentpulse_plan", currentPlanId);
  }, [currentPlanId]);

  // Sync user with localStorage
  useEffect(() => {
    localStorage.setItem("talentpulse_user", JSON.stringify(currentUser));
  }, [currentUser]);

  // Keyboard shortcut listener (/ for search, Escape for closing)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "/" && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") {
        e.preventDefault();
        const searchInput = document.querySelector(".search-input");
        if (searchInput) searchInput.focus();
      } else if (e.key === "Escape") {
        setSelectedCandidate(null);
        setIsAddCandidateOpen(false);
        setIsBillingOpen(false);
        setIsAuthOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const currentPlan = window.PRICING_PLANS.find((p) => p.id === currentPlanId) || window.PRICING_PLANS[1];

  // Theme Toggle
  const handleToggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  // Candidate Actions
  const handleAddCandidate = (newCandidate) => {
    setCandidates((prev) => [newCandidate, ...prev]);
    addToast("Candidate Added", `${newCandidate.name} was successfully added to Applied stage.`, "success");
  };

  const handleUpdateStage = (candidateId, newStage) => {
    setCandidates((prev) =>
      prev.map((c) => (c.id === candidateId ? { ...c, stage: newStage } : c))
    );
    if (selectedCandidate && selectedCandidate.id === candidateId) {
      setSelectedCandidate((prev) => ({ ...prev, stage: newStage }));
    }
    const stageCapitalized = newStage.charAt(0).toUpperCase() + newStage.slice(1);
    addToast("Stage Updated", `Candidate moved to ${stageCapitalized} stage.`, "info");
  };

  const handleMoveCandidateStage = (candidateId, newStage) => {
    handleUpdateStage(candidateId, newStage);
  };

  const handleAddNote = (candidateId, noteObj) => {
    setCandidates((prev) =>
      prev.map((c) => {
        if (c.id === candidateId) {
          const updatedNotes = c.notes ? [noteObj, ...c.notes] : [noteObj];
          return { ...c, notes: updatedNotes };
        }
        return c;
      })
    );
    if (selectedCandidate && selectedCandidate.id === candidateId) {
      setSelectedCandidate((prev) => ({
        ...prev,
        notes: prev.notes ? [noteObj, ...prev.notes] : [noteObj]
      }));
    }
    addToast("Note Logged", "Hiring feedback saved to candidate file.", "success");
  };

  // Plan Selection (Stripe Upgrade)
  const handleSelectPlan = (planId) => {
    setCurrentPlanId(planId);
    const newPlan = window.PRICING_PLANS.find((p) => p.id === planId);
    addToast("Subscription Activated", `You are now on the ${newPlan.name} Plan!`, "success");
  };

  // User Persona Switcher
  const handleLogin = (user) => {
    setCurrentUser(user);
    if (user.planId) {
      setCurrentPlanId(user.planId);
    }
    addToast("Session Switched", `Welcome back, ${user.name}!`, "info");
  };

  const handleLogout = () => {
    const guestUser = {
      id: "user-guest",
      name: "Guest Recruiter",
      role: "Guest User",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
      planId: "plan_free",
      email: "guest@talentpulse.io"
    };
    setCurrentUser(guestUser);
    setCurrentPlanId("plan_free");
    addToast("Logged Out", "Signed out of session. Switched to Guest role.", "warning");
  };

  // Real CSV Export Generator
  const handleExportCSV = () => {
    if (!candidates || candidates.length === 0) {
      addToast("Export Failed", "No candidates to export.", "warning");
      return;
    }

    const headers = ["ID", "Name", "Role", "Department", "Stage", "Match Score (%)", "Experience", "Salary Expectation", "Email", "Phone", "Location", "Skills"];
    const rows = candidates.map((c) => [
      c.id,
      `"${c.name}"`,
      `"${c.role}"`,
      `"${c.department}"`,
      `"${c.stage}"`,
      c.matchScore,
      `"${c.experience}"`,
      `"${c.salaryExpectation}"`,
      `"${c.email}"`,
      `"${c.phone}"`,
      `"${c.location}"`,
      `"${c.skills.join(", ")}"`
    ]);

    const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `talentpulse_candidates_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    addToast("Export Complete", "Candidate pipeline downloaded as CSV file.", "success");
  };

  return (
    <div className="app-layout">
      {/* Toast Notification Container */}
      <ToastContainer toasts={toasts} onDismiss={removeToast} />

      {/* Sidebar Navigation */}
      <Sidebar
        activeNav={activeNav}
        onSelectNav={(nav) => {
          setActiveNav(nav);
          setMobileSidebarOpen(false);
        }}
        candidatesCount={candidates.length}
        currentPlan={currentPlan}
        onOpenBilling={() => setIsBillingOpen(true)}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      {/* Main App Canvas */}
      <div className="app-main">
        {/* Top Navbar */}
        <Navbar
          currentTheme={theme}
          onToggleTheme={handleToggleTheme}
          currentUser={currentUser}
          currentPlan={currentPlan}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenBilling={() => setIsBillingOpen(true)}
          onOpenAuth={() => setIsAuthOpen(true)}
          onToggleMobileSidebar={() => setMobileSidebarOpen(!mobileSidebarOpen)}
        />

        {/* Dynamic Main Body Content */}
        <main className="dashboard-content">
          {activeNav === "pipeline" && (
            <>
              <Metrics
                candidates={candidates}
                onOpenAddCandidate={() => setIsAddCandidateOpen(true)}
                onExportCSV={handleExportCSV}
              />

              <Pipeline
                candidates={candidates}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                departmentFilter={departmentFilter}
                onDepartmentChange={setDepartmentFilter}
                stageFilter={stageFilter}
                onStageChange={setStageFilter}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
                onSelectCandidate={setSelectedCandidate}
                onMoveCandidateStage={handleMoveCandidateStage}
              />
            </>
          )}

          {activeNav === "interviews" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div className="content-header">
                <div className="header-title-area">
                  <h1>Scheduled Interview Sessions</h1>
                  <div className="header-subtitle">Upcoming technical screens, panel debriefs, and executive reviews.</div>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "16px" }}>
                {[
                  { name: "Sarah Jenkins", role: "Staff Frontend Engineer", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80", type: "Executive Fit", time: "Today, 2:00 PM EST", interviewer: "Jordan Taylor" },
                  { name: "Amara Okafor", role: "Senior Full-Stack Engineer", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80", type: "Technical Screen", time: "Tomorrow, 11:00 AM EST", interviewer: "Victor Doe" },
                  { name: "Elena Rostova", role: "Engineering Manager", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80", type: "Cross-Functional Panel", time: "Nov 11, 3:30 PM EST", interviewer: "Leadership Committee" },
                  { name: "Maya Patel", role: "QA Automation Lead", avatar: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=80", type: "Live Coding Screen", time: "Nov 12, 1:00 PM EST", interviewer: "Victor Doe" }
                ].map((item, idx) => (
                  <div key={idx} className="glass-panel" style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "14px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <img src={item.avatar} alt={item.name} style={{ width: "48px", height: "48px", borderRadius: "999px", objectFit: "cover" }} />
                      <div>
                        <div style={{ fontWeight: 700, fontSize: "1rem" }}>{item.name}</div>
                        <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{item.role}</div>
                      </div>
                    </div>
                    <div style={{ padding: "10px", backgroundColor: "var(--bg-subtle)", borderRadius: "var(--radius-md)", fontSize: "0.85rem" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                        <span style={{ color: "var(--text-muted)" }}>Session:</span>
                        <span style={{ fontWeight: 600 }}>{item.type}</span>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                        <span style={{ color: "var(--text-muted)" }}>Time:</span>
                        <span style={{ color: "var(--primary)", fontWeight: 600 }}>{item.time}</span>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <span style={{ color: "var(--text-muted)" }}>Lead Interviewer:</span>
                        <span>{item.interviewer}</span>
                      </div>
                    </div>
                    <button className="btn btn-primary btn-sm" onClick={() => addToast("Meeting Link", "Google Meet room opened in new tab.", "info")}>
                      Join Video Room
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeNav === "analytics" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div className="content-header">
                <div className="header-title-area">
                  <h1>Hiring Velocity & Analytics</h1>
                  <div className="header-subtitle">Insights into recruiting throughput, pipeline conversion rates, and sourcing channels.</div>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "18px" }}>
                <div className="glass-panel" style={{ padding: "22px" }}>
                  <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", textTransform: "uppercase", fontWeight: 700 }}>Pass-Through Rate</div>
                  <div style={{ fontSize: "2rem", fontWeight: 800, margin: "10px 0" }}>68.4%</div>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>Candidates advancing from initial screen to tech panel.</p>
                </div>
                <div className="glass-panel" style={{ padding: "22px" }}>
                  <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", textTransform: "uppercase", fontWeight: 700 }}>Average Cost Per Hire</div>
                  <div style={{ fontSize: "2rem", fontWeight: 800, margin: "10px 0", color: "var(--accent-emerald)" }}>$3,420</div>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>42% lower than external recruiter agency benchmark.</p>
                </div>
                <div className="glass-panel" style={{ padding: "22px" }}>
                  <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", textTransform: "uppercase", fontWeight: 700 }}>Top Sourcing Channel</div>
                  <div style={{ fontSize: "2rem", fontWeight: 800, margin: "10px 0", color: "var(--primary)" }}>LinkedIn & GitHub</div>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>58% of hired engineering candidates sourced organically.</p>
                </div>
              </div>
            </div>
          )}

          {activeNav === "team" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div className="content-header">
                <div className="header-title-area">
                  <h1>Hiring Committee & Reviewers</h1>
                  <div className="header-subtitle">Real hiring leads evaluating technical candidates across teams.</div>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "18px" }}>
                {[
                  { name: "Victor Doe", role: "Lead Technical Recruiter", avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80", reviews: 42, rating: "4.9/5" },
                  { name: "Jordan Taylor", role: "VP of Engineering", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80", reviews: 29, rating: "5.0/5" },
                  { name: "Elena Rostova", role: "Engineering Manager", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80", reviews: 36, rating: "4.8/5" },
                  { name: "Marcus Vance", role: "Platform Architect", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80", reviews: 19, rating: "4.9/5" }
                ].map((member, idx) => (
                  <div key={idx} className="glass-panel" style={{ padding: "20px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}>
                    <img src={member.avatar} alt={member.name} style={{ width: "70px", height: "70px", borderRadius: "999px", objectFit: "cover", border: "2px solid var(--primary)" }} />
                    <div>
                      <div style={{ fontWeight: 700, fontSize: "1.05rem" }}>{member.name}</div>
                      <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{member.role}</div>
                    </div>
                    <div style={{ width: "100%", padding: "10px", backgroundColor: "var(--bg-subtle)", borderRadius: "var(--radius-md)", display: "flex", justifyContent: "space-around", fontSize: "0.8rem" }}>
                      <div>
                        <div style={{ fontWeight: 700 }}>{member.reviews}</div>
                        <div style={{ color: "var(--text-muted)" }}>Interviews</div>
                      </div>
                      <div>
                        <div style={{ fontWeight: 700, color: "var(--accent-emerald)" }}>{member.rating}</div>
                        <div style={{ color: "var(--text-muted)" }}>Avg Score</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Slide-out Candidate Detail Drawer */}
      <CandidateDrawer
        candidate={selectedCandidate}
        currentUser={currentUser}
        onClose={() => setSelectedCandidate(null)}
        onUpdateStage={handleUpdateStage}
        onAddNote={handleAddNote}
      />

      {/* Add Candidate Modal */}
      <AddCandidateModal
        isOpen={isAddCandidateOpen}
        onClose={() => setIsAddCandidateOpen(false)}
        onAddCandidate={handleAddCandidate}
      />

      {/* Auth / Persona Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        currentUser={currentUser}
        onLogin={handleLogin}
        onLogout={handleLogout}
      />

      {/* Stripe Subscriptions & Billing Modal */}
      <BillingModal
        isOpen={isBillingOpen}
        onClose={() => setIsBillingOpen(false)}
        currentPlan={currentPlan}
        plans={window.PRICING_PLANS || []}
        onSelectPlan={handleSelectPlan}
      />
    </div>
  );
}

// Render the Root Component
const rootElement = document.getElementById("root");
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(<App />);
}
