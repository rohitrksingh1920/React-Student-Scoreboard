import { useState } from "react";

function StudentRow({ student, index, onUpdateScore, onRemove }) {
  const [editScore, setEditScore] = useState(String(student.score));
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");

  const isPassing = student.score >= 40;

  const validate = (val) => {
    const num = Number(val);
    if (val === "" || val === null) return "Score is required.";
    if (isNaN(num)) return "Must be a number.";
    if (!Number.isInteger(num)) return "Must be a whole number.";
    if (num < 0) return "Score cannot be negative.";
    if (num > 100) return "Score cannot exceed 100.";
    return "";
  };

  const handleChange = (e) => {
    setEditScore(e.target.value);
    setError(validate(e.target.value));
  };

  const handleSave = () => {
    const err = validate(editScore);
    if (err) {
      setError(err);
      return;
    }
    onUpdateScore(student.id, editScore);
    setEditing(false);
    setError("");
  };

  const handleCancel = () => {
    setEditScore(String(student.score));
    setEditing(false);
    setError("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") handleCancel();
  };

  const getScoreClass = () => {
    if (student.score >= 75) return "score-excellent";
    if (student.score >= 40) return "score-pass";
    return "score-fail";
  };

  return (
    <tr className={`student-row ${isPassing ? "row-pass" : "row-fail"}`}>
      <td className="col-index">
        <span className="rank-badge">{index}</span>
      </td>

      <td className="col-name">
        <div className="student-name-cell">
          <div className="avatar">{student.name.charAt(0).toUpperCase()}</div>
          <span>{student.name}</span>
        </div>
      </td>

      <td className="col-score">
        <span className={`score-chip ${getScoreClass()}`}>
          {student.score}
        </span>
      </td>

      <td className="col-status">
        <span className={`status-badge ${isPassing ? "badge-pass" : "badge-fail"}`}>
          {isPassing ? "✓ Pass" : "✗ Fail"}
        </span>
      </td>

      <td className="col-update">
        {editing ? (
          <div className="inline-edit">
            <input
              type="number"
              value={editScore}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              className={`edit-input ${error ? "input-error" : ""}`}
              min="0"
              max="100"
              autoFocus
              aria-label={`Update score for ${student.name}`}
            />
            {error && <div className="inline-error">{error}</div>}
            <div className="edit-actions">
              <button
                className="btn-save"
                onClick={handleSave}
                disabled={!!error}
                title="Save"
              >
                ✓
              </button>
              <button className="btn-cancel" onClick={handleCancel} title="Cancel">
                ✕
              </button>
            </div>
          </div>
        ) : (
          <button
            className="btn-edit"
            onClick={() => setEditing(true)}
            aria-label={`Edit score for ${student.name}`}
          >
            ✏️ Edit
          </button>
        )}
      </td>

      <td className="col-action">
        <button
          className="btn-remove"
          onClick={() => onRemove(student.id)}
          aria-label={`Remove ${student.name}`}
          title="Remove student"
        >
          🗑
        </button>
      </td>
    </tr>
  );
}

export default StudentRow;
