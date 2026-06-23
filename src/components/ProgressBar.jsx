import '../styles/ProgressBar.css';

function ProgressBar({ total, completed }) {
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="progress-container">
      <div className="progress-header">
        <span className="progress-label">Overall Progress</span>
        <span className="progress-percent">{percentage}%</span>
      </div>
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${percentage}%` }}
        />
      </div>
      {percentage === 100 && total > 0 && (
        <p className="progress-complete">🎉 All tasks completed!</p>
      )}
    </div>
  );
}

export default ProgressBar;