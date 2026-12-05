import { Link } from 'react-router-dom';
import './BlogCard.css';

export default function BlogCard({ slug, title, date, tags = [], excerpt }) {
  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <Link to={`/blog/${slug}`} className="blog-card">
      <div className="blog-card-tags">
        {tags.map((tag) => (
          <span key={tag} className="blog-card-tag">{tag}</span>
        ))}
      </div>
      <h3 className="blog-card-title">{title}</h3>
      <p className="blog-card-excerpt">{excerpt}</p>
      <div className="blog-card-meta">
        <span className="blog-card-date">{formattedDate}</span>
        <span className="blog-card-read">Read →</span>
      </div>
    </Link>
  );
}
