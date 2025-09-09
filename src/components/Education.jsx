import React from 'react';
import { educationDetails } from '../data';
import useOnScreen from '../hooks/useOnScreen';

const Education = () => {
  const [ref, isVisible] = useOnScreen({ threshold: 0.2, triggerOnce: true });

  return (
    <section id="education" className="section">
      <div ref={ref} className="section-container">
        <h2 className={`section-title ${isVisible ? 'fade-in-up' : ''}`}>Education</h2>
        <div className={`card education-card ${isVisible ? 'fade-in-up' : ''}`} style={{ animationDelay: '200ms' }}>
          <h3>{educationDetails.degree}</h3>
          <p className="education-institution">{educationDetails.institution}</p>
          <div className="education-details">
            <span className="education-duration">{educationDetails.duration}</span>
            <span className="education-cgpa">CGPA: {educationDetails.cgpa}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;