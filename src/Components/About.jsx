import React from 'react';
import './About.css';
// 1. IMPORT the image from your assets folder
import profileImg from '../assets/photo.jpg'; 

const About = () => {
  return (
    <section className="about-section">
      <div className="about-container">
        <h2 className="about-heading">About Me</h2>
        
        <div className="about-content">
          <div className="about-image-wrapper">
            {/* 2. USE the imported variable name inside curly braces */}
            <img 
              src={profileImg} 
              alt="Rambhupal Reddy" 
              className="profile-photo" 
            />
          </div>

          <div className="about-text">
            <p>
              Hi! I'm <strong>Rambhupal Reddy</strong>, a passionate <strong>Full Stack Developer</strong> based in Anantapur. 
              With a background in <strong>Mechanical Engineering</strong>, I bring a unique problem-solving 
              perspective to the world of software development.
            </p>
            <p>
              I specialize in building scalable web applications using the <strong>MERN stack</strong> and have a 
              strong interest in <strong>Front End Development</strong>. My goal is to bridge the gap between 
              complex engineering logic and user-friendly digital experiences.
            </p>
            <p>
              Currently, I am focused on mastering modern web technologies and building impactful 
              projects that solve real-world problems.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;