import { useRef, useState } from "react";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";
import { useTasks } from "../context/TaskContext";

function App() {
const { tasks } = useTasks();
const searchRef = useRef(null);
const [searchTerm, setSearchTerm] = useState("");

function handleSearchChange() {
setSearchTerm(searchRef.current.value);
}

const filteredTasks = tasks.filter((task) =>
task.title.toLowerCase().includes(searchTerm.toLowerCase())
);

return (
<div className="app">
<h1>Task Manager</h1>

<TaskForm />

<div className="search-bar">
<label htmlFor="search">Search Tasks</label>
<input
id="search"
type="text"
placeholder="Search tasks..."
ref={searchRef}
onChange={handleSearchChange}
/>
</div>

<TaskList tasks={filteredTasks} />
</div>
);
}

export default App;
