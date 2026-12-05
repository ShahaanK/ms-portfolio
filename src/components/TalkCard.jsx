import YouTubeEmbed from './YouTubeEmbed';
import './TalkCard.css';

/**
 * Displays a single speaking engagement.
 *
 * Props:
 *   title       — Talk title
 *   event       — Event/conference name
 *   date        — Date string (e.g. "March 26, 2026")
 *   description — 2-3 sentence summary
 *   tags        — Array of topic tags
 *   videoId     — YouTube video ID (optional — if not yet uploaded, shows placeholder)
 *   slidesUrl   — Link to slides (optional)
 */
export default function TalkCard({
  title,
  event,
  date,
  description,
  tags = [],
  videoId,
  slidesUrl,
}) {
  return (
    <div className="talk-card reveal">
      {/* ── Video embed or placeholder ── */}
      <div className="talk-video">
        {videoId ? (
          <YouTubeEmbed videoId={videoId} title={title} />
        ) : (
          <div className="talk-placeholder">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon points="23 7 16 12 23 17 23 7" />
              <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
            </svg>
            <span>Video coming soon</span>
          </div>
        )}
      </div>

      {/* ── Info ── */}
      <div className="talk-info">
        <div className="talk-meta">
          <span className="talk-event">{event}</span>
          <span className="talk-date">{date}</span>
        </div>

        <h3 className="talk-title">{title}</h3>
        <p className="talk-desc">{description}</p>

        <div className="talk-footer">
          <div className="talk-tags">
            {tags.map((tag) => (
              <span key={tag} className="talk-tag">
                {tag}
              </span>
            ))}
          </div>

          {slidesUrl && (
            <a
              href={slidesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="talk-slides-link"
            >
              View slides ↗
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
