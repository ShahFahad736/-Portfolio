import React from 'react'
import './About.css'

function About() {
  return (
  <section className='about-section' id="About">
     <div className='img'>
              <img src='fahad.png' alt='shahfahad'/>
            </div>
            <div className='content'>
              <h2 className='heading'>About <span>Me</span></h2>
              <h3>Frontend Developer</h3>
              <p>I'm Shah Fahad, a Frontend Developer in pakistan.
                I create modern and responsive websites using React.js, JavaScript, and CSS.
                I enjoy turning ideas into clean, user-friendly designs that actually work.
              </p>
              <a href='#about' className='btn'>About Me</a>
            </div>

  </section>
  )
}

export default About
