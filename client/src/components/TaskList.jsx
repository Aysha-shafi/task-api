import React from "react";
import { FaCheckCircle, FaRegCircle, FaTrash } from "react-icons/fa";
import "../styles/TaskList.css";

const TaskList = ({ tasks, onUpdate, onDelete }) => {
  return (
    <div className="task-list">
      {tasks.length === 0 && <p>No tasks yet</p>}

      {tasks.map((task) => (
        <div
          key={task._id || task.id}
          className={`task-item ${task.completed ? "completed" : ""}`}
          style={{
            backgroundColor: task.color || "#ffffff", 
          }}
        >
          {/* Task details */}
          <div className="task-details">
            <h4>{task.title}</h4>
            <p>{task.description}</p>
          
          </div>

          {/* Task actions */}
          <div className="task-actions">
            <button
              className="icon-btn"
              onClick={() =>
                onUpdate(task._id || task.id, { completed: !task.completed })
              }
            >
              {task.completed ? (
                <FaCheckCircle className="done-icon" />
              ) : (
                <FaRegCircle className="not-done-icon" />
              )}
            </button>

            <button
              className="icon-btn delete-btn"
              onClick={() => onDelete(task._id || task.id)}
            >
              <FaTrash />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList;
