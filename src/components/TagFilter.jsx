import './TagFilter.css';

export default function TagFilter({ tags, activeTag, onTagChange }) {
  return (
    <div className="tag-filter">
      <button
        className={`tag-chip ${activeTag === null ? 'tag-chip--active' : ''}`}
        onClick={() => onTagChange(null)}
      >
        All
      </button>
      {tags.map((tag) => (
        <button
          key={tag}
          className={`tag-chip ${activeTag === tag ? 'tag-chip--active' : ''}`}
          onClick={() => onTagChange(tag)}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}
