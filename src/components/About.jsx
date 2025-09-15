import React from 'react';

const About = () => {
  return (
    <section className="about section" id="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        
        <div className="about-content">
          <div className="about-text">
            <div className="about-card">
              <h3>Career Goals</h3>
              <p>
                I am looking for a <strong>frontend development internship</strong>  
                 to expand my skills in a professional environment and gain hands-on experience.
              </p>
            </div>
            
            <div className="about-card">
              <h3>Work Philosophy</h3>
              <p>
                I believe that <strong>teamwork</strong>, <strong>problem solving</strong>, 
                and <strong>continuous learning</strong> are the foundation of success. 
                Clean code should not only work, but also be understandable and maintainable.
              </p>
            </div>
            
            
            </div>
          </div>
          
          <div className="about-skills">
            <h3>Technical Skills</h3>
            <div className="skills-grid">
              <div className="skill-category">
                <h4>Frontend</h4>
                <div className="skills">
                  <span className="skill-tag">HTML5</span>
                  <span className="skill-tag">CSS3</span>
                  <span className="skill-tag">JavaScript (ES6+)</span>
                  <span className="skill-tag">React</span>
                  <span className="skill-tag">Responsive Design</span>
                </div>
              </div>
              
              <div className="skill-category">
                <h4>Tools</h4>
                <div className="skills">
                  <span className="skill-tag">Git</span>
                  <span className="skill-tag">Vite</span>
                  <span className="skill-tag">NPM</span>
                  <span className="skill-tag">Figma</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      
    </section>
  );
};

export default About;