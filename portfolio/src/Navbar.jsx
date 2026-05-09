import React from 'react'
import './App.css'

function Navbar() {
  return (
    <div className='header'>
    
       <h2 className='tatile'>Portfolio</h2>
         <navbar className="navbar">
          <a href='#Home'>Home</a>
          <a href='#About'>About</a>
          <a href='#Education'>Education</a>
           <a href='#Skills'>Skills</a>
          <a href='#Projects'>Projects</a>
          <a href='#Contact'>Contact</a>
         </navbar>
      </div>
    )
  }

export default Navbar
