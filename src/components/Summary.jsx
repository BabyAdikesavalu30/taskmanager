import '../styles/Summary.css';

function Summary({ total, completed, active, high }) {
  return (
    <div className="summary">
      <div className="summary-card">
        <p className="summary-label">Total</p>
        <h2>{total}</h2>
      </div>
      <div className="summary-card">
        <p className="summary-label">Active</p>
        <h2 className="active-count">{active}</h2>
      </div>
      <div className="summary-card">
        <p className="summary-label">Completed</p>
        <h2 className="completed-count">{completed}</h2>
      </div>
      <div className="summary-card">
        <p className="summary-label">High Priority</p>
        <h2 className="high-count">{high}</h2>
      </div>
    </div>
  );
}

export default Summary;