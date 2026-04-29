# 🎓 Student Scoreboard — Lab Assignment 3

> **Course:** Web Dev II (Advanced JS & React)
> **Unit:** Unit-3 | **Marks:** 2.5 | **Mode:** 100% In-Class (Lab Practicals)

A React application that displays and manages student scores using a component-based architecture. Built with Vite, functional components, `useState`, props, error boundaries, and pure CSS — no Tailwind.

---

## 📁 Project Structure

```
StudentScoreboard/
│
├── index.html                  # HTML entry point (Vite root)
├── vite.config.js              # Vite + React plugin config
├── package.json                # Dependencies & npm scripts
├── README.md                   # You are here
│
└── src/
    ├── main.jsx                # React DOM root — mounts <App />
    ├── App.jsx                 # Root component — holds all state
    ├── App.css                 # Global styles (pure CSS, no Tailwind)
    │
    └── components/
        ├── Header.jsx          # App title, badge, live student count
        ├── StatsBar.jsx        # Summary cards (avg, highest, pass/fail rate)
        ├── StudentTable.jsx    # Table shell + empty state
        ├── StudentRow.jsx      # Individual student row with inline edit
        ├── AddStudentForm.jsx  # Controlled form to add new students
        └── ErrorBoundary.jsx   # Class-based error boundary with reset
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm v9 or higher

### Installation & Run

```bash
# 1. Navigate into the project folder
cd StudentScoreboard

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be live at **http://localhost:5173**

### Build for Production

```bash
npm run build
# Output goes to /dist folder

npm run preview
# Locally preview the production build
```

---

## 🧩 Component Breakdown

### `App.jsx`
The **root component** and single source of truth.

- Holds the `students` array in `useState`
- Defines `addStudent`, `updateScore`, `removeStudent` handlers
- Passes data and callbacks down as **props**
- Wraps every section in `<ErrorBoundary>`

```
App
 ├── Header          (props: studentCount)
 ├── StatsBar        (props: students)
 └── layout-grid
      ├── StudentTable    (props: students, onUpdateScore, onRemove)
      │    └── StudentRow × N  (props: student, index, onUpdateScore, onRemove)
      └── AddStudentForm  (props: onAdd, students)
```

---

### `Header.jsx`
Displays the application title, course badge, and a live-updating student count pill.

**Props received:** `studentCount` (number)

---

### `StatsBar.jsx`
Renders 5 summary stat cards computed from the students array:

| Card | Logic |
|---|---|
| Average Score | Sum of all scores ÷ total students |
| Highest Score | `Math.max(...scores)` |
| Passing | Students with score ≥ 40 |
| Failing | Students with score < 40 |
| Pass Rate | (passing / total) × 100, animated bar |

**Props received:** `students` (array)

---

### `StudentTable.jsx`
Shell component for the table. Renders column headers and maps `students` array into `<StudentRow>` components. Shows an empty state when the array is empty.

**Props received:** `students`, `onUpdateScore`, `onRemove`

---

### `StudentRow.jsx`
Reusable row component representing one student. Manages its own local edit state.

**Features:**
- Displays avatar (initial letter), name, score chip, pass/fail badge
- **Edit mode** — toggled per row with an Edit button
- Inline score input with real-time validation
- Save (Enter) / Cancel (Escape) keyboard support
- Score chip color: blue ≥ 75 · green ≥ 40 · red < 40
- Row left-border accent: green for pass, red for fail

**Props received:** `student`, `index`, `onUpdateScore`, `onRemove`

**Local state:** `editScore`, `editing`, `error`

---

### `AddStudentForm.jsx`
Controlled form for adding new students.

**Features:**
- Live score preview badge (pass/fail) as user types
- Full validation on submit; field-level errors on re-type after first submit
- Clears itself after successful submission

**Props received:** `onAdd`, `students` (for duplicate name check)

**Local state:** `name`, `score`, `errors`, `submitted`

---

### `ErrorBoundary.jsx`
Class component that catches runtime errors in any child subtree.

- Uses `getDerivedStateFromError` to set error state
- Logs details via `componentDidCatch`
- Renders a fallback UI with a **Try Again** reset button

Wraps: `Header`, `StatsBar`, `StudentTable`, `AddStudentForm`

---

## ✅ Validation Rules

### Add Student Form

| Field | Rules |
|---|---|
| Name | Required · min 2 chars · max 50 chars · letters & spaces only · no duplicates |
| Score | Required · whole number · 0 – 100 range |

### Inline Score Edit (StudentRow)

| Rule | Detail |
|---|---|
| Required | Cannot be empty |
| Number | Must be numeric |
| Integer | No decimals |
| Range | 0 – 100 inclusive |

---

## 🎨 Styling Notes

All styles live in `src/App.css` — **pure CSS, no Tailwind**.

- **Font:** Syne (display) + DM Mono (code/labels) via Google Fonts
- **Theme:** Dark background (`#080c14`) with sky-blue accent (`#38bdf8`)
- **Color coding:**
  - 🟢 Green — Pass (score ≥ 40)
  - 🔴 Red — Fail (score < 40)
  - 🔵 Blue — Excellent (score ≥ 75)
  - 🟡 Gold — Highest score highlight
- **Responsive breakpoints:**
  - `≤ 960px` — layout switches from 2-column to single column
  - `≤ 768px` — rank column hidden, padding reduced
  - `≤ 480px` — stats grid 2-column, remove column hidden on mobile

---

## 📦 Dependencies

| Package | Version | Purpose |
|---|---|---|
| react | ^18.3.1 | UI library |
| react-dom | ^18.3.1 | DOM renderer |
| vite | ^5.4.2 | Build tool & dev server |
| @vitejs/plugin-react | ^4.3.1 | JSX transform for Vite |

---

## 📋 Assignment Checklist

- [x] React app created using Vite
- [x] Functional components only
- [x] `Header` component — displays app title
- [x] `StudentTable` component — tabular display
- [x] `StudentRow` component — reusable per-student row
- [x] `AddStudentForm` component — name + score form
- [x] State stored in parent `App` component
- [x] Data passed via **props**
- [x] State updated via **useState**
- [x] Display students with name and score
- [x] Update scores dynamically (inline edit)
- [x] Add new student via form
- [x] Clear form after submission
- [x] Pass/Fail status (≥ 40 = Pass, < 40 = Fail)
- [x] Conditional rendering for pass/fail
- [x] Green for pass, red for fail
- [x] Pure CSS styling (table, buttons, inputs, form)
- [x] Error boundaries on all sections
- [x] Full input validation with error messages
- [x] Responsive for all screen sizes

---

## 🔗 Reference

Assignment hosted at: [https://reacttask1krmu.netlify.app/](https://reacttask1krmu.netlify.app/)

---

*Lab Assignment 3 · Web Dev II · React Student Scoreboard*
