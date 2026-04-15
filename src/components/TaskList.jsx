import { useTasks } from "../context/TaskContext";

function TaskList({ tasks }) {
  const { toggleTaskCompletion } = useTasks();

  return (
    <div className="task-list">
      <h2>Tasks</h2>

      {tasks.length === 0 ? (
        <p>No tasks found.</p>
      ) : (
        <ul>
          {tasks.map((task) => (
            <li key={task.id}>
              <span>{task.title}</span>

              <button
                data-testid={task.id}
                onClick={() => toggleTaskCompletion(task.id)}
              >
                {task.completed ? "Undo" : "Complete"}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskList;