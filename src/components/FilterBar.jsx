import '../styles/FilterBar.css';

function FilterBar({ filter, onFilter, onClearCompleted, completedCount }) {
  const filters = ['All', 'Active', 'Completed', 'High', 'Medium', 'Low'];

  return (
    <div className="filter-bar">
      <div className="filter-buttons">
        {filters.map(f => (
          <button
            key={f}
            className={filter === f ? 'filter-btn active' : 'filter-btn'}
            onClick={() => onFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>
      {completedCount > 0 && (
        <button className="clear-btn" onClick={onClearCompleted}>
          Clear Completed ({completedCount})
        </button>
      )}
    </div>
  );
}

export default FilterBar;