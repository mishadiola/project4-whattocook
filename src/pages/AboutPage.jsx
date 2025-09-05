import React from "react";
import "../styles/AboutPage.css";

const AboutPage = () => {
  const features = [
    {
      icon: "🔍",
      title: "Smart Search",
      description: "Find recipes by ingredients you have at home",
    },
    {
      icon: "❤️",
      title: "Save Favorites",
      description: "Build your personal recipe collection",
    },
    {
      icon: "🌍",
      title: "Global Cuisine",
      description: "Discover dishes from around the world",
    },
  ];

  const stats = [
    { number: "1000+", label: "Recipes Available" },
    { number: "25+", label: "Cuisine Types" },
    { number: "∞", label: "Cooking Inspiration" },
    { number: "100%", label: "Free Forever" },
  ];

  const teamMembers = [
    {
      name: "TheMealDB",
      role: "Recipe Database",
      description: "Providing thousands of free recipes",
      link: "https://www.themealdb.com/api.php",
    },
    {
      name: "React Team",
      role: "Frontend Framework",
      description: "Making interactive UIs possible",
      link: "https://reactjs.org",
    },
    {
      name: "Vite",
      role: "Build Tool",
      description: "Lightning fast development experience",
      link: "https://vitejs.dev",
    },
  ];

  return (
    <div className="about-page">
      {}
      <div className="animated-background">
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
        <div className="floating-shape shape-3"></div>
        <div className="floating-shape shape-4"></div>
      </div>

      {}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">About Us</div>
          <h1 className="hero-title">
            <span className="title-what">What</span>
            <span className="title-to">To</span>
            <span className="title-cook">Cook</span>
          </h1>
          <p className="hero-subtitle">
            Transform your kitchen ingredients into culinary masterpieces! We're
            your personal cooking companion, helping you discover amazing
            recipes from ingredients you already have at home.
          </p>
          <div className="hero-decoration">
            <span className="decoration-emoji"> 🍳</span>
            <span className="decoration-emoji">🥘</span>
            <span className="decoration-emoji">🍝</span>
            <span className="decoration-emoji">🥗 </span>
            <span className="decoration-emoji">🍰</span>
          </div>
        </div>
      </section>

      {}
      <section className="stats-section">
        <div className="stats-container">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="stat-card"
              style={{ "--delay": `${index * 0.2}s` }}
            >
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {}
      <section className="features-section">
        <div className="section-header">
          <h2 className="section-title">Why Choose What To Cook?</h2>
          <p className="section-subtitle">
            We make cooking accessible, fun, and inspiring for everyone
          </p>
        </div>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div
              key={index}
              className="feature-card"
              style={{ "--delay": `${index * 0.1}s` }}
            >
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
              <div className="feature-glow"></div>
            </div>
          ))}
        </div>
      </section>

      {}
      <section className="mission-section">
        <div className="mission-content">
          <div className="mission-text">
            <h2 className="mission-title">Our Mission</h2>
            <p className="mission-description">
              We believe cooking should be joyful, not stressful. Our mission is
              to eliminate the "What should I cook?" dilemma by helping you
              discover delicious recipes using ingredients you already have. No
              more food waste, no more empty fridges, just endless culinary
              possibilities at your fingertips!
            </p>
            <div className="mission-values">
              <div className="value-item">
                <span className="value-icon">🌱</span>
                <span className="value-text">Reduce Food Waste</span>
              </div>
              <div className="value-item">
                <span className="value-icon">💡</span>
                <span className="value-text">Inspire Creativity</span>
              </div>
              <div className="value-item">
                <span className="value-icon">🎯</span>
                <span className="value-text">Simplify Cooking</span>
              </div>
            </div>
          </div>
          <div className="mission-visual">
            <div className="visual-circle">
              <div className="visual-emoji">👨‍🍳</div>
            </div>
          </div>
        </div>
      </section>

      {}
      <section className="credits-section">
        <div className="section-header">
          <h2 className="section-title">Powered By Amazing Tools</h2>
          <p className="section-subtitle">
            What To Cook is made possible by these incredible technologies and
            services
          </p>
        </div>
        <div className="credits-grid">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="credit-card"
              style={{ "--delay": `${index * 0.15}s` }}
            >
              <div className="credit-header">
                <h3 className="credit-name">{member.name}</h3>
                <span className="credit-role">{member.role}</span>
              </div>
              <p className="credit-description">{member.description}</p>
              <a
                href={member.link}
                target="_blank"
                rel="noopener noreferrer"
                className="credit-link"
              >
                Learn More →
              </a>
              <div className="credit-glow"></div>
            </div>
          ))}
        </div>
      </section>

      {}
      <section className="cta-section">
        <div className="cta-content">
          {/* About the developer: I created this project inspired by my mom, who always finds random ingredients in the fridge and turns them into something delicious. This app is my way of sharing that creativity with everyone. */}
          <h2 className="cta-title">About the Developer</h2>
          <p className="cta-description">
            Hi! I'm Mish, the developer behind What To Cook. I made this app
            because I was inspired by my mom, who can magically turn whatever
            ingredients she finds in the fridge into tasty meals. I wanted to
            create a tool that helps everyone experience that same joy and
            creativity in cooking.
          </p>
          <div className="cta-buttons">
            {/* Optional actions, like exploring recipes */}
            <button className="cta-primary">
              <span className="btn-icon">🍳</span>
              Explore Recipes
            </button>
            <button className="cta-secondary">
              <span className="btn-icon">❤️</span>
              My Favorites
            </button>
          </div>
        </div>
      </section>

      {}
      <footer className="about-footer">
        <div className="footer-content">
          <p className="footer-text">
            Built with <span className="heart">❤️</span> using React + Vite
          </p>
          <p className="footer-text">
            Made for food lovers, by a food lover 🍴
          </p>
        </div>
      </footer>
    </div>
  );
};

export default AboutPage;
