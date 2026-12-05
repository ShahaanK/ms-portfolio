import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Portfolio.css';

// Paste the YouTube video ID here (the part after watch?v= or youtu.be/).
const VIDEO_ID = 'YZX8UcDfdSA';

export default function Video() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="pf pf-page">
      <header className="pf-page-head pf-page-head--center">
        <div className="section-label">Recorded Video Presentation</div>
        <h1 className="section-title">My Program in Three Minutes</h1>
        <p className="section-desc">
          A short summary of my overall thoughts on the MS in Applied Human-Centered AI and what I learned.
        </p>
      </header>

      <div className="pf-video">
        {VIDEO_ID ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}`}
            title="Shahaan Khan: MS Applied Human-Centered AI reflection"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div className="pf-video-empty">Video coming soon.</div>
        )}
      </div>

      <div className="pf-track pf-track--center">
        <p>
          Want to see more of how I explain AI to a general audience? My conference talks and
          classroom presentations are on the <Link to="/speaking">Talks page</Link>.
        </p>
      </div>
    </main>
  );
}
