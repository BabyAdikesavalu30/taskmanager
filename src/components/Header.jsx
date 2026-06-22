import '../styles/Header.css';

function Header({ darkMode, onToggleDark }) {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          <h1>✅ TaskManager</h1>
          <p>Stay organized, stay productive</p>
        </div>
        <button
          className="dark-toggle"
          onClick={onToggleDark}
        >
          {darkMode ? '☀️ Light' : '🌙 Dark'}
        </button>
      </div>
    </header>
  );
}

export default Header;