function Header({ studentCount }) {
  return (
    <header className="header">
      <div className="header-inner">
        <h1 className="header-title">
          <span className="title-word">Student</span>
          <span className="title-word accent">Scoreboard</span>
        </h1>
        <p className="header-sub">
          Real-time score tracking &amp; management system
        </p>
        <div className="header-pill">
          <span className="pulse-dot" />
          {studentCount} student{studentCount !== 1 ? "s" : ""} enrolled
        </div>
      </div>
    </header>
  );
}

export default Header;
