import { useState } from 'react';
import '../styles/TaskItem.css';

function TaskItem({ task, onDelete, onToggle, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);

  const priorityClass = {
    High: 'priority-high',
    Medium: 'priority-medium',
    Low: 'priority-low'
  };

  function handleEdit() {
    if (editTitle.trim() === '') return;
    onEdit(task.id, editTitle.trim());
    setIsEditing(false);
  }

  function handleKeyPress(e) {
    if (e.key === 'Enter') handleEdit();
    if (e.key === 'Escape') {
      setEditTitle(task.title);
      setIsEditing(false);
    }
  }

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-left">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        <div className="task-info">
          {isEditing ? (
            <input
              type="text"
              className="edit-input"
              value={editTitle}
              onChange={e => setEditTitle(e.target.value)}
              onKeyDown={handleKeyPress}
              onBlur={handleEdit}
              autoFocus
            />
          ) : (
            <p className="task-title">{task.title}</p>
          )}
          <div className="task-meta">
            <span className="task-date">Added: {task.createdAt}</span>
            {task.dueDate && (
              <span className={`due-date ${new Date(task.dueDate) < new Date() && !task.completed ? 'overdue' : ''}`}>
                Due: {new Date(task.dueDate).toLocaleDateString()}
              </span>
            )}
          </div>
        </div>
      </div>
      <div className="task-right">
        <span className={`priority-badge ${priorityClass[task.priority]}`}>
          {task.priority}
        </span>
        {!task.completed && (
          <button
            className="edit-btn"
            onClick={() => setIsEditing(!isEditing)}
          >
            ✏️
          </button>
        )}
        <button
          className="delete-btn"
          onClick={() => onDelete(task.id)}
        >
          ✕
        </button>
      </div>
    </div>
  );
}

export default TaskItem;