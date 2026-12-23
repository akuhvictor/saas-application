/**
 * TalentPulse Candidate Slide-out Detail Drawer
 * Provides deep-dive review, stage transitions, and recruiter note logging.
 */
function CandidateDrawer({
  candidate,
  onClose,
  onUpdateStage,
  onAddNote,
  currentUser
}) {
  const [newNoteText, setNewNoteText] = React.useState("");

  if (!candidate) return null;

  const handleNoteSubmit = (e) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;

    onAddNote(candidate.id, {
      author: currentUser.name,
      date: "Just now",
      text: newNoteText.trim()
    });

    setNewNoteText("");
  };

  return (
    <div className="drawer-overlay" onClick={onClose}>
      <div className="candidate-drawer" onClick={(e) => e.stopPropagation()}>
        {/* Hero Header */}
        <div className="drawer-hero-header">
          <button
            onClick={onClose}
            className="modal-close-btn"
            style={{ position: "absolute", top: "18px", right: "18px" }}
            aria-label="Close drawer"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>

          <div className="drawer-avatar-row">
            <img
              src={candidate.avatar}
              alt={candidate.name}
              className="drawer-avatar-lg"
            />
            <div className="drawer-title-col">
              <h2 className="drawer-name">{candidate.name}</h2>
              <div className="drawer-role">{candidate.role}</div>
              <div style={{ marginTop: "6px", display: "flex", gap: "8px", alignItems: "center" }}>
                <span className="badge badge-primary">{candidate.department}</span>
                <span className="match-score-badge">⚡ {candidate.matchScore}% Match Score</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stage Mover Selector */}
        <div className="drawer-section" style={{ backgroundColor: "var(--bg-subtle)" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "10px" }}>
            <span style={{ fontWeight: 600, fontSize: "0.85rem" }}>Current Hiring Stage:</span>
            <select
              className="form-input"
              style={{ width: "auto", padding: "6px 12px", fontSize: "0.85rem", fontWeight: 600 }}
              value={candidate.stage}
              onChange={(e) => onUpdateStage(candidate.id, e.target.value)}
            >
              <option value="applied">Applied</option>
              <option value="screening">Screening</option>
              <option value="interview">Interview</option>
              <option value="offer">Offer</option>
              <option value="hired">Hired</option>
            </select>
          </div>
        </div>

        {/* Contact & Compensation Details */}
        <div className="drawer-section">
          <div className="drawer-section-title">Candidate Details</div>
          <div className="form-grid-2" style={{ fontSize: "0.85rem" }}>
            <div>
              <div style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>Email Address</div>
              <div style={{ fontWeight: 600 }}>{candidate.email}</div>
            </div>
            <div>
              <div style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>Phone Number</div>
              <div style={{ fontWeight: 600 }}>{candidate.phone}</div>
            </div>
            <div>
              <div style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>Experience</div>
              <div style={{ fontWeight: 600 }}>{candidate.experience}</div>
            </div>
            <div>
              <div style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>Location</div>
              <div style={{ fontWeight: 600 }}>{candidate.location}</div>
            </div>
            <div style={{ gridColumn: "span 2" }}>
              <div style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>Salary Expectation</div>
              <div style={{ fontWeight: 600, color: "var(--accent-emerald)" }}>{candidate.salaryExpectation}</div>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="drawer-section">
          <div className="drawer-section-title">Professional Summary</div>
          <p style={{ fontSize: "0.88rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
            {candidate.summary}
          </p>

          <div style={{ marginTop: "10px" }}>
            <div style={{ color: "var(--text-muted)", fontSize: "0.75rem", marginBottom: "6px" }}>Technical Skills</div>
            <div className="candidate-tags-container">
              {candidate.skills.map((skill) => (
                <span key={skill} className="candidate-tag" style={{ fontSize: "0.8rem", padding: "4px 8px" }}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Recruiter Notes Section */}
        <div className="drawer-section" style={{ flex: 1 }}>
          <div className="drawer-section-title">Hiring Team Notes ({candidate.notes ? candidate.notes.length : 0})</div>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "4px" }}>
            {candidate.notes && candidate.notes.length > 0 ? (
              candidate.notes.map((note, idx) => (
                <div key={idx} style={{ padding: "10px", backgroundColor: "var(--bg-subtle)", borderRadius: "var(--radius-md)", border: "1px solid var(--border-subtle)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: "4px" }}>
                    <span style={{ fontWeight: 600, color: "var(--text-primary)" }}>{note.author}</span>
                    <span>{note.date}</span>
                  </div>
                  <div style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>{note.text}</div>
                </div>
              ))
            ) : (
              <div style={{ fontSize: "0.82rem", color: "var(--text-muted)", fontStyle: "italic" }}>
                No notes logged yet. Be the first to add feedback!
              </div>
            )}
          </div>

          {/* Add Note Form */}
          <form onSubmit={handleNoteSubmit} style={{ marginTop: "14px" }}>
            <textarea
              className="form-input"
              rows="3"
              placeholder={`Add notes on ${candidate.name}...`}
              value={newNoteText}
              onChange={(e) => setNewNoteText(e.target.value)}
              style={{ resize: "vertical" }}
            ></textarea>
            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "8px" }}>
              <button type="submit" className="btn btn-primary btn-sm">
                Add Note
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

if (typeof window !== "undefined") {
  window.CandidateDrawer = CandidateDrawer;
}
