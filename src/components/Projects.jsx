import React, { useState } from 'react';
import portfolio1 from '../data/portfolio1.png';
import portfolio2 from '../data/portfolio2.png';
import portfolio3 from '../data/portfolio3.png';
import freelance from '../data/freelance.png';

const Projects = () => {
  const [filter, setFilter] = useState('all');
  
  const projectsData = [
    {
      id: 1,
      title: "Frontend Developer Portfolio",
      role: "Frontend Developer",
      description: "A modern and fully responsive portfolio built with React. Includes introduction, skills, projects, and contact sections.",
      image: portfolio1,   // ✅
      technologies: ["React", "JavaScript", "CSS3", "HTML5", "Vite"],
      category: "React",
      githubUrl: "https://github.com/zainab-artist/my-portfolio.git",
      liveUrl: "https://my-portfolio-pink-kappa-92.vercel.app/",
      problem: "Need to professionally showcase frontend projects and skills online to attract job opportunities",
      solution: "Designed and developed an interactive portfolio with React and modern design to effectively display skills and projects",
      outcome: "Professional presentation of skills, positive feedback, and better job opportunities"
    },
    {
      id: 2,
      title: "React Developer Portfolio",
      role: "React Developer",
      description: "An interactive modern portfolio with contact form, rating system, and filterable project gallery.",
      image: portfolio2,   // ✅
      technologies: ["React", "Vite", "JavaScript", "CSS3", "Framer Motion", "Lucide React"],
      category: "React",
      githubUrl: "https://github.com/zainab-artist/my-portfolio2.git",
      liveUrl: "https://my-portfolio2-eta-murex.vercel.app/",
      problem: "Creating an engaging and interactive user experience to showcase projects with advanced features",
      solution: "Developed a dynamic portfolio with smooth animations, validated contact form, and advanced filter system",
      outcome: "Built an interactive showcase demonstrating skills with modern React libraries"
    },
    {
      id: 3,
      title: "Personal Portfolio - Frontend Developer",
      role: "Frontend Developer",
      description: "A modern and interactive portfolio built with React that showcases my skills and projects.",
      image: portfolio3,   // ✅
      technologies: ["React.js", "React Router DOM", "CSS3", "JavaScript (ES6+)", "Vite"],
      category: "React",
      githubUrl: "https://github.com/zainab-artist/my-portfolio3.git",
      liveUrl: "https://my-portfolio3-rouge.vercel.app/",
      problem: "Need a professional portfolio with theme switching, responsive design, and advanced navigation",
      solution: "Implemented a portfolio with React Router for routing, CSS Variables for theme switching, and fully responsive design",
      outcome: "Created a professional platform to showcase growth and progress in learning React"
    },
    {
      id: 4,
      title: "Freelance Invoice & Client Manager",
      role: "JavaScript Developer",
      description: "A web app for freelancers to manage clients and track invoices.",
      image: freelance,   // ✅
      technologies: ["JavaScript", "HTML5", "CSS3", "LocalStorage", "Modular JS"],
      category: "JavaScript",
      githubUrl: "https://github.com/zainab-artist/freelance--manager.git",
      liveUrl: "https://zainab-artist.github.io/freelance--manager/",
      problem: "Freelancers need a simple and efficient system to manage clients, invoices, and payment tracking",
      solution: "Developed a pure JavaScript web app to manage clients, create invoices, and provide a statistics dashboard",
      outcome: "A practical solution for freelance business management that saves time and increases organization"
    }
  ];

  const filteredProjects = filter === 'all' 
    ? projectsData 
    : projectsData.filter(project => project.category === filter);


return (
    <section className="projects section" id="projects">
      <div className="container">
        <h2 className="section-title">My Projects</h2>
        
        <div className="projects-filter">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`} 
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button 
            className={`filter-btn ${filter === 'React' ? 'active' : ''}`} 
            onClick={() => setFilter('React')}
          >
            React
          </button>
          <button 
            className={`filter-btn ${filter === 'JavaScript' ? 'active' : ''}`} 
            onClick={() => setFilter('JavaScript')}
          >
            JavaScript
          </button>
        </div>
        
        <div className="projects-grid">
          {filteredProjects.map(project => (
            <div key={project.id} className="project-card">
              <div className="project-image-container">
                <img 
                  src={project.image} 
                  alt={`${project.title} project - ${project.description}`} 
                  className="project-image"
                  loading="lazy"
                />
                <div className="project-overlay">
                 <div className="project-links">
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="project-link live-demo" aria-label="Live Demo">
                <img src="https://cdn-icons-png.flaticon.com/512/545/545783.png" alt="Live Demo" width="20" height="20" />
                <span>Live Demo</span>
                </a>
  
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="project-link github-repo" aria-label="GitHub">
                <img src="https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png" alt="GitHub" width="20" height="20" />
                <span>View Code</span>
                </a>
                </div>
                </div>
              </div>
              
              <div className="project-content">
                <div className="project-header">
                  <h3 className="project-title">{project.title}</h3>
                  <span className="project-role">{project.role}</span>
                </div>
                
                <p className="project-description">{project.description}</p>
                
                <div className="project-tech">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">{tech}</span>
                  ))}
                </div>
                
                <div className="project-details">
                  <h4>Challenge → Solution → Outcome</h4>
                  <div className="detail-item">
                    <strong>Challenge:</strong> {project.problem}
                  </div>
                  <div className="detail-item">
                    <strong>Solution:</strong> {project.solution}
                  </div>
                  <div className="detail-item">
                    <strong>Outcome:</strong> {project.outcome}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
