import React from 'react';
import './Home.css';

const Home = () => {
  return (
    <>
      {/* Full-width Header on top */}
      <header className="site-header">
        <div className="header-inner">
          <div className="logo">SHELICO</div>
          <nav className="navigation">
            <a href="#home" className="nav-link">Home</a>
            <a href="#services" className="nav-link">Services</a>
            <a href="#about" className="nav-link">About</a>
            <a href="#login" className="nav-link">Login</a>
          </nav>
        </div>
      </header>

      <div className="homepage">
      {/* Hero Banner Section */}
      <section className="hero-banner">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-quote">"Your Health, Your Voice, Your Story"</h1>
            <h2 className="hero-tagline">You Deserve Care.</h2>
            <button className="cta-button">Get Support</button>
          </div>
          <div className="hero-visual">
            <div className="floating-circle circle-1"></div>
            <div className="floating-circle circle-2"></div>
            <div className="floating-circle circle-3"></div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services-section">
        <h2 className="section-title">OUR SERVICES</h2>
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">💬</div>
            <h3>Health Queries</h3>
            <p>Get reliable answers to your health questions from experts</p>
          </div>
          <div className="service-card">
            <div className="service-icon">📋</div>
            <h3>Myth Cards</h3>
            <p>Bust common health myths with evidence-based information</p>
          </div>
          <div className="service-card">
            <div className="service-icon">📞</div>
            <h3>Health Helpline</h3>
            <p>Access emergency health support and guidance</p>
          </div>
          <div className="service-card">
            <div className="service-icon">📖</div>
            <h3>Story Board</h3>
            <p>Share and read inspiring health journeys and experiences</p>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="about-section">
        <div className="about-content">
          <h2 className="section-title">ABOUT US</h2>
          <p className="about-description">
            Shelico is a platform dedicated to empowering women through knowledge, support, and community.  
            We provide a safe space where women can seek reliable health information, share their experiences, 
            and access expert guidance. Because every woman deserves to be heard, informed, and uplifted.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <h3>Shelico</h3>
            <p>Empower: Educate, Elevate</p>
            <p>A safe space for women's health discussions, support, and resources.</p>
          </div>
          <div className="footer-services">
            <h4>Services</h4>
            <ul>
              <li>Query Posting</li>
              <li>Myth Cards</li>
              <li>Health Helpline Numbers</li>
              <li>Storyboard</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>©2026, Shelico. All rights reserved.</p>
        </div>
      </footer>
      </div>
    </>
  );
};

export default Home;