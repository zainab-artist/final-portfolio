import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">

        
          <div className="footer-info">
            <h3>Zainab Portfolio</h3>
            <p>React Frontend Developer passionate about creating beautiful and user-friendly web experiences.</p>
          </div>
          
          
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Me</Link></li>
              <li><Link to="/projects">Projects</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          

          <div className="footer-contact">
            <h4>Contact Me</h4>
            <div className="contact-details">
              <div className="contact-item">
                <img src="https://cdn-icons-png.flaticon.com/512/561/561127.png" alt="Email" width="20" height="20" />
                <span>zainabhaidari246@gmail.com</span>
              </div>
              <div className="contact-item">
                <img src="https://cdn-icons-png.flaticon.com/512/561/561188.png" alt="Phone" width="20" height="20" />
                <span>+93 792 203 660</span>
              </div>
            </div>
            
            <div className="social-links">
              <h4>Follow me on social media:</h4>
              <div className="social-icons">
                <a href="https://github.com/zainab-artist" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <img src="https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png" alt="GitHub" width="24" height="24" />
                </a>
                <a href="https://www.linkedin.com/in/zainab-haidari-796148384/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <img src="https://content.linkedin.com/content/dam/me/business/en-us/amp/brand-site/v2/bg/LI-Logo.svg.original.svg" alt="LinkedIn" width="24" height="24" />
                </a>
                <a href="https://www.instagram.com/zainab_8210" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Instagram_logo_2016.svg/768px-Instagram_logo_2016.svg.png" alt="Instagram" width="24" height="24" />
                </a>
              </div>
            </div>
          </div>

        </div>
        
        
        <div className="footer-bottom">
          <p>&copy; {currentYear} Made with ❤️ by Zainab | All rights reserved</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;