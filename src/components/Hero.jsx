import React from 'react';
import { Link } from "react-scroll";
import { personalDetails } from '../data';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import useOnScreen from '../hooks/useOnScreen';

const Hero = () => {
  const [ref, isVisible] = useOnScreen({ threshold: 0.1 });

  return (
    <section id="hero" className="hero" ref={ref}>
      <div className={`hero-container ${isVisible ? 'fade-in-up' : ''}`}>
        <p className="hero-intro">Hi, my name is</p>
        <h1 className="hero-title">{personalDetails.name}</h1>
        <h2 className="hero-subtitle">I build things for the web.</h2>
        <p className="hero-description">
          I'm a student of Decision and Computing Sciences with a passion for building robust applications and analyzing data.
        </p>
        <div className="hero-contact">
          <a href={personalDetails.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a>
          <a href={personalDetails.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
          <a href={`mailto:${personalDetails.email}`} aria-label="Email"><FaEnvelope /></a>
        </div>
        <Link to="projects" smooth={true} duration={500} offset={-70} className="hero-cta-button">
          View My Work
        </Link>
      </div>
    </section>
  );
};

export default Hero;