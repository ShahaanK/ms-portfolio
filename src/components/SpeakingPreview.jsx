import { Link } from 'react-router-dom';
import './SpeakingPreview.css';

/**
 * Compact preview card for a talk, used on the Home page teaser.
 * Shows event + title + date in a minimal card that links to /speaking.
 */
export default function SpeakingPreview({ event, title, date, tags = [] }) {
  return (
    <div className="speaking-preview-card">
      <div className="sp-meta">
        <span className="sp-event">{event}</span>
        <span className="sp-date">{date}</span>
      </div>
      <h4 className="sp-title">{title}</h4>
      <div className="sp-tags">
        {tags.slice(0, 3).map((tag) => (
          <span key={tag} className="sp-tag">{tag}</span>
        ))}
      </div>
    </div>
  );
}
