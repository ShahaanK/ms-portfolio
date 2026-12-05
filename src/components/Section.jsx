import './Section.css';

export default function Section({ id, label, title, description, children, className = '', center = false }) {
  return (
    <>
      <section id={id} className={`section ${center ? 'section--center' : ''} ${className}`}>
        {(label || title || description) && (
          <div className="reveal">
            {label && <div className="section-label">{label}</div>}
            {title && <h2 className="section-title">{title}</h2>}
            {description && <p className="section-desc">{description}</p>}
          </div>
        )}
        {children}
      </section>
      <hr className="divider" />
    </>
  );
}
