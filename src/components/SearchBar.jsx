import '../styles/SearchBar.css';

function SearchBar({ search, onSearch, sortBy, onSort }) {
  return (
    <div className="search-bar">
      <div className="search-input-wrap">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={e => onSearch(e.target.value)}
        />
        {search && (
          <button className="clear-search" onClick={() => onSearch('')}>
            ✕
          </button>
        )}
      </div>
      <select
        value={sortBy}
        onChange={e => onSort(e.target.value)}
        className="sort-select"
      >
        <option value="newest">Sort: Newest</option>
        <option value="priority">Sort: Priority</option>
        <option value="dueDate">Sort: Due Date</option>
      </select>
    </div>
  );
}

export default SearchBar;