
import { useState } from "react";
import { useTasks } from "./hooks/useTasks";

const categories = ["All", "Work", "Personal", "Study"];
const priorities = ["Low", "Medium", "High"];

const initialForm = {
  title: "",
  description: "",
  category: "Work",
  priority: "Medium",
  dueDate: "",
};

function App() {
  const {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    toggleComplete,
    reorderTasks,
  } = useTasks();

  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState("All");
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [draggedId, setDraggedId] = useState(null);

  const completed = tasks.filter(t => t.completed).length;
  const active = tasks.length - completed;

  const today = new Date().toISOString().slice(0, 10);

  const overdue = tasks.filter(
    t => !t.completed && t.dueDate && t.dueDate < today
  ).length;

  const filteredTasks = tasks.filter(task => {
    const matchesStatus =
      filter === "All" ||
      (filter === "Active" && !task.completed) ||
      (filter === "Completed" && task.completed);

    const matchesCategory =
      category === "All" || task.category === category;

    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.description.toLowerCase().includes(search.toLowerCase());

    return matchesStatus && matchesCategory && matchesSearch;
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title.trim()) return;

    if (editingId) {
      updateTask(editingId, {
        ...form,
        title: form.title.trim(),
      });
      setEditingId(null);
    } else {
      addTask({
        ...form,
        title: form.title.trim(),
      });
    }

    setForm(initialForm);
    setShowForm(false);
  };

  const handleEdit = (task) => {
    setForm({
      title: task.title,
      description: task.description,
      category: task.category,
      priority: task.priority,
      dueDate: task.dueDate,
    });

    setEditingId(task.id);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(initialForm);
  };

  const handleDrop = (targetId) => {
    if (draggedId && draggedId !== targetId) {
      reorderTasks(draggedId, targetId);
    }
    setDraggedId(null);
  };

  const formatDate = (date) => {
    if (!date) return "No deadline";

    return new Date(date + "T00:00:00").toLocaleDateString(
      "en-US",
      { month: "short", day: "numeric", year: "numeric" }
    );
  };

  const priorityStyle = {
    High: "bg-red-50 text-red-600",
    Medium: "bg-amber-50 text-amber-600",
    Low: "bg-blue-50 text-blue-600",
  };

  const categoryStyle = {
    Work: "bg-violet-50 text-violet-700",
    Personal: "bg-pink-50 text-pink-700",
    Study: "bg-emerald-50 text-emerald-700",
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">

      {/* Sidebar */}
      <aside className="fixed left-0 top-0 hidden h-screen w-64 border-r border-slate-200 bg-white p-6 md:block">

        <div className="mb-12 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-xl font-bold text-white">
            T
          </div>
          <h1 className="text-xl font-bold">TaskFlow</h1>
        </div>

        <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Workspace
        </p>

        <nav className="space-y-2">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition ${
                category === item
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-slate-500 hover:bg-slate-50"
              }`}
            >
              <span>{item === "All" ? "▦" : "◈"} {item === "All" ? "All Tasks" : item}</span>
              <span className="text-xs">
                {item === "All"
                  ? tasks.length
                  : tasks.filter(t => t.category === item).length}
              </span>
            </button>
          ))}
        </nav>

        <div className="mt-12 rounded-2xl bg-indigo-50 p-4">
          <p className="text-sm font-semibold text-indigo-900">
            Stay productive!
          </p>
          <p className="mt-2 text-xs leading-5 text-indigo-700">
            Small steps every day lead to big achievements.
          </p>
        </div>
      </aside>

      {/* Main content */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-8 md:ml-64 md:px-10">

        {/* Header */}
        <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-500">Workspace / Overview</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight">
              My Tasks
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Organize your work and get things done.
            </p>
          </div>

          <button
            onClick={() => setShowForm(true)}
            className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700 active:scale-95"
          >
            + Add New Task
          </button>
        </header>

        {/* Statistics */}
        <section className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">

          {[
            { label: "Total Tasks", value: tasks.length, icon: "▤" },
            { label: "Active Tasks", value: active, icon: "◷" },
            { label: "Completed", value: completed, icon: "✓" },
            { label: "Overdue", value: overdue, icon: "!" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-lg text-indigo-600">
                {stat.icon}
              </div>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="mt-1 text-sm text-slate-500">{stat.label}</p>
            </div>
          ))}
        </section>

        {/* Progress */}
        <section className="mb-8 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="mb-3 flex justify-between">
            <div>
              <h3 className="font-semibold">Your productivity</h3>
              <p className="mt-1 text-xs text-slate-500">
                Keep making progress!
              </p>
            </div>
            <span className="font-bold text-indigo-600">
              {tasks.length
                ? Math.round((completed / tasks.length) * 100)
                : 0}%
            </span>
          </div>

          <div className="h-3 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-indigo-600 transition-all duration-500"
              style={{
                width: `${tasks.length ? (completed / tasks.length) * 100 : 0}%`,
              }}
            />
          </div>
        </section>

        {/* Task section */}
        <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">

          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <h3 className="text-xl font-bold">Task List</h3>

            <input
              type="search"
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 sm:w-64"
            />
          </div>

          {/* Status filters */}
          <div className="mb-5 flex flex-wrap gap-2">
            {["All", "Active", "Completed"].map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                  filter === item
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Category filter - mobile */}
          <div className="mb-5 flex flex-wrap gap-2 md:hidden">
            {categories.map(item => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`rounded-lg px-3 py-2 text-xs ${
                  category === item
                    ? "bg-indigo-100 text-indigo-700"
                    : "bg-slate-50 text-slate-500"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Tasks */}
          <div className="space-y-3">

            {filteredTasks.length === 0 ? (
              <div className="py-16 text-center">
                <div className="mb-3 text-4xl">📝</div>
                <h4 className="font-semibold">No tasks found</h4>
                <p className="mt-2 text-sm text-slate-500">
                  Create a task or change your filters.
                </p>
              </div>
            ) : (
              filteredTasks.map(task => (
                <article
                  key={task.id}
                  draggable
                  onDragStart={() => setDraggedId(task.id)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => handleDrop(task.id)}
                  onDragEnd={() => setDraggedId(null)}
                  className={`group flex flex-wrap items-center gap-3 rounded-xl border border-slate-100 p-4 transition-all duration-300 hover:border-indigo-200 hover:shadow-sm ${
                    draggedId === task.id ? "opacity-40" : ""
                  }`}
                >

                  <span className="cursor-grab select-none text-slate-300">
                    ⠿
                  </span>

                  <button
                    onClick={() => toggleComplete(task.id)}
                    aria-label={task.completed ? "Mark active" : "Complete task"}
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                      task.completed
                        ? "scale-110 border-emerald-500 bg-emerald-500 text-white"
                        : "border-slate-300 hover:border-indigo-500"
                    }`}
                  >
                    {task.completed && "✓"}
                  </button>

                  <div className="min-w-0 flex-1">
                    <h4
                      className={`break-words font-semibold transition-all ${
                        task.completed
                          ? "text-slate-400 line-through"
                          : "text-slate-800"
                      }`}
                    >
                      {task.title}
                    </h4>

                    {task.description && (
                      <p className="mt-1 break-words text-sm text-slate-500">
                        {task.description}
                      </p>
                    )}

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className={`rounded-md px-2 py-1 text-xs font-medium ${categoryStyle[task.category]}`}>
                        {task.category}
                      </span>

                      <span className={`rounded-md px-2 py-1 text-xs font-medium ${priorityStyle[task.priority]}`}>
                        {task.priority}
                      </span>

                      <span className={`text-xs ${
                        !task.completed && task.dueDate && task.dueDate < today
                          ? "font-semibold text-red-500"
                          : "text-slate-400"
                      }`}>
                        ◷ {formatDate(task.dueDate)}
                        {!task.completed && task.dueDate && task.dueDate < today && " · Overdue"}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="ml-auto flex gap-2">
                    <button
                      onClick={() => handleEdit(task)}
                      aria-label="Edit task"
                      className="rounded-lg px-3 py-2 text-sm text-slate-400 transition hover:bg-indigo-50 hover:text-indigo-600"
                    >
                      ✎
                    </button>

                    <button
                      onClick={() => {
                        if (window.confirm("Delete this task?")) {
                          deleteTask(task.id);
                        }
                      }}
                      aria-label="Delete task"
                      className="rounded-lg px-3 py-2 text-sm text-slate-400 transition hover:bg-red-50 hover:text-red-500"
                    >
                      🗑
                    </button>
                  </div>

                </article>
              ))
            )}
          </div>

          <p className="mt-6 text-xs text-slate-400">
            Showing {filteredTasks.length} of {tasks.length} tasks · Drag tasks to reorder
          </p>
        </section>
      </main>

      {/* Add/Edit Task Modal */}
      {showForm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeForm();
          }}
        >
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-lg animate-[fadeIn_0.2s_ease-out] rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
          >

            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold">
                  {editingId ? "Edit Task" : "Create New Task"}
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Fill in the task details below.
                </p>
              </div>

              <button
                type="button"
                onClick={closeForm}
                className="text-xl text-slate-400 hover:text-slate-700"
              >
                ×
              </button>
            </div>

            <div className="space-y-4">

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Task title *
                </label>
                <input
                  required
                  autoFocus
                  maxLength={120}
                  value={form.title}
                  onChange={(e) =>
                    setForm({ ...form, title: e.target.value })
                  }
                  placeholder="What needs to be done?"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Description
                </label>
                <textarea
                  rows="3"
                  maxLength={500}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="Add some details..."
                  className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-indigo-500"
                  >
                    <option>Work</option>
                    <option>Personal</option>
                    <option>Study</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Priority
                  </label>
                  <select
                    value={form.priority}
                    onChange={(e) =>
                      setForm({ ...form, priority: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-indigo-500"
                  >
                    {priorities.map(p => (
                      <option key={p}>{p}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Due date
                </label>
                <input
                  type="date"
                  value={form.dueDate}
                  onChange={(e) =>
                    setForm({ ...form, dueDate: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="mt-7 flex gap-3">
              <button
                type="button"
                onClick={closeForm}
                className="flex-1 rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="flex-1 rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
              >
                {editingId ? "Save Changes" : "Create Task"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default App;
