import { useState, useCallback } from "react";
import Header from "./components/Header";
import StudentTable from "./components/StudentTable";
import AddStudentForm from "./components/AddStudentForm";
import StatsBar from "./components/StatsBar";
import ErrorBoundary from "./components/ErrorBoundary";

const initialStudents = [
  { id: 1, name: "Rohit Singh", score: 99 },
  { id: 2, name: "Kamal Sahu", score: 92 },
  { id: 3, name: "Priya Nair", score: 34 },
  { id: 4, name: "Piyush Jain", score: 95 },
  { id: 5, name: "Mehak Dagar", score: 81 },
];

function App() {
  const [students, setStudents] = useState(initialStudents);
  const [nextId, setNextId] = useState(6);

  const addStudent = useCallback((name, score) => {
    setStudents((prev) => [
      ...prev,
      { id: nextId, name: name.trim(), score: Number(score) },
    ]);
    setNextId((n) => n + 1);
  }, [nextId]);

  const updateScore = useCallback((id, newScore) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, score: Number(newScore) } : s))
    );
  }, []);

  const removeStudent = useCallback((id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  }, []);

  return (
    <div className="app">
      <div className="bg-grid" aria-hidden="true" />
      <div className="bg-glow glow-1" aria-hidden="true" />
      <div className="bg-glow glow-2" aria-hidden="true" />

      <ErrorBoundary>
        <Header studentCount={students.length} />
      </ErrorBoundary>

      <main className="main-content">
        <ErrorBoundary>
          <StatsBar students={students} />
        </ErrorBoundary>

        <div className="layout-grid">
          <ErrorBoundary>
            <StudentTable
              students={students}
              onUpdateScore={updateScore}
              onRemove={removeStudent}
            />
          </ErrorBoundary>

          <ErrorBoundary>
            <AddStudentForm onAdd={addStudent} students={students} />
          </ErrorBoundary>
        </div>
      </main>
      <hr />
      <footer className="footer">
        <p>
          &copy; 2026 Student Scoreboard App. All rights reserved. Developed by
          ROHIT.
        </p>
      </footer>
    </div>
  );
}

export default App;
