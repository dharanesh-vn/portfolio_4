import React from 'react';
import { skillsDetails } from '../data';
import useOnScreen from '../hooks/useOnScreen';

const SkillCard = ({ category, skills, index }) => {
  const [ref, isVisible] = useOnScreen({ threshold: 0.2, triggerOnce: true });
  return (
    <div ref={ref} className={`card skill-card ${isVisible ? 'fade-in-up' : ''}`} style={{ animationDelay: `${index * 150}ms` }}>
      <h4>{category}</h4>
      <div className="skill-items">
        {skills.map((skill, i) => (
          <span key={i} className="skill-item">{skill}</span>
        ))}
      </div>
    </div>
  );
};

const Skills = () => {
  const [ref, isVisible] = useOnScreen({ threshold: 0.1, triggerOnce: true });
  const skillEntries = Object.entries(skillsDetails);

  return (
    <section id="skills" className="section">
      <div ref={ref} className="section-container">
        <h2 className={`section-title ${isVisible ? 'fade-in-up' : ''}`}>Skills</h2>
        <div className="skills-grid">
          {skillEntries.map(([category, skills], index) => (
            <SkillCard key={category} category={category} skills={skills} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;