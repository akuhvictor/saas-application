/**
 * TalentPulse Top Navigation Component
 */
function Navbar({
  currentTheme,
  onToggleTheme,
  currentUser,
  currentPlan,
  searchQuery,
  onSearchChange,
  onOpenBilling,
  onOpenAuth,
  onToggleMobileSidebar
}) {
  return (
    <header className="app-navbar">
      <div className="navbar-left">
        <button
          className="mobile-menu-toggle"
          onClick={onToggleMobileSidebar}
          aria-label="Toggle navigation menu"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>

        <div className="navbar-search">
          <span
            className="search-icon-left"
            onClick={() => {
              const el = document.querySelector(".navbar-search .search-input");
              if (el) el.focus();
            }}
            style={{ cursor: "pointer" }}
            title="Search candidates or skills"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </span>
          <input
            type="text"
            className="search-input"
            placeholder="Search candidates or skills..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          {searchQuery ? (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => onSearchChange("")}
              title="Clear search query"
              aria-label="Clear search"
            >
              ×
            </button>
          ) : (
            <span className="search-shortcut-kbd">/</span>
          )}
        </div>
      </div>

      <div className="navbar-right">
        {/* Subscription Plan Badge & Action */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span className={`badge ${currentPlan.id === "plan_pro" ? "badge-primary" : currentPlan.id === "plan_enterprise" ? "badge-emerald" : "badge-amber"}`}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
            <span className="nav-plan-label">{currentPlan.name}</span>
          </span>
          <button
            className="btn btn-secondary btn-sm"
            onClick={onOpenBilling}
            title="Manage Subscriptions with Stripe"
          >
            {currentPlan.id === "plan_free" ? "Upgrade" : "Billing"}
          </button>
        </div>

        {/* Theme Toggle Button */}
        <button
          className="theme-toggle-btn"
          onClick={onToggleTheme}
          aria-label="Toggle theme mode"
          title={`Switch to ${currentTheme === "dark" ? "light" : "dark"} mode`}
        >
          {currentTheme === "dark" ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2">
              <circle cx="12" cy="12" r="5"></circle>
              <line x1="12" y1="1" x2="12" y2="3"></line>
              <line x1="12" y1="21" x2="12" y2="23"></line>
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
              <line x1="1" y1="12" x2="3" y2="12"></line>
              <line x1="21" y1="12" x2="23" y2="12"></line>
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
            </svg>
          )}
        </button>

        {/* User Profile / Persona Pill with Real Human Photo */}
        <button
          className="user-profile-btn"
          onClick={onOpenAuth}
          title="Account & Persona Switcher"
        >
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="user-avatar-img"
          />
          <div style={{ textAlign: "left" }}>
            <span className="user-name-label">{currentUser.name}</span>
            <span className="user-role-label">{currentUser.role}</span>
          </div>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
      </div>
    </header>
  );
}

if (typeof window !== "undefined") {
  window.Navbar = Navbar;
}
