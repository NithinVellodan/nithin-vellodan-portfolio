import React from "react";
import "./Hero.css";

const Hero: React.FC = () => {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Hi, I'm <span className="highlight">Nithin Vellodan</span>
            </h1>
            <h2 className="hero-subtitle">React Native Developer</h2>
            <p className="hero-description">
              Well-qualified Mobile App Developer with 2.3+ years of experience
              in building cross-platform mobile applications for iOS and
              Android. Passionate about creating innovative solutions and
              delivering exceptional user experiences.
            </p>
            <div className="hero-buttons">
              <button onClick={scrollToContact} className="btn btn-primary">
                Get In Touch
              </button>
              <button
                onClick={() =>
                  document
                    .getElementById("projects")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="btn btn-secondary"
              >
                View My Work
              </button>
            </div>
            <div className="hero-contact">
              <p>
                <strong>Phone:</strong> +91 9961863784
              </p>
              <p>
                <strong>Email:</strong> nithinbabuvellodan@gmail.com
              </p>
            </div>
          </div>
          <div className="hero-image">
            <div className="profile-image-container">
              <img
                src="/src/assets/nithin-profile.jpeg"
                alt="Nithin Vellodan - React Native Developer"
                className="profile-image"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
