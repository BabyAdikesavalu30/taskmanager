import { useState } from 'react';
import '../styles/TaskInput.css';

function TaskInput({ onAdd }) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState('');

  function handleAdd() {
    if (!title.trim()) {
      setError('Please enter a task!');
      return;
    }
    onAdd(title.trim(), priority, dueDate);
    setTitle('');
    setPriority('Medium');
    setDueDate('');
    setError('');
  }

  function handleKeyPress(e) {
    if (e.key === 'Enter') handleAdd();
  }

  return (
    <div className="task-input">
      <div className="input-row">
        <input
          type="text"
          placeholder="Add a new task..."
          value={title}
          onChange={e => setTitle(e.target.value)}
          onKeyPress={handleKeyPress}
          className={error ? 'input-error' : ''}
        />
        <select
          value={priority}
          onChange={e => setPriority(e.target.value)}
        >
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
      </div>
      <div className="input-row-2">
        <input
          type="date"
          value={dueDate}
          onChange={e => setDueDate(e.target.value)}
          className="date-input"
        />
        <button onClick={handleAdd}>Add Task</button>
      </div>
      {error && <p className="error-msg">{error}</p>}
    </div>
  );
}

export default TaskInput;