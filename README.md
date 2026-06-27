# ⚡ TaskFlow — Development Workflow Task Tracker

A modern, highly-visual, and interactive task management application designed specifically for software development workflows. Built using **React 19 (Strict Mode)**, **TypeScript 5**, **Vite 7**, and **Tailwind CSS v4**, the application features a dynamic **Analytics Dashboard**, a drag-free **Kanban Board**, a sortable **List View**, and granular task/subtask tracking.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Features](#features)
  - [Dashboard (Analytics & KPIs)](#dashboard-analytics--kpis)
  - [Kanban Board](#kanban-board)
  - [List View](#list-view)
  - [Task Details Dialog](#task-details-dialog)
  - [Task Creator & Editor](#task-creator--editor)
- [Workflow State Machine](#workflow-state-machine)
- [State Management & Data Persistence](#state-management--data-persistence)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation & Local Run](#installation--local-run)
  - [Single-File Production Bundle](#single-file-production-bundle)
- [State Models & Configuration](#state-models--configuration)
- [License](#license)

---

## Overview

**TaskFlow** is a client-side single-page dashboard designed for developers and product teams. It maps a typical product development workflow onto a clean, modern user interface. Instead of complex, multi-step configurations, it utilizes an intuitive, real-time Cloud Database model with direct state transitions.

- **Interactive Dashboard** — Visualizes project progress via dynamic SVG radial charts, task flow indicators, overdue warnings, and priority breakdown segments.
- **Kanban Board** — Visualizes the task pipeline with columns mapped to task status. Includes quick-addition options.
- **Sortable List** — Tabular overview of all current tasks, supporting instant sorting by any key.
- **Firebase Firestore Sync** — Automatically saves and synchronizes all task actions in real-time with Google Cloud Firestore.

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Core Framework** | React 19 (Strict Mode), TypeScript 5, Vite 7 |
| **Styling (CSS)** | Tailwind CSS v4, Inter Google Fonts, Custom webkit scrollbars |
| **Database** | Google Firebase Cloud Firestore (real-time data sync & query snapshots) |
| **State Management** | React Context (`StoreProvider` / `useStore`) connected to Firebase SDK |
| **Icons Library** | Lucide React |
| **Utilities** | UUID v4 (subtask ID generation), `clsx` & `tailwind-merge` (`cn` helper) |
| **Vite Bundler** | `vite-plugin-singlefile` (compiles all HTML, CSS, and JS into one file) |

---

## Project Structure

```
task-tracker-development-workflow/
├── src/                 # React Application Source
│   ├── components/      # UI Views & Core Components
│   │   ├── Board.tsx       # Kanban Board view with status columns
│   │   ├── Dashboard.tsx   # Dashboard with analytics charts & KPI cards
│   │   ├── FilterBar.tsx   # Priority and Category dropdown filters
│   │   ├── Header.tsx      # Navigation tabs, search bar, and "New Task" button
│   │   ├── ListView.tsx    # Tabular list of tasks with interactive column sorting
│   │   ├── TaskCard.tsx    # Summary card showing metadata & subtask progress
│   │   ├── TaskDetail.tsx  # Interactive detail modal for subtasks & status flow
│   │   └── TaskModal.tsx   # Modal form for task creation and editing
│   ├── utils/
│   │   └── cn.ts           # Classnames merging helper (clsx + tailwind-merge)
│   ├── App.tsx          # Main entry component laying out Header and active views
│   ├── firebase.ts      # Firebase SDK Initialization & Firestore Configuration
│   ├── index.css        # Tailwind v4 configuration, font theme, scrollbars
│   ├── main.tsx         # React DOM renderer
│   ├── store.tsx        # React Context Store & Firestore integration provider
│   └── types.ts         # TypeScript types, configurations, config variables
├── index.html           # HTML template container
├── package.json         # NPM scripts, development and runtime dependencies
├── tsconfig.json        # TypeScript compiler configurations
└── vite.config.ts       # Vite bundler options and configurations
```

---

## Features

### Dashboard (Analytics & KPIs)

| Page / Component | Description |
|---|---|
| **KPI Summary Cards** | Total Tasks, Completed, In Progress, and Overdue indicators to track project health. |
| **Completion Rate Chart** | Dynamic circular SVG progress ring calculating the percentage of finished tasks. |
| **Task Flow Chart** | Bar graphs representing the percentage distribution of tasks across all statuses. |
| **Priority Breakdown** | Color-coded indicators grouping tasks by severity (Low, Medium, High, Urgent). |
| **Category Distribution**| Horizontal badge collection detailing work types (Design, Dev, Marketing, Research, Testing). |
| **Recently Updated** | Lists the 5 most recently edited tasks, providing direct access to task details. |
| **Urgent Tasks Tracker** | Special high-visibility alert section highlighting uncompleted urgent tasks with pulse indicators. |

### Kanban Board

- **Lifecycle Columns** — Tasks are organized into four columns: **To Do**, **In Progress**, **In Review**, and **Done**.
- **Column Header Counters** — Displays the count of tasks currently in each column for workload monitoring.
- **Quick Create** — The To Do column header includes a `+` icon to open the task creation form.
- **Compact Summary Cards** — Displays category, priority, assignee, due date, and subtask completion status.

### List View

- **Tabular Layout** — Standardised tabular interface ideal for high-density task review.
- **Interactive Sorting** — Sort tasks in ascending or descending order by clicking column headers:
  - **Task**: Alphabetical by title.
  - **Status**: Ordered by workflow progression (`todo` ➔ `in-progress` ➔ `in-review` ➔ `done`).
  - **Priority**: Ordered by severity level (`low` ➔ `medium` ➔ `high` ➔ `urgent`).
  - **Due Date**: Chronological sort.
  - **Assignee**: Alphabetical by name.
- **Interactive Rows** — Hover states and responsive click targets to open a task's full details.

### Task Details Dialog

- **Metadata Panel** — Displays category, assignee initial avatar, due date (highlighted in red with an "OVERDUE" badge if late), and creation date.
- **Tags Display** — Lists all associated tags with Lucide tag icons.
- **Subtask Checklist** — Allows checking/unchecking nested subtasks, automatically recalculating the progress bar.
- **Workflow Mover** — Renders a flowchart visualization of the task's status and provides one-click actions to transition the task to any other status.
- **Actions Menu** — Includes buttons to Edit (opens Task Modal) or Delete (displays confirmation dialog) the task.

### Task Creator & Editor

- **Comprehensive Inputs** — Controls for Title (Required), Description, Status, Priority, Category, Assignee (Required), Due Date (Required), and comma-separated Tags.
- **Dynamic Subtask Creator** — An inline form to add new subtasks or delete existing ones before saving the task.
- **Edit Hydration** — Automatically populates all fields with the existing task data when editing.

---

## Workflow State Machine

TaskFlow utilizes a fully-connected, flexible state transition workflow. Users can move a task from any status to another status via the **Task Details** drawer:

```
               [ User Action: New Task ]
                           │
                           ▼
                 ┌───────────────────┐
                 │      To Do        │ ◄─────────────────┐
                 └─────────┬─────────┘                   │
                           │                             │
                           ▼                             │
                 ┌───────────────────┐                   │
                 │    In Progress    │ ◄──────────┐      │
                 └─────────┬─────────┘            │      │
                           │                      │      │
                           ▼                      │      │
                 ┌───────────────────┐            │      │
                 │     In Review     │ ───────────┘      │
                 └─────────┬─────────┘ (Approval Fail)   │
                           │                             │
                           ▼                             │
                 ┌───────────────────┐                   │
                 │      Done         │ ──────────────────┘
                 └───────────────────┘ (Task Re-opened)
```

- **Re-open Flow**: Moving a task from **Done** back to **To Do** or **In Progress**.
- **Review Loop**: Moving a task from **In Review** back to **In Progress** if QA or validation checks fail.
- **Fast-track Flow**: Moving minor or non-technical tasks directly to **Done** from any status.

---

## State Management & Data Persistence

The application's state is centralized in `src/store.tsx` using the **React Context API** and synchronized in real-time with **Google Firebase Cloud Firestore**:

1. **Firebase Configuration**: Configured in `src/firebase.ts` using the initialization SDK connected to your Firestore project instance.
2. **Real-time Listener Snapshot**: A `useEffect` hook binds a real-time listener (`onSnapshot`) to the `tasks` collection ordered by `createdAt`. Whenever tasks are modified, deleted, or added, Firestore pushes incremental snapshot updates directly to the client state.
3. **Data State Actions**:
   - `addTask`: Creates a new task document in Firestore with automatic ID generation.
   - `updateTask` / `moveTask`: Modifies the targeted task fields in Firestore by ID.
   - `toggleSubtask`: Updates the subtask array inside the specific task document in Firestore.
   - `deleteTask`: Deletes the target task document from the database collection.
4. **Data Hydration**: All local dummy data has been removed. The application starts with an empty slate and fetches existing tasks dynamically from your Firestore instance database.

---

## Getting Started

### Prerequisites

- **Node.js** v18+
- **NPM** v9+ (or Yarn / PNPM equivalent)

---

### Installation & Local Run

1. Clone or navigate to the project directory:
   ```bash
   cd task-tracker-development-workflow
   ```

2. Install the project dependencies:
   ```bash
   npm install
   ```

3. Start the Vite local development server:
   ```bash
   npm run dev
   ```
   The application will run locally at **`http://localhost:5173`** (or next available port).

---

### Single-File Production Bundle

This project is configured with `vite-plugin-singlefile`, which compiles all HTML template code, TypeScript logic, and compiled CSS into a **single, self-contained `index.html` file**.

To compile the production build:
```bash
npm run build
```

This generates the single bundled file in the `dist` directory:
- **`dist/index.html`**

You can run and preview the compiled file using:
```bash
npm run preview
```

---

## State Models & Configuration

### Data Models

```typescript
export interface Task {
  id: string;          // UUID v4 identifier
  title: string;       // Task title
  description: string; // Detailed description
  status: Status;      // 'todo' | 'in-progress' | 'in-review' | 'done'
  priority: Priority;  // 'low' | 'medium' | 'high' | 'urgent'
  category: Category;  // 'design' | 'development' | 'marketing' | 'research' | 'testing' | 'other'
  assignee: string;    // Name of assignee
  dueDate: string;     // ISO format YYYY-MM-DD
  createdAt: string;   // ISO timestamp
  updatedAt: string;   // ISO timestamp
  tags: string[];      // Array of tags
  subtasks: Subtask[]; // List of subtasks
}

export interface Subtask {
  id: string;          // UUID v4 identifier
  title: string;       // Subtask checklist description
  completed: boolean;  // Completion state
}
```

### Visual Configurations

`src/types.ts` contains constant dictionaries mapping state values to their design assets (colors, backgrounds, borders, emojis, and dots):
- **`STATUS_CONFIG`**: Color classes, labels, and status emojis (📋, 🔄, 👀, ✅).
- **`PRIORITY_CONFIG`**: Background cards, text colors, and priority dots.
- **`CATEGORY_CONFIG`**: Card backgrounds, labels, and category emojis (🎨, 💻, 📣, 🔬, 🧪, 📌).

---

## License

This project is proprietary software developed for **MobileKI**. All rights reserved.
