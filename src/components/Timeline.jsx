import './Timeline.css';

export function Timeline({ children }) {
  return <div className="timeline">{children}</div>;
}

export function TimelineItem({ date, role, company, type, children }) {
  return (
    <div className="timeline-item">
      <div className="timeline-date">
        {date}
        {type && <span className="timeline-type">{type}</span>}
      </div>
      <div className="timeline-role">{role}</div>
      <div className="timeline-company">{company}</div>
      <div className="timeline-desc">{children}</div>
    </div>
  );
}
