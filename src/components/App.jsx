import { useState } from "react";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";
import { useTasks } from "../context/TaskContext";

function App() {
  const { tasks, addTask, toggleTaskCompletion } = useTasks();
  const [searchText, setSearchText] = useState("");

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(searchText.toLowerCase())
  );

  function handleAddTask(newTaskTitle) {
    addTask(newTaskTitle);
  }

  function handleToggleTask(id) {
    toggleTaskCompletion(id);
  }

  return (
    <div className="app">
      <h1>Task Manager</h1>

      <TaskForm onAddTask={handleAddTask} />

      <div className="search-bar">
        <label htmlFor="task-search">Search Tasks</label>
        <input
          id="task-search"
          type="text"
          placeholder="Search tasks..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
      </div>

      <TaskList tasks={filteredTasks} onToggleTask={toggleTaskCompletion} />
    </div>
  );
}

export default App;

