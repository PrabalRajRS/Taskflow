import { useMemo, useState } from "react";
import { CheckCircle2, Circle, ListTodo, Search, Sparkles } from "lucide-react";
import TaskForm from "./components/TaskForm";
import TaskCard from "./components/TaskCard";
import { useTasks } from "./hooks/useTasks";
import type { TaskStatus } from "./types/task";

const filters: TaskStatus[] = ["All", "Active", "Completed"];

export default function App() {
  const { tasks, stats, addTask, toggleTask, deleteTask, updateTask } = useTasks();
  const [filter, setFilter] = useState<TaskStatus>("All");
  const [search, setSearch] = useState("");

  const visibleTasks = useMemo(() => {
    const query = search.trim().toLowerCase();
    return tasks.filter((task) => {
      const matchesFilter =
        filter === "All" ||
        (filter === "Active" && !task.completed) ||
        (filter === "Completed" && task.completed);
      const matchesSearch =
        !query ||
        task.title.toLowerCase().includes(query) ||
        task.description.toLowerCase().includes(query);
      return matchesFilter && matchesSearch;
    });
  }, [tasks, filter, search]);

  const completion = stats.total ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="TaskFlow home">
          <span className="brand-mark"><ListTodo size={21} /></span>
          <span>taskflow</span>
        </a>
        <span className="topbar-note"><span className="status-dot" /> Your personal workspace</span>
      </header>

      <section className="welcome">
        <div>
          <p className="eyebrow"><Sparkles size={14} /> A LITTLE MORE FOCUS</p>
          <h1>Make today <span>count.</span></h1>
          <p className="welcome-copy">A clear mind starts with a clear list. What's on your plate today?</p>
        </div>
        <div className="date-chip">{new Date().toLocaleDateString(undefined, { weekday: "long", month: "short", day: "numeric" })}</div>
      </section>

      <section className="stats-grid" aria-label="Task statistics">
        <div className="stat-card">
          <span className="stat-icon stat-icon-purple"><ListTodo size={19} /></span>
          <div><p>Total tasks</p><strong>{stats.total}</strong></div>
        </div>
        <div className="stat-card">
          <span className="stat-icon stat-icon-blue"><Circle size={19} /></span>
          <div><p>In progress</p><strong>{stats.active}</strong></div>
        </div>
        <div className="stat-card">
          <span className="stat-icon stat-icon-green"><CheckCircle2 size={19} /></span>
          <div><p>Completed</p><strong>{stats.completed}</strong></div>
        </div>
        <div className="stat-card progress-card">
          <div className="progress-heading"><p>Completion</p><strong>{completion}%</strong></div>
          <div className="progress-track"><span style={{ width: `${completion}%` }} /></div>
          <span className="progress-caption">Keep up the momentum</span>
        </div>
      </section>

      <section className="workspace">
        <aside className="form-column"><TaskForm onAdd={addTask} /></aside>
        <section className="tasks-column">
          <div className="section-heading">
            <div><h2>Your tasks</h2><p>{stats.active} things left to do</p></div>
            <span className="task-count">{stats.total} total</span>
          </div>
          <div className="task-toolbar">
            <div className="filter-tabs" role="tablist" aria-label="Filter tasks">
              {filters.map((item) => (
                <button
                  key={item}
                  role="tab"
                  aria-selected={filter === item}
                  className={`filter-tab ${filter === item ? "active" : ""}`}
                  onClick={() => setFilter(item)}
                >{item}</button>
              ))}
            </div>
            <label className="search-box">
              <Search size={16} />
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search tasks..." aria-label="Search tasks" />
            </label>
          </div>

          <div className="task-list">
            {visibleTasks.length > 0 ? visibleTasks.map((task) => (
              <TaskCard key={task.id} task={task} onToggle={toggleTask} onDelete={deleteTask} onUpdate={updateTask} />
            )) : (
              <div className="empty-state">
                <span className="empty-icon"><ListTodo size={25} /></span>
                <h3>{search ? "No matching tasks" : filter === "Completed" ? "Nothing completed yet" : filter === "Active" ? "You're all caught up" : "Your list is looking fresh"}</h3>
                <p>{search ? "Try another keyword." : "Add a task to get your day moving."}</p>
              </div>
            )}
          </div>
        </section>
      </section>
      <footer className="footer">Made for a more focused day <span>·</span> TaskFlow</footer>
    </main>
  );
}