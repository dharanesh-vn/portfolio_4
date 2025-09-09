import React from 'react';
import { certificatesDetails } from '../data';
import useOnScreen from '../hooks/useOnScreen';

const Certificates = () => {
  const [ref, isVisible] = useOnScreen({ threshold: 0.2, triggerOnce: true });

  return (
    <section id="certificates" className="section">
      <div ref={ref} className="section-container">
        <h2 className={`section-title ${isVisible ? 'fade-in-up' : ''}`}>Certificates</h2>
        {certificatesDetails.map((cert, index) => (
          <div
            key={index}
            className={`card certificate-card ${isVisible ? 'fade-in-up' : ''}`}
            style={{ animationDelay: `${200 + index * 150}ms` }}
          >
            <h4>{cert.name}</h4>
            <p>{cert.credential}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certificates;