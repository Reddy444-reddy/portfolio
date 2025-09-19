 import React from 'react';
import './Services.css';

const services = [
  { id: '01', title: 'Web design' },
  { id: '02', title: 'Graphics design' },
  { id: '03', title: 'Social media' },
  { id: '04', title: 'App design' },
  { id: '05', title: 'Digital marketing' },
  { id: '06', title: 'Content writing' },
];

const Services = () => {
  return (
    <div id='services' className="services-section">
      <h2 className="services-title">
        My <span>Services</span>
      </h2>
      <div className="services-grid">
        {services.map((service) => (
          <div className="service-card" key={service.id}>
            <h3 className="service-id">{service.id}</h3>
            <h4 className="service-name">{service.title}</h4>
            <p className="service-desc">
              Web development is the process of building, programming...
            </p>
            <a href="#" className="read-more">
              Read More →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;