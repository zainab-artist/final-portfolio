import React from 'react';
import { Link } from 'react-router-dom';
import zainab from '../data/zainab.jpg'

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Hello, I'm <span className="text-primary">Zainab</span></h1>
            <p className="hero-subtitle">
              A Frontend React Developer who builds fast, accessible, and creative applications
            </p>
            <div className="hero-buttons">
              <Link to="/projects" className="btn btn-primary">
                <i className="fas fa-code"></i> View Projects
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                <i className="fas fa-paper-plane"></i> Contact Me
              </Link>
            </div>
          </div>
          <div className="hero-image">
            <img 
              src={zainab}
              alt="Zainab - Frontend React Developer" 
              width="300" 
              height="300" 
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;