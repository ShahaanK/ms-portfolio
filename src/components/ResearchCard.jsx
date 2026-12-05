import './ResearchCard.css';

export default function ResearchCard({
  advisor,
  title,
  link,
  linkLabel = 'View PDF ↗',
  children,
}) {
  const Wrapper = link ? 'a' : 'div';
  const wrapperProps = link
    ? {
        href: link,
        target: '_blank',
        rel: 'noopener noreferrer',
        className: 'research-card research-card--linked',
      }
    : { className: 'research-card' };

  return (
    <Wrapper {...wrapperProps}>
      <div className="research-advisor">{advisor}</div>
      <h3>{title}</h3>
      <p>{children}</p>
      {link && <span className="research-link-hint">{linkLabel}</span>}
    </Wrapper>
  );
}
