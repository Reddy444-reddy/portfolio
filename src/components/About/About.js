import React from 'react';
import './About.css'; // Assuming you have a CSS file for styling
const About = () => {
  return (
    <div id='about' className='about'>
        <div className='about-title'>
            <h1>About Me</h1>
            <img src="" alt="" />
        </div>
        <div className="about-section">
            <div className="about-left">
                <img src="./profile_img.jpg" alt="" />
            </div>
            <div className="about-right">
                <div className="about-para">
                    <p>Seeking a challenging position to utilize my technical skills and abilities in an esteemed 
organization ,that offers professional growth besides being innovative, resourceful by offering 
smart contributions for mutual growth</p>
                    <p>My passion for frontend development is not only reflected in my extensive experience but also in the enthusiasm and dedication I bring to each project</p>
                </div>
                <div className="about-skills">
                    <div className="about-skill">
                        <p>HTML & CSS</p>
                        <hr style={{width: '80%'}} />
                    </div>
                     <div className="about-skill">
                        <p>React JS</p>
                        <hr style={{width: '80%'}} />
                    </div>
                     <div className="about-skill">
                        <p>JavaScript</p>
                        <hr style={{width: '80%'}} />
                    </div>
                      
                </div>
            </div>
                 
        </div>
        <div className="about-achivements">
            <div className="about-achivemrnt">
                <h2>1+</h2>
                <p>YEARS OF EXPERIENCE</p>
                
            </div>
            <hr />
             <div className="about-achivemrnt">
                <h2>10+</h2>
                <p>PROJECTS COMPLETED</p>
                
            </div>
            <hr />
              <div className="about-achivemrnt">
                <h2>5+</h2>
                <p> HAPPY CLIENTS </p>
                
            </div>
        </div>

    </div>
  )
}

export default About