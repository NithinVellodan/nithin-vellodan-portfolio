import React from "react";
import "./About.css";

const About: React.FC = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            My professional journey and experience
          </p>
        </div>

        <div className="about-content">
          <div className="about-text">
            <h3>Professional Summary</h3>
            <p>
              Well-qualified Mobile App Developer familiar with a wide range of
              programming utilities and languages. Knowledgeable about Mobile
              Application development requirements. Handles any part of the
              process with ease. Collaborative team player with excellent
              technical abilities offering 2.3 years of related experience.
            </p>
          </div>

          <div className="experience-timeline">
            <h3>Professional Experience</h3>

            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h4>Mobile App Developer</h4>
                <p className="company">Tegain Private Limited</p>
                <p className="duration">July 2023 - Present</p>
                <ul>
                  <li>
                    Building cross-platform mobile applications for iOS and
                    Android
                  </li>
                  <li>Experience with React Native core components and APIs</li>
                  <li>Proficiency in React Native CLI and Expo</li>
                  <li>
                    Understanding of mobile design principles and guidelines for
                    both Android and iOS
                  </li>
                  <li>
                    Experience with collaborative workflows using GitHub,
                    GitLab, or Bitbucket
                  </li>
                  <li>Proficiency in using Git for version control</li>
                </ul>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h4>Fullstack Developer Intern</h4>
                <p className="company">Tegain Private Limited</p>
                <p className="duration">Aug 2022 - May 2023</p>
                <ul>
                  <li>
                    Developed interactive user interfaces using React.js and
                    Django
                  </li>
                  <li>Created reusable components for web applications</li>
                  <li>
                    Implemented responsive designs and mobile-friendly features
                  </li>
                  <li>Assisted in troubleshooting and debugging issues</li>
                  <li>
                    Collaborated with development team to implement new features
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="education">
            <h3>Education</h3>
            <div className="education-item">
              <h4>Bachelor of Technology (B.Tech.)</h4>
              <p className="institution">Kalam Technical University</p>
              <p className="duration">2018–2022</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
