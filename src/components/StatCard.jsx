import './StatCard.css';

export default function StatCard({ number, label }) {
  // Support line breaks in labels via \n
  const lines = label.split('\n');

  return (
    <div className="stat-card">
      <div className="stat-number">{number}</div>
      <div className="stat-label">
        {lines.map((line, i) => (
          <span key={i}>
            {line}
            {i < lines.length - 1 && <br />}
          </span>
        ))}
      </div>
    </div>
  );
}
