import React from 'react';
import { projectsDetails } from '../data';
import useOnScreen from '../hooks/useOnScreen';
import { FaLink, FaGithub } from 'react-icons/fa';

const ProjectCard = ({ project, index }) => {
  const [ref, isVisible] = useOnScreen({ threshold: 0.1, triggerOnce: true });

  return (
    <div ref={ref} className={`project-card ${isVisible ? 'fade-in-up' : ''}`} style={{ animationDelay: `${index * 150}ms` }}>
      <div className="project-header">
        <h3 className="project-title">{project.title}</h3>
        <div className="project-links">
          {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"><FaLink /></a>}
          {project.sourceUrl && <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer"><FaGithub /></a>}
        </div>
      </div>
      <p className="project-tools">{project.tools}</p>
      <ul>
        {project.description.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="section">
      <div className="section-container">
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">
          {projectsDetails.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;