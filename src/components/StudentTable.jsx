import StudentRow from "./StudentRow";

function StudentTable({ students, onUpdateScore, onRemove }) {
  return (
    <section className="table-section">
      <div className="section-header">
        <h2 className="section-title">
          <span className="icon-box">📋</span> Student Records
        </h2>
        <span className="section-count">{students.length} entries</span>
      </div>

      {students.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🎓</div>
          <p>No students yet. Add one using the form!</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="score-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Student Name</th>
                <th>Score</th>
                <th>Status</th>
                <th>Update</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student, index) => (
                <StudentRow
                  key={student.id}
                  student={student}
                  index={index + 1}
                  onUpdateScore={onUpdateScore}
                  onRemove={onRemove}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default StudentTable;
