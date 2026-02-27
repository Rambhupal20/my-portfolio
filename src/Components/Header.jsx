import React from 'react'
import './Header.css'

const Header = () => {
  return (
    <nav className="bg-container">
      <div className="head">Portfolio</div>
      <ul className="list-items">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
        {/* Clickable Download Link */}
        <li className="resume-item,resume-btn">
          <a 
            href="https://drive.google.com/file/d/1sZMyWLW8LNbVz7kZlDJWTC-0GqVZdtQ2/view?usp=sharing" 
            download="Rambhupal_Reddy_Resume.pdf"
            className="resume-btn"
          >
            Resume
          </a>
        </li>
      </ul>
    </nav>
  )
}

export default Header