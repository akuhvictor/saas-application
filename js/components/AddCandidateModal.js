/**
 * TalentPulse Add New Candidate Modal
 * Includes curated real human photography options from Unsplash.
 */
function AddCandidateModal({ isOpen, onClose, onAddCandidate }) {
  const PRESET_AVATARS = [
    { label: "Avatar 1 (Woman)", url: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80" },
    { label: "Avatar 2 (Man)", url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80" },
    { label: "Avatar 3 (Woman)", url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" },
    { label: "Avatar 4 (Man)", url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80" }
  ];

  const [formData, setFormData] = React.useState({
    name: "",
    role: "",
    department: "Engineering",
    experience: "4+ years",
    location: "Remote",
    salaryExpectation: "$130,000 - $150,000",
    email: "",
    phone: "+1 (555) 019-2834",
    skills: "React, TypeScript, CSS",
    summary: "",
    avatar: PRESET_AVATARS[0].url
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.role.trim() || !formData.email.trim()) {
      alert("Please fill in candidate name, role, and email.");
      return;
    }

    const newCandidate = {
      id: `cand-${Date.now()}`,
      name: formData.name.trim(),
      role: formData.role.trim(),
      department: formData.department,
      experience: formData.experience,
      location: formData.location,
      salaryExpectation: formData.salaryExpectation,
      email: formData.email.trim(),
      phone: formData.phone,
      skills: formData.skills.split(",").map((s) => s.trim()).filter(Boolean),
      summary: formData.summary.trim() || "Experienced technical specialist with demonstrated impact in previous roles.",
      avatar: formData.avatar,
      stage: "applied",
      matchScore: Math.floor(Math.random() * 11) + 89, // 89% - 99%
      appliedDate: "Just now",
      notes: [],
      interviews: []
    };

    onAddCandidate(newCandidate);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">Add Candidate to Pipeline</div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {/* Real Human Avatar Picker */}
            <div>
              <label className="input-label">Select Candidate Profile Photo (Real Human Photography)</label>
              <div style={{ display: "flex", gap: "12px", marginTop: "8px" }}>
                {PRESET_AVATARS.map((item, idx) => (
                  <img
                    key={idx}
                    src={item.url}
                    alt={item.label}
                    onClick={() => setFormData({ ...formData, avatar: item.url })}
                    style={{
                      width: "52px",
                      height: "52px",
                      borderRadius: "9999px",
                      objectFit: "cover",
                      cursor: "pointer",
                      border: formData.avatar === item.url ? "3px solid var(--primary)" : "2px solid transparent",
                      boxShadow: formData.avatar === item.url ? "var(--shadow-glow)" : "none",
                      transition: "all 150ms ease"
                    }}
                  />
                ))}
              </div>
            </div>

            <div className="form-grid-2">
              <div className="input-group">
                <label className="input-label">Full Name *</label>
                <input
                  type="text"
                  className="form-input"
                  required
                  placeholder="e.g. Maya Lin"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="input-group">
                <label className="input-label">Target Role *</label>
                <input
                  type="text"
                  className="form-input"
                  required
                  placeholder="e.g. Senior Frontend Engineer"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                />
              </div>
            </div>

            <div className="form-grid-2">
              <div className="input-group">
                <label className="input-label">Department</label>
                <select
                  className="form-input"
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                >
                  <option value="Engineering">Engineering</option>
                  <option value="Design">Design</option>
                  <option value="Infrastructure">Infrastructure</option>
                  <option value="Leadership">Leadership</option>
                  <option value="Data & AI">Data & AI</option>
                  <option value="Quality">Quality</option>
                </select>
              </div>

              <div className="input-group">
                <label className="input-label">Work Experience</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. 5 years"
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                />
              </div>
            </div>

            <div className="form-grid-2">
              <div className="input-group">
                <label className="input-label">Email Address *</label>
                <input
                  type="email"
                  className="form-input"
                  required
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div className="input-group">
                <label className="input-label">Location</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. New York, NY (Remote)"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                />
              </div>
            </div>

            <div className="input-group">
              <label className="input-label">Skills (comma separated)</label>
              <input
                type="text"
                className="form-input"
                placeholder="React, TypeScript, GraphQL, CSS"
                value={formData.skills}
                onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
              />
            </div>

            <div className="input-group" style={{ marginBottom: 0 }}>
              <label className="input-label">Brief Background / Summary</label>
              <textarea
                className="form-input"
                rows="2"
                placeholder="Key accomplishments and career focus..."
                value={formData.summary}
                onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
              ></textarea>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Add Candidate
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

if (typeof window !== "undefined") {
  window.AddCandidateModal = AddCandidateModal;
}
