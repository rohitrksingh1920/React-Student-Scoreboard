function StatsBar({ students }) {
  if (students.length === 0) {
    return (
      <div className="stats-bar">
        <div className="stat-card">
          <span className="stat-label">No data yet</span>
          <span className="stat-value">—</span>
        </div>
      </div>
    );
  }

  const passing = students.filter((s) => s.score >= 40).length;
  const failing = students.length - passing;
  const avg = (
    students.reduce((acc, s) => acc + s.score, 0) / students.length
  ).toFixed(1);
  const highest = Math.max(...students.map((s) => s.score));
  const passRate = ((passing / students.length) * 100).toFixed(0);

  return (
    <div className="stats-bar">
      <div className="stat-card">
        <span className="stat-label">Average Score</span>
        <span className="stat-value">{avg}</span>
      </div>
      <div className="stat-card">
        <span className="stat-label">Highest Score</span>
        <span className="stat-value highlight-gold">{highest}</span>
      </div>
      <div className="stat-card">
        <span className="stat-label">Passing</span>
        <span className="stat-value highlight-green">{passing}</span>
      </div>
      <div className="stat-card">
        <span className="stat-label">Failing</span>
        <span className="stat-value highlight-red">{failing}</span>
      </div>
      <div className="stat-card">
        <span className="stat-label">Pass Rate</span>
        <span className="stat-value">{passRate}%</span>
        <div className="stat-bar-track">
          <div
            className="stat-bar-fill"
            style={{ width: `${passRate}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export default StatsBar;
