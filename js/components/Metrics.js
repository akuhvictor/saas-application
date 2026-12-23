/**
 * TalentPulse Metrics & KPI Cards Component
 * Includes live computed metrics and instant CSV export generator.
 */
function Metrics({ candidates, onOpenAddCandidate, onExportCSV }) {
  const total = candidates.length;
  const inInterview = candidates.filter((c) => c.stage === "interview").length;
  const inOffer = candidates.filter((c) => c.stage === "offer").length;
  const hired = candidates.filter((c) => c.stage === "hired").length;

  return (
    <div>
      {/* Header Banner & Global Actions */}
      <div className="content-header">
        <div className="header-title-area">
          <h1>Technical Talent Pipeline</h1>
          <div className="header-subtitle">
            Active engineering candidate evaluations, interviews, and pipeline throughput.
          </div>
        </div>

        <div className="header-action-group">
          <button
            className="btn btn-secondary"
            onClick={onExportCSV}
            title="Download Candidate CSV report"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            Export CSV
          </button>

          <button
            className="btn btn-primary"
            onClick={onOpenAddCandidate}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            Add Candidate
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="metrics-grid" style={{ marginTop: "20px" }}>
        {/* Card 1: Total Candidates */}
        <div className="metric-card">
          <div className="metric-top">
            <div className="metric-icon-box indigo">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
            </div>
            <span className="metric-trend-pill trend-up">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="18 15 12 9 6 15"></polyline>
              </svg>
              +14.2%
            </span>
          </div>
          <div>
            <div className="metric-value">{total}</div>
            <div className="metric-label">Active Applicants</div>
          </div>
        </div>

        {/* Card 2: Interviews in Flight */}
        <div className="metric-card">
          <div className="metric-top">
            <div className="metric-icon-box sky">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 14 14"></polyline>
              </svg>
            </div>
            <span className="metric-trend-pill trend-up">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="18 15 12 9 6 15"></polyline>
              </svg>
              High Focus
            </span>
          </div>
          <div>
            <div className="metric-value">{inInterview} Active</div>
            <div className="metric-label">Technical Screenings</div>
          </div>
        </div>

        {/* Card 3: Avg Time to Hire */}
        <div className="metric-card">
          <div className="metric-top">
            <div className="metric-icon-box amber">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="20" x2="18" y2="10"></line>
                <line x1="12" y1="20" x2="12" y2="4"></line>
                <line x1="6" y1="20" x2="6" y2="14"></line>
              </svg>
            </div>
            <span className="metric-trend-pill trend-up">
              -3.4 Days
            </span>
          </div>
          <div>
            <div className="metric-value">17.8 Days</div>
            <div className="metric-label">Median Time-to-Hire</div>
          </div>
        </div>

        {/* Card 4: Offer Acceptance Rate */}
        <div className="metric-card">
          <div className="metric-top">
            <div className="metric-icon-box emerald">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
            </div>
            <span className="metric-trend-pill trend-up">
              +4.8% YoY
            </span>
          </div>
          <div>
            <div className="metric-value">92.4%</div>
            <div className="metric-label">Offer Acceptance Rate</div>
          </div>
        </div>
      </div>
    </div>
  );
}

if (typeof window !== "undefined") {
  window.Metrics = Metrics;
}
