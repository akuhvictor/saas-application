/**
 * TalentPulse Authentication & Persona Switcher Modal
 */
function AuthModal({ isOpen, onClose, currentUser, onLogin, onLogout }) {
  const [tab, setTab] = React.useState("signin");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);

  const DEMO_PERSONAS = [
    {
      id: "user-victor",
      name: "Victor Doe",
      role: "Lead Technical Recruiter",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
      planId: "plan_pro",
      badge: "Pro Plan Member"
    },
    {
      id: "user-jordan",
      name: "Jordan Taylor",
      role: "VP of Engineering & Hiring Lead",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
      planId: "plan_enterprise",
      badge: "Enterprise Admin"
    },
    {
      id: "user-guest",
      name: "Guest Recruiter",
      role: "Trial Hiring Specialist",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
      planId: "plan_free",
      badge: "Free Starter Tier"
    }
  ];

  if (!isOpen) return null;

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      alert("Please enter both email and password.");
      return;
    }

    const customUser = {
      id: `user-${Date.now()}`,
      name: email.split("@")[0].replace(".", " ").replace(/\b\w/g, (l) => l.toUpperCase()),
      role: tab === "signin" ? "Recruiting Specialist" : "New Talent Lead",
      email: email.trim(),
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
      planId: "plan_pro"
    };

    onLogin(customUser);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <div className="modal-title">TalentPulse Authentication</div>
            <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
              Current User: <strong>{currentUser.name}</strong> ({currentUser.role})
            </div>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div className="modal-body">
          {/* Quick Demo Personas - Perfect for Hiring Managers reviewing the portfolio */}
          <div>
            <div style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
              <span>⚡ 1-Click Demo Personas (Instant Login)</span>
            </div>
            <div className="demo-personas-box">
              {DEMO_PERSONAS.map((persona) => (
                <div
                  key={persona.id}
                  className="demo-persona-card"
                  onClick={() => {
                    onLogin(persona);
                    onClose();
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <img
                      src={persona.avatar}
                      alt={persona.name}
                      style={{ width: "38px", height: "38px", borderRadius: "999px", objectFit: "cover" }}
                    />
                    <div>
                      <div style={{ fontWeight: 600, fontSize: "0.85rem" }}>{persona.name}</div>
                      <div style={{ fontSize: "0.74rem", color: "var(--text-muted)" }}>{persona.role}</div>
                    </div>
                  </div>
                  <span className={`badge ${persona.planId === "plan_pro" ? "badge-primary" : persona.planId === "plan_enterprise" ? "badge-emerald" : "badge-amber"}`} style={{ fontSize: "0.7rem" }}>
                    {persona.badge}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "12px", margin: "4px 0" }}>
            <div style={{ flex: 1, height: "1px", backgroundColor: "var(--border-subtle)" }}></div>
            <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase" }}>Or Sign In With Email</span>
            <div style={{ flex: 1, height: "1px", backgroundColor: "var(--border-subtle)" }}></div>
          </div>

          {/* Form Tabs */}
          <div className="auth-tabs">
            <button
              className={`auth-tab-btn ${tab === "signin" ? "active" : ""}`}
              onClick={() => setTab("signin")}
            >
              Sign In
            </button>
            <button
              className={`auth-tab-btn ${tab === "signup" ? "active" : ""}`}
              onClick={() => setTab("signup")}
            >
              Create Account
            </button>
          </div>

          <form onSubmit={handleCustomSubmit}>
            <div className="input-group">
              <label className="input-label">Work Email</label>
              <input
                type="email"
                className="form-input"
                placeholder="recruiter@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="input-group">
              <label className="input-label">Password</label>
              <div style={{ position: "relative" }}>
                <input
                  type={showPassword ? "text" : "password"}
                  className="form-input"
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)", fontSize: "0.75rem" }}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: "100%", marginTop: "8px" }}>
              {tab === "signin" ? "Sign In to TalentPulse" : "Create Free Account"}
            </button>
          </form>
        </div>

        <div className="modal-footer" style={{ justifyContent: "space-between" }}>
          <button
            type="button"
            className="btn btn-subtle btn-sm"
            onClick={() => {
              onLogout();
              onClose();
            }}
          >
            Log Out Current Session
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

if (typeof window !== "undefined") {
  window.AuthModal = AuthModal;
}
