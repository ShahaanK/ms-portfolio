import { useState } from 'react';
import './YouTubeEmbed.css';

/**
 * Lazy-loading YouTube embed.
 * Shows a thumbnail with a play button. On click, swaps in the iframe.
 * This avoids loading ~1-2MB of YouTube scripts per video on page load.
 *
 * Usage:
 *   <YouTubeEmbed videoId="dQw4w9WgXcQ" title="My Talk" />
 */
export default function YouTubeEmbed({ videoId, title = '' }) {
  const [playing, setPlaying] = useState(false);

  const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;

  if (playing) {
    return (
      <div className="yt-embed">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button
      className="yt-embed yt-embed--thumbnail"
      onClick={() => setPlaying(true)}
      aria-label={`Play video: ${title}`}
    >
      <img
        src={thumbnailUrl}
        alt={`Thumbnail for ${title}`}
        loading="lazy"
      />
      <div className="yt-play-btn">
        <svg viewBox="0 0 68 48" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55C3.97 2.33 2.27 4.81 1.48 7.74.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z"
            fill="rgba(180, 255, 0, 0.9)"
          />
          <path d="M45 24L27 14v20" fill="#0a0a0c" />
        </svg>
      </div>
    </button>
  );
}
