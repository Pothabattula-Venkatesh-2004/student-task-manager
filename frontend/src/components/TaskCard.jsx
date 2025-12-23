import React from "react";

const TaskCard = ({ task, onToggle, onDelete }) => {
  return (
    <div className={`task-card ${task.completed ? "completed" : ""}`}>
      <div>
        <h3>{task.title}</h3>
        <p>{task.description}</p>
        <small>Priority: {task.priority} | Due: {task.dueDate}</small>
      </div>
      <div>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task._id)}
        />
        <button onClick={() => onDelete(task._id)}>Delete</button>
      </div>
    </div>
  );
};

export default TaskCard;
