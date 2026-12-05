import './SkillGroup.css';

export default function SkillGroup({ title, skills = [] }) {
  return (
    <div className="skill-group">
      <h3>
        <span className="dot" />
        {title}
      </h3>
      <div className="skill-pills">
        {skills.map((skill) => (
          <span key={skill} className="skill-pill">{skill}</span>
        ))}
      </div>
    </div>
  );
}
