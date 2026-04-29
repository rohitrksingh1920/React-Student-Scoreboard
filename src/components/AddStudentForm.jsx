import { useState } from "react";

function AddStudentForm({ onAdd, students }) {
  const [name, setName] = useState("");
  const [score, setScore] = useState("");
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validateName = (val) => {
    if (!val.trim()) return "Name is required.";
    if (val.trim().length < 2) return "Name must be at least 2 characters.";
    if (val.trim().length > 50) return "Name too long (max 50 chars).";
    if (!/^[a-zA-Z\s'.'-]+$/.test(val.trim()))
      return "Name can only contain letters and spaces.";
    const duplicate = students.find(
      (s) => s.name.toLowerCase() === val.trim().toLowerCase()
    );
    if (duplicate) return "A student with this name already exists.";
    return "";
  };

  const validateScore = (val) => {
    if (val === "" || val === undefined) return "Score is required.";
    const num = Number(val);
    if (isNaN(num)) return "Must be a valid number.";
    if (!Number.isInteger(num)) return "Must be a whole number (0–100).";
    if (num < 0) return "Score cannot be negative.";
    if (num > 100) return "Score cannot exceed 100.";
    return "";
  };

  const handleNameChange = (e) => {
    const val = e.target.value;
    setName(val);
    if (submitted) setErrors((prev) => ({ ...prev, name: validateName(val) }));
  };

  const handleScoreChange = (e) => {
    const val = e.target.value;
    setScore(val);
    if (submitted) setErrors((prev) => ({ ...prev, score: validateScore(val) }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
    const nameErr = validateName(name);
    const scoreErr = validateScore(score);
    setErrors({ name: nameErr, score: scoreErr });

    if (nameErr || scoreErr) return;

    onAdd(name, score);
    setName("");
    setScore("");
    setErrors({});
    setSubmitted(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSubmit();
  };

  const previewPassing = score !== "" && !isNaN(Number(score)) && Number(score) >= 40;
  const previewFailing = score !== "" && !isNaN(Number(score)) && Number(score) < 40;
  const showPreview = score !== "" && !isNaN(Number(score));

  return (
    <section className="form-section">
      <div className="section-header">
        <h2 className="section-title">
          <span className="icon-box">➕</span> Add Student
        </h2>
      </div>

      <div className="form-body">
        <div className="form-group">
          <label htmlFor="student-name" className="form-label">
            Full Name
          </label>
          <input
            id="student-name"
            type="text"
            placeholder="e.g. Rohit Singh"
            value={name}
            onChange={handleNameChange}
            onKeyDown={handleKeyDown}
            className={`form-input ${errors.name ? "input-error" : submitted && !errors.name ? "input-success" : ""}`}
            maxLength={60}
            autoComplete="off"
          />
          {errors.name && <p className="field-error">{errors.name}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="student-score" className="form-label">
            Score <span className="label-hint">(0 – 100)</span>
          </label>
          <input
            id="student-score"
            type="number"
            placeholder="e.g. 75"
            value={score}
            onChange={handleScoreChange}
            onKeyDown={handleKeyDown}
            className={`form-input ${errors.score ? "input-error" : submitted && !errors.score ? "input-success" : ""}`}
            min="0"
            max="100"
          />
          {errors.score && <p className="field-error">{errors.score}</p>}
        </div>

        {showPreview && (
          <div className={`score-preview ${previewPassing ? "preview-pass" : "preview-fail"}`}>
            <span>Preview:</span>
            <strong>{Number(score)}/100</strong>
            <span className={`preview-badge ${previewPassing ? "badge-pass" : "badge-fail"}`}>
              {previewPassing ? "✓ Will Pass" : "✗ Will Fail"}
            </span>
          </div>
        )}

        <button className="btn-add" onClick={handleSubmit}>
          <span>Add to Scoreboard</span>
          <span className="btn-arrow">→</span>
        </button>
      </div>

      <div className="form-hint">
        <p>🎓 Pass threshold: <strong>40 marks</strong></p>
        <p>Press <kbd>Enter</kbd> to submit quickly</p>
      </div>
    </section>
  );
}

export default AddStudentForm;
