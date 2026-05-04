import { useState } from "react";

export default function TodoList() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Task One", completed: false },
  ]);

  const [newTask, setNewTask] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  const addTask = () => {
    if (newTask.trim() === "") return;

    const newTaskObj = {
      id: Date.now(),
      text: newTask,
      completed: false,
    };

    setTasks([...tasks, newTaskObj]);
    setNewTask("");
  };

  const removeTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const startEditing = (task) => {
    setEditingId(task.id);
    setEditingText(task.text);
  };

  const saveEdit = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, text: editingText } : task,
      ),
    );
    setEditingId(null);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 font-sans">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100  w-[500px]">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Todo List
        </h1>

        <div className="flex gap-2 mb-6">
          <input
            type="text"
            className="flex-1 border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:border-green-500 transition-colors"
            placeholder="Enter a task"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
          />
          <button
            onClick={addTask}
            className="bg-[#28a745] hover:bg-green-600 text-white px-6 py-2 rounded-md font-medium transition-colors"
          >
            Add
          </button>
        </div>

        <div className="space-y-3">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="flex items-center justify-between bg-[#f4f4f5] p-4 rounded-md"
            >
              <div className="flex items-center gap-4">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleComplete(task.id)}
                  className="w-5 h-5 cursor-pointer accent-green-500"
                />

                {editingId === task.id ? (
                  <input
                    type="text"
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                    className="border border-gray-300 rounded px-2 py-1 focus:outline-none"
                    autoFocus
                  />
                ) : (
                  <span
                    className={`text-lg font-medium ${task.completed ? "line-through text-gray-400" : "text-gray-800"}`}
                  >
                    {task.text}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-4">
                {editingId === task.id ? (
                  <button
                    onClick={() => saveEdit(task.id)}
                    className="text-green-600 font-medium hover:text-green-700 transition-colors"
                  >
                    Save
                  </button>
                ) : (
                  <button
                    onClick={() => startEditing(task)}
                    className="text-blue-500 font-medium hover:text-blue-600 transition-colors"
                  >
                    Edit
                  </button>
                )}
                <button
                  onClick={() => removeTask(task.id)}
                  className="text-gray-800 font-medium hover:text-red-500 transition-colors"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
