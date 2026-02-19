import { useState } from "react";

function AddTaskForm({ onNewTask }) {
  const [taskName, setTaskName] = useState("");

  function handleAddTask() {
    const trimmed = taskName.trim();
    if (trimmed.length === 0) return;

    onNewTask(trimmed);
    setTaskName("");
  }

  return (
    <div className="flex items-center gap-2">
      <input
        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
        placeholder="New task name"
        aria-label="New task name"
        value={taskName}
        onChange={(e) => setTaskName(e.target.value)}
      />
      <button
        type="button"
        onClick={handleAddTask}
        className="rounded-md bg-sky-500 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-600 active:bg-sky-700 whitespace-nowrap"
      >
        Add task
      </button>
    </div>
  );
}

export default AddTaskForm;
