import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
<footer className="footer">
  <div className="footer-text">
    <p>2026 <span>Shah Fahad</span>.All Rights Reserved.</p>
  </div>
  <div className='links'>
    <a href="https://github.com/ShahFahad736/js-project" className='btn'>GitHub</a>
    <a href='mailto:sf175124@gmail.com' className='btn'>Email</a>
    <a href='https://www.linkedin.com/in/shah-fahad-b31779407' className='btn'>Linked In</a>
  </div>
  <div className="footer-iconTop">
    <a href="#Contact">
       <span className="arrow">↑</span>
    </a>
  </div>
</footer>

  )
}

export default Footer