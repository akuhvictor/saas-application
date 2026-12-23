/**
 * TalentPulse Candidate Pipeline Component
 * Supports both interactive Kanban Board and Sortable Table Views.
 */
function Pipeline({
  candidates,
  searchQuery,
  onSearchChange,
  departmentFilter,
  onDepartmentChange,
  stageFilter,
  onStageChange,
  viewMode,
  onViewModeChange,
  onSelectCandidate,
  onMoveCandidateStage
}) {
  const STAGES = [
    { key: "applied", label: "Applied", dotClass: "dot-applied" },
    { key: "screening", label: "Screening", dotClass: "dot-screening" },
    { key: "interview", label: "Interview", dotClass: "dot-interview" },
    { key: "offer", label: "Offer", dotClass: "dot-offer" },
    { key: "hired", label: "Hired", dotClass: "dot-hired" }
  ];

  const DEPARTMENTS = ["All", "Engineering", "Design", "Infrastructure", "Leadership", "Data & AI", "Quality"];

  const trimmedQuery = (searchQuery || "").trim().toLowerCase();
  const isSearching = trimmedQuery.length > 0;

  // Filter candidates based on search, department, and stage
  const filteredCandidates = candidates.filter((c) => {
    const skillsList = Array.isArray(c.skills)
      ? c.skills
      : typeof c.skills === "string"
      ? c.skills.split(",").map((s) => s.trim())
      : [];

    const matchesSearch = !isSearching || (
      (c.name && c.name.toLowerCase().includes(trimmedQuery)) ||
      (c.role && c.role.toLowerCase().includes(trimmedQuery)) ||
      (c.department && c.department.toLowerCase().includes(trimmedQuery)) ||
      (c.location && c.location.toLowerCase().includes(trimmedQuery)) ||
      (c.email && c.email.toLowerCase().includes(trimmedQuery)) ||
      (c.summary && c.summary.toLowerCase().includes(trimmedQuery)) ||
      skillsList.some((s) => s.toLowerCase().includes(trimmedQuery))
    );

    const matchesDept = departmentFilter === "All" || c.department === departmentFilter;
    const matchesStage = isSearching ? true : (stageFilter === "all" || c.stage === stageFilter);

    return matchesSearch && matchesDept && matchesStage;
  });

  const getStageBadgeClass = (stage) => {
    switch (stage) {
      case "applied": return "badge-amber";
      case "screening": return "badge-sky";
      case "interview": return "badge-primary";
      case "offer": return "badge-amber";
      case "hired": return "badge-emerald";
      default: return "badge-primary";
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
      {/* Pipeline Controls Bar */}
      <div className="pipeline-controls">
        <div className="filter-left-group">
          <div className="pipeline-search-bar">
            <span className="pipeline-search-icon">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </span>
            <input
              type="text"
              className="pipeline-search-input"
              placeholder="Search candidate, role, skill (e.g. React)..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
            />
            {searchQuery && (
              <button
                type="button"
                className="pipeline-search-clear-btn"
                onClick={() => onSearchChange("")}
                title="Clear search query"
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </div>

          {/* Department Select */}
          <select
            className="department-select"
            value={departmentFilter}
            onChange={(e) => onDepartmentChange(e.target.value)}
          >
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept === "All" ? "All Departments" : dept}
              </option>
            ))}
          </select>

          {/* Quick Stage Filter Pills */}
          <div className="filter-pills">
            <button
              className={`filter-pill-btn ${stageFilter === "all" ? "active" : ""}`}
              onClick={() => onStageChange("all")}
            >
              All ({filteredCandidates.length})
            </button>
            {STAGES.map((s) => {
              const count = filteredCandidates.filter((c) => c.stage === s.key).length;
              return (
                <button
                  key={s.key}
                  className={`filter-pill-btn ${stageFilter === s.key ? "active" : ""}`}
                  onClick={() => onStageChange(s.key)}
                >
                  {s.label} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* View Toggle (Kanban vs Table) */}
        <div className="view-toggle-group">
          <button
            className={`view-btn ${viewMode === "kanban" ? "active" : ""}`}
            onClick={() => onViewModeChange("kanban")}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="18" rx="1"></rect>
              <rect x="14" y="3" width="7" height="10" rx="1"></rect>
            </svg>
            Board
          </button>
          <button
            className={`view-btn ${viewMode === "table" ? "active" : ""}`}
            onClick={() => onViewModeChange("table")}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="8" y1="6" x2="21" y2="6"></line>
              <line x1="8" y1="12" x2="21" y2="12"></line>
              <line x1="8" y1="18" x2="21" y2="18"></line>
              <line x1="3" y1="6" x2="3.01" y2="6"></line>
              <line x1="3" y1="12" x2="3.01" y2="12"></line>
              <line x1="3" y1="18" x2="3.01" y2="18"></line>
            </svg>
            Table
          </button>
        </div>
      </div>

      {/* Active Search Status Bar */}
      {isSearching && (
        <div className="search-status-bar">
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span>Found <strong>{filteredCandidates.length}</strong> {filteredCandidates.length === 1 ? "candidate" : "candidates"} matching "<strong>{searchQuery}</strong>"</span>
            {departmentFilter !== "All" && <span>in <em>{departmentFilter}</em></span>}
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onSearchChange("")}
            style={{ fontSize: "0.78rem", padding: "4px 10px" }}
          >
            Clear Search
          </button>
        </div>
      )}

      {/* Search Empty State */}
      {isSearching && filteredCandidates.length === 0 ? (
        <div className="search-empty-banner">
          <div className="search-empty-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              <line x1="8" y1="8" x2="14" y2="14"></line>
              <line x1="14" y1="8" x2="8" y2="14"></line>
            </svg>
          </div>
          <div style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--text-primary)" }}>
            No candidates found matching "{searchQuery}"
          </div>
          <p style={{ color: "var(--text-muted)", fontSize: "0.88rem", maxWidth: "480px" }}>
            Try searching for specific skills (such as <em>React</em>, <em>TypeScript</em>, <em>Python</em>, <em>AWS</em>, or <em>Kubernetes</em>), or resetting the department filter.
          </p>
          <div style={{ display: "flex", gap: "10px", marginTop: "4px" }}>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => {
                onSearchChange("");
                onDepartmentChange("All");
              }}
            >
              Reset Search & Filters
            </button>
          </div>
        </div>
      ) : viewMode === "kanban" ? (
        <div className="kanban-board">
          {STAGES.map((stageObj, stageIndex) => {
            const stageCandidates = filteredCandidates.filter((c) => c.stage === stageObj.key);

            return (
              <div key={stageObj.key} className="kanban-column">
                <div className="column-header">
                  <div className="col-header-left">
                    <span className={`col-status-dot ${stageObj.dotClass}`}></span>
                    <span className="column-title">{stageObj.label}</span>
                  </div>
                  <span className="column-badge">{stageCandidates.length}</span>
                </div>

                <div className="column-cards-container">
                  {stageCandidates.length === 0 ? (
                    <div style={{ textAlign: "center", padding: "30px 10px", color: "var(--text-muted)", fontSize: "0.82rem" }}>
                      No candidates in {stageObj.label.toLowerCase()}
                    </div>
                  ) : (
                    stageCandidates.map((cand) => (
                      <div
                        key={cand.id}
                        className="candidate-card"
                        onClick={() => onSelectCandidate(cand)}
                      >
                        <div className="candidate-card-header">
                          <img
                            src={cand.avatar}
                            alt={cand.name}
                            className="candidate-avatar"
                            loading="lazy"
                          />
                          <div className="candidate-info">
                            <div className="candidate-name">{cand.name}</div>
                            <div className="candidate-role">{cand.role}</div>
                          </div>
                          <div className="match-score-badge">
                            ⚡ {cand.matchScore}%
                          </div>
                        </div>

                        <div className="candidate-meta-row">
                          <span>{cand.department}</span>
                          <span>{cand.experience}</span>
                          <span style={{ fontWeight: 600 }}>{cand.salaryExpectation.split(" - ")[0]}</span>
                        </div>

                        <div className="candidate-tags-container">
                          {cand.skills.slice(0, 3).map((skill) => (
                            <span key={skill} className="candidate-tag">{skill}</span>
                          ))}
                          {cand.skills.length > 3 && (
                            <span className="candidate-tag">+{cand.skills.length - 3}</span>
                          )}
                        </div>

                        {/* Quick Stage Transitions */}
                        <div
                          className="candidate-card-actions"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {stageIndex > 0 ? (
                            <button
                              className="stage-move-btn"
                              onClick={() => onMoveCandidateStage(cand.id, STAGES[stageIndex - 1].key)}
                              title={`Move to ${STAGES[stageIndex - 1].label}`}
                            >
                              ← {STAGES[stageIndex - 1].label}
                            </button>
                          ) : (
                            <span></span>
                          )}

                          {stageIndex < STAGES.length - 1 && (
                            <button
                              className="stage-move-btn"
                              onClick={() => onMoveCandidateStage(cand.id, STAGES[stageIndex + 1].key)}
                              title={`Advance to ${STAGES[stageIndex + 1].label}`}
                            >
                              {STAGES[stageIndex + 1].label} →
                            </button>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Table View */
        <div className="table-view-container">
          <table className="candidates-table">
            <thead>
              <tr>
                <th>Candidate</th>
                <th>Role & Department</th>
                <th>AI Match Score</th>
                <th>Stage</th>
                <th>Experience & Salary</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCandidates.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: "center", padding: "40px", color: "var(--text-muted)" }}>
                    No candidates found matching the selected filters.
                  </td>
                </tr>
              ) : (
                filteredCandidates.map((cand) => (
                  <tr key={cand.id} onClick={() => onSelectCandidate(cand)}>
                    <td>
                      <div className="table-candidate-cell">
                        <img src={cand.avatar} alt={cand.name} className="candidate-avatar" style={{ width: "36px", height: "36px" }} />
                        <div>
                          <div className="table-candidate-name">{cand.name}</div>
                          <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{cand.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="table-candidate-name">{cand.role}</div>
                      <div className="table-candidate-role">{cand.department}</div>
                    </td>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <div style={{ flex: 1, width: "70px", height: "6px", backgroundColor: "var(--border-medium)", borderRadius: "999px", overflow: "hidden" }}>
                          <div style={{ width: `${cand.matchScore}%`, height: "100%", background: "linear-gradient(90deg, #6366f1, #10b981)" }}></div>
                        </div>
                        <span style={{ fontWeight: 700, fontSize: "0.8rem" }}>{cand.matchScore}%</span>
                      </div>
                    </td>
                    <td>
                      <span className={`badge ${getStageBadgeClass(cand.stage)}`}>
                        {cand.stage.toUpperCase()}
                      </span>
                    </td>
                    <td>
                      <div style={{ fontSize: "0.82rem" }}>{cand.experience}</div>
                      <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{cand.salaryExpectation}</div>
                    </td>
                    <td>
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectCandidate(cand);
                        }}
                      >
                        Review
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

if (typeof window !== "undefined") {
  window.Pipeline = Pipeline;
}
