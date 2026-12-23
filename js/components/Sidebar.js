/**
 * TalentPulse Sidebar Navigation Component
 */
function Sidebar({
  activeNav,
  onSelectNav,
  candidatesCount,
  currentPlan,
  onOpenBilling,
  mobileOpen,
  onCloseMobile
}) {
  const maxCandidates = currentPlan.limits.candidates === "Unlimited" ? 100 : currentPlan.limits.candidates;
  const usagePercent = currentPlan.limits.candidates === "Unlimited" 
    ? Math.min(Math.round((candidatesCount / 50) * 100), 100)
    : Math.min(Math.round((candidatesCount / maxCandidates) * 100), 100);

  return (
    <>
      {mobileOpen && <div className="sidebar-backdrop" onClick={onCloseMobile}></div>}
      <aside className={`app-sidebar ${mobileOpen ? "mobile-open" : ""}`}>
        {/* Brand Header */}
        <div className="sidebar-header">
          <div className="brand-logo-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
            </svg>
          </div>
          <div>
            <span className="brand-text">TalentPulse</span>
            <span className="brand-badge" style={{ marginLeft: "6px" }}>2026 SaaS</span>
          </div>
          <button
            className="sidebar-close-mobile"
            onClick={onCloseMobile}
            aria-label="Close menu"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="sidebar-nav">
          <div className="nav-section-title">Hiring Workspace</div>

          <a
            href="#pipeline"
            className={`nav-item ${activeNav === "pipeline" ? "active" : ""}`}
            onClick={(e) => { e.preventDefault(); onSelectNav("pipeline"); }}
          >
            <div className="nav-item-left">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="7" height="7"></rect>
                <rect x="14" y="3" width="7" height="7"></rect>
                <rect x="14" y="14" width="7" height="7"></rect>
                <rect x="3" y="14" width="7" height="7"></rect>
              </svg>
              <span>Candidates Pipeline</span>
            </div>
            <span className="nav-counter">{candidatesCount}</span>
          </a>

          <a
            href="#interviews"
            className={`nav-item ${activeNav === "interviews" ? "active" : ""}`}
            onClick={(e) => { e.preventDefault(); onSelectNav("interviews"); }}
          >
            <div className="nav-item-left">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
              <span>Interview Schedule</span>
            </div>
            <span className="nav-counter">4</span>
          </a>

          <a
            href="#analytics"
            className={`nav-item ${activeNav === "analytics" ? "active" : ""}`}
            onClick={(e) => { e.preventDefault(); onSelectNav("analytics"); }}
          >
            <div className="nav-item-left">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="20" x2="18" y2="10"></line>
                <line x1="12" y1="20" x2="12" y2="4"></line>
                <line x1="6" y1="20" x2="6" y2="14"></line>
              </svg>
              <span>Talent Analytics</span>
            </div>
          </a>

          <div className="nav-section-title">Finance & Account</div>

          <a
            href="#billing"
            className={`nav-item ${activeNav === "billing" ? "active" : ""}`}
            onClick={(e) => { e.preventDefault(); onOpenBilling(); }}
          >
            <div className="nav-item-left">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
                <line x1="1" y1="10" x2="23" y2="10"></line>
              </svg>
              <span>Stripe Subscriptions</span>
            </div>
            <span className="badge badge-primary" style={{ fontSize: "0.65rem" }}>Stripe</span>
          </a>

          <a
            href="#team"
            className={`nav-item ${activeNav === "team" ? "active" : ""}`}
            onClick={(e) => { e.preventDefault(); onSelectNav("team"); }}
          >
            <div className="nav-item-left">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
              <span>Hiring Team</span>
            </div>
            <span className="nav-counter">6</span>
          </a>
        </nav>

        {/* Subscription Plan Progress Widget */}
        <div className="sidebar-subscription-box">
          <div className="sub-box-header">
            <span className="sub-plan-name">{currentPlan.name} Plan</span>
            <span className="badge badge-emerald" style={{ fontSize: "0.65rem" }}>Active</span>
          </div>

          <div className="sub-progress-bar">
            <div className="sub-progress-fill" style={{ width: `${usagePercent}%` }}></div>
          </div>

          <div className="sub-usage-text">
            {candidatesCount} of {currentPlan.limits.candidates} active candidates
          </div>

          <button
            className="btn btn-primary btn-sm"
            style={{ width: "100%", marginTop: "4px" }}
            onClick={onOpenBilling}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
            Manage Subscription
          </button>
        </div>
      </aside>
    </>
  );
}

if (typeof window !== "undefined") {
  window.Sidebar = Sidebar;
}
