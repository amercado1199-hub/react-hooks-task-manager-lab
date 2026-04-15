import { useId, useState } from "react";
import { useTasks } from "../context/TaskContext";

function TaskForm() {
const { addTask } = useTasks();
const [taskTitle, setTaskTitle] = useState("");
const taskInputId = useId();

function handleSubmit(e) {
e.preventDefault();

if (!taskTitle.trim()) return;

addTask(taskTitle);
setTaskTitle("");
}

return (
<form className="task-form" onSubmit={handleSubmit}>
<label htmlFor={taskInputId}>New Task</label>
<input
id={taskInputId}
type="text"
placeholder="Add a new task..."
value={taskTitle}
onChange={(e) => setTaskTitle(e.target.value)}
/>
<button type="submit">Add Task</button>
</form>
);
}

export default TaskForm;
