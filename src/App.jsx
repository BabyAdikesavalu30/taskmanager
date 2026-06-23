import { useState, useEffect } from 'react';
import Header from './components/Header';
import TaskInput from './components/TaskInput';
import FilterBar from './components/FilterBar';
import TaskList from './components/TaskList';
import Summary from './components/Summary';
import SearchBar from './components/SearchBar';
import ProgressBar from './components/ProgressBar';
import './styles/App.css';

function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem('taskmanager-tasks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('taskmanager-dark') === 'true';
  });

  useEffect(() => {
    localStorage.setItem('taskmanager-tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('taskmanager-dark', darkMode);
    if (darkMode) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [darkMode]);

  function addTask(title, priority, dueDate) {
    const newTask = {
      id: Date.now(),
      title,
      priority,
      dueDate,
      completed: false,
      createdAt: new Date().toLocaleDateString()
    };
    setTasks(prev => [newTask, ...prev]);
  }

  function deleteTask(id) {
    setTasks(prev => prev.filter(task => task.id !== id));
  }

  function toggleTask(id) {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function editTask(id, newTitle) {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, title: newTitle } : task
      )
    );
  }

  function clearCompleted() {
    setTasks(prev => prev.filter(task => !task.completed));
  }

  const filtered = tasks.filter(task => {
    const matchesFilter =
      filter === 'All' ? true :
      filter === 'Active' ? !task.completed :
      filter === 'Completed' ? task.completed :
      filter === 'High' ? task.priority === 'High' :
      filter === 'Medium' ? task.priority === 'Medium' :
      filter === 'Low' ? task.priority === 'Low' : true;

    const matchesSearch = task.title.toLowerCase()
      .includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const priorityOrder = { High: 1, Medium: 2, Low: 3 };

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'priority') {
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    }
    if (sortBy === 'dueDate') {
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return new Date(a.dueDate) - new Date(b.dueDate);
    }
    return b.id - a.id;
  });

  return (
    <div className={`app ${darkMode ? 'dark' : ''}`}>
      <Header darkMode={darkMode} onToggleDark={() => setDarkMode(!darkMode)} />
      <div className="container">
        <Summary
          total={tasks.length}
          completed={tasks.filter(t => t.completed).length}
          active={tasks.filter(t => !t.completed).length}
          high={tasks.filter(t => t.priority === 'High' && !t.completed).length}
        />
        <ProgressBar
          total={tasks.length}
          completed={tasks.filter(t => t.completed).length}
        />
        <TaskInput onAdd={addTask} />
        <SearchBar
          search={search}
          onSearch={setSearch}
          sortBy={sortBy}
          onSort={setSortBy}
        />
        <FilterBar
          filter={filter}
          onFilter={setFilter}
          onClearCompleted={clearCompleted}
          completedCount={tasks.filter(t => t.completed).length}
        />
        <TaskList
          tasks={sorted}
          onDelete={deleteTask}
          onToggle={toggleTask}
          onEdit={editTask}
        />
      </div>
    </div>
  );
}

export default App;