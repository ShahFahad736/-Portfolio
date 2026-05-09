import React from 'react'
import './Educa.css'

function Education() {
    const educationdata = [
        {
          year:'2023 - 2025',
          degree: 'FSc pre-medical',
          institute:'Govt.Higher Secondary school Ismaila Swabi'
        },
        {
          year:'2022 - 2023',
          degree: 'Matric science',
          institute:'Govt.Higher Secondary school Ismaila Swabi'
        },
        {
          year:'2025 - 2026',
          degree: 'DIT Diploma Information Technology',
          institute:"The bright future Academy"
        },
    ]
  return (
    <div className='education'>
        <h2 className='education-tatile' id="Education">My<span>Education</span></h2>
        <div className='education-container'>
            {educationdata.map((edu,index)=>(
                <div className='box'key={index}>
                <div className='education-year'>{edu.year}</div>
                <div education-content>
                    <h3>{edu.degree}</h3>
                    <p className='institute'>{edu.institute}</p>
                    </div>
                </div>
            ))}
        </div>
      
    </div>
  )
}

export default Education
