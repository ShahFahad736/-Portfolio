import React from 'react'
import './Home.css'

function Home() {
  return (
    <div className='home-section' id='Home'>
       
        <div className="home-contant" >
            <h3>Hello, It's Me</h3>
            <h1>Shah Fahad</h1>
            <h3>And I'm a <span>Frontend Developer</span></h3>
            <p>I build fast & responsive websites using <span>React.js</span>, JavaScript & CSS.</p>
         
            </div>
            <div className='img'>
              <img src='fahad.png' alt='shahfahad'/>
            </div>
    </div>
  )
}

export default Home
