import './ProjectCard.css';

export default function ProjectCard({
  tag,
  title,
  description,
  techStack = [],
  link,
  linkLabel = 'View on GitHub ↗',
  links = [],
}) {
  const isMultiLink = links.length > 0;
  const Wrapper = !isMultiLink && link ? 'a' : 'div';
  const wrapperProps =
    !isMultiLink && link
      ? { href: link, target: '_blank', rel: 'noopener noreferrer', className: 'project-card project-card--linked' }
      : { className: 'project-card' };

  return (
    <Wrapper {...wrapperProps}>
      {tag && <div className="project-tag">{tag}</div>}
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="project-card-bottom">
        {techStack.length > 0 && (
          <div className="tech-tags">
            {techStack.map((tech) => (
              <span key={tech} className="tech-tag">{tech}</span>
            ))}
          </div>
        )}
        {isMultiLink ? (
          <div className="project-multi-links">
            {links.map(({ url, label }) => (
              <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="project-multi-link">
                {label}
              </a>
            ))}
          </div>
        ) : (
          link && <span className="project-link-hint">{linkLabel}</span>
        )}
      </div>
    </Wrapper>
  );
}
