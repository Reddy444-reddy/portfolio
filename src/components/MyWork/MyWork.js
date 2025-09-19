 import React from 'react';
import './MyWork.css';

const projects = [
  {
    id: 1,
    image: '/img1.jpg',
    alt: 'Educational Website',
  },
  {
    id: 2,
    image: '/img2.jpg',
    alt: 'Music Platform',
  },
  {
    id: 3,
    image: '/img3.jpg',
    alt: 'Movie Dashboard',
  },
  {
    id: 4,
    image: '/img4.jpg',
    alt: 'Metaverse Site',
  },
  {
    id: 5,
    image: '/img5.png',
    alt: 'Dental Website',
  },
  {
    id: 6,
    image: '/img6.png',
    alt: 'MyWork Theme',
  },
];

const MyWork = () => {
  return (
    <section id='work' className="MyWork-section">
      <h2 className="MyWork-title">
        My <span>latest work</span>
      </h2>
      <div className="MyWork-grid">
        {projects.map((project) => (
          <div className="MyWork-item" key={project.id}>
            <img src={project.image} alt={project.alt} />
          </div>
        ))}
      </div>
      <p className="show-more">Show More →</p>
    </section>
  );
};

export default MyWork;