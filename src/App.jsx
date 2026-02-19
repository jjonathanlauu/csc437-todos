import { useState } from "react";
import { nanoid } from "nanoid";
import AddTaskForm from "./AddTaskForm.jsx";
import TodoItem from "./TodoItem.jsx";
import Modal from "./Modal.jsx";

const INITIAL_TASK_LIST = [
  { id: "todo-0", name: "Eat", isComplete: false },
  { id: "todo-1", name: "Sleep", isComplete: true },
  { id: "todo-2", name: "Repeat", isComplete: false },
];

function App() {
  const [taskList, setTaskList] = useState(INITIAL_TASK_LIST);
  const [isModalOpen, setIsModalOpen] = useState(false);

  function addTask(name) {
    const newTask = {
      id: nanoid(),
      name,
      isComplete: false,
    };

    setTaskList([...taskList, newTask]);
    setIsModalOpen(false); // close modal after adding
  }

  function toggleTaskCompleted(id) {
    setTaskList(
      taskList.map((task) =>
        task.id === id ? { ...task, isComplete: !task.isComplete } : task,
      ),
    );
  }

  function deleteTask(id) {
    setTaskList(taskList.filter((task) => task.id !== id));
  }

  return (
    <main className="m-4 max-w-xl">
      <button
        type="button"
        onClick={() => setIsModalOpen(true)}
        className="rounded bg-sky-500 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-600 active:bg-sky-700"
      >
        Add Task
      </button>

      <Modal
        headerLabel="Add Task"
        isOpen={isModalOpen}
        onCloseRequested={() => setIsModalOpen(false)}
      >
        <AddTaskForm onNewTask={addTask} />
      </Modal>

      <section className="mt-6">
        <h1 className="text-xl font-bold">To do</h1>

        <ul className="mt-4 space-y-3">
          {taskList.map((task) => (
            <TodoItem
              key={task.id}
              id={task.id}
              name={task.name}
              isComplete={task.isComplete}
              onToggle={toggleTaskCompleted}
              onDelete={deleteTask}
            />
          ))}
        </ul>
      </section>
    </main>
  );
}

export default App;
