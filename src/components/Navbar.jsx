import React, { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { navigationLinks, personalDetails } from "../data";
import { FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="navbar-container">
        <div className="navbar-logo">
          <Link to="hero" smooth={true} duration={500} spy={true} exact="true">
            {personalDetails.name}
          </Link>
        </div>
        <div className="navbar-links hidden md:flex">
          {navigationLinks.map((link) => (
            <Link key={link.to} activeClass="active" to={link.to} spy={true} smooth={true} offset={-70} duration={500}>
              {link.name}
            </Link>
          ))}
        </div>
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>
      {isOpen && (
        <div className="mobile-nav">
          {navigationLinks.map((link) => (
            <Link key={link.to} onClick={() => setIsOpen(false)} to={link.to} spy={true} smooth={true} offset={-70} duration={500}>
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;