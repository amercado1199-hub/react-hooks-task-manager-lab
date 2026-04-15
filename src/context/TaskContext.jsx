import { createContext, useContext, useEffect, useState } from "react";

const TaskContext = createContext();

function TaskProvider({ children }) {
const [tasks, setTasks] = useState([]);

useEffect(() => {
fetch("http://localhost:3001/tasks")
.then((res) => res.json())
.then((data) => setTasks(data));
}, []);

function addTask(taskTitle) {
const newTask = {
title: taskTitle,
completed: false,
};

fetch("http://localhost:3001/tasks", {
method: "POST",
headers: {
"Content-Type": "application/json",
},
body: JSON.stringify(newTask),
})
.then((res) => res.json())
.then((createdTask) => {
setTasks((prevTasks) => [...prevTasks, createdTask]);
});
}

function toggleTaskCompletion(id) {
const taskToUpdate = tasks.find((task) => task.id === id);

fetch(`http://localhost:3001/tasks/${id}`, {
method: "PATCH",
headers: {
"Content-Type": "application/json",
},
body: JSON.stringify({
completed: !taskToUpdate.completed,
}),
})
.then((res) => res.json())
.then((updatedTask) => {
setTasks((prevTasks) =>
prevTasks.map((task) =>
task.id === updatedTask.id ? updatedTask : task
)
);
});
}

return (
<TaskContext.Provider value={{ tasks, addTask, toggleTaskCompletion }}>
{children}
</TaskContext.Provider>
);
}

function useTasks() {
return useContext(TaskContext);
}

export { TaskProvider, useTasks };
