import React from 'react';
import ContactForm from './ContactForm'; 

const Contact = () => {
  return (
    <section className="contact section" id="contact">
      <div className="container">
        <h2 className="section-title">Contact Me</h2>
        
        <div className="contact-content">
          <div className="contact-info">
            <h3>Let’s Connect! 👋</h3>
            <p>
              I’m open to internships, collaborations, and freelance projects. Feel free to reach out I’d love to hear from you. I’m always excited to discuss new ideas, share knowledge, and help bring web projects to life. Whether it’s building responsive, user-friendly interfaces or experimenting with modern React features.

            </p>
            
           <div className="contact-details">
              <div className="contact-item">
                <img 
                  src="https://cdn-icons-png.flaticon.com/512/561/561127.png" 
                  alt="Email" 
                  className="contact-icon"
                />
                <div className="contact-text">
                  <span className="contact-label">Email</span>
                  <span className="contact-value">zainabhaidari246@gmail.com</span>
                </div>
              </div>
              
              <div className="contact-item">
                <img 
                  src="https://cdn-icons-png.flaticon.com/512/561/561188.png" 
                  alt="Phone" 
                  className="contact-icon"
                />
                <div className="contact-text">
                  <span className="contact-label">Phone</span>
                  <span className="contact-value">+93 792 203 660</span>
                </div>
              </div>
              
              <div className="contact-item">
                <img 
                  src="https://cdn-icons-png.flaticon.com/512/684/684908.png" 
                  alt="Location" 
                  className="contact-icon"
                />
                <div className="contact-text">
                  <span className="contact-label">Address</span>
                  <span className="contact-value">Kabul Afghanistan</span>
                </div>
              </div>
            </div>
            
            <div className="social-links">
              <h4>Follow me on social media:</h4>
           <div className="social-icons">
  <a href="https://github.com/zainab-artist" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub">
    <img src="https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png" alt="GitHub" width="30" height="30" />
  </a>

  <a href="https://www.linkedin.com/in/zainab-haidari-796148384/" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">
    <img src="https://content.linkedin.com/content/dam/me/business/en-us/amp/brand-site/v2/bg/LI-Logo.svg.original.svg" alt="LinkedIn" width="30" height="30" />
  </a>

  <a href="https://www.instagram.com/zainab_8210" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Instagram">
    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Instagram_logo_2016.svg/768px-Instagram_logo_2016.svg.png" alt="Instagram" width="30" height="30" />
  </a>

  <a href="https://twitter.com/yourusername" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Twitter">
    <img src="https://abs.twimg.com/responsive-web/client-web/icon-ios.b1fc727a.png" alt="Twitter" width="30" height="30" />
  </a>
</div>
            </div>
          </div>
          
          <div className="contact-form-container">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;