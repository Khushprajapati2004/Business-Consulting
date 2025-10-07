import React from 'react';
import './servicegrid.scss';
import Icon1 from '../../assets/service/Icon1.svg'
import Icon2 from '../../assets/service/icon2.svg'
import Icon3 from '../../assets/service/icon3.svg'
import Icon4 from '../../assets/service/icon4.svg'
import Icon5 from '../../assets/service/icon5.svg'
import Icon6 from '../../assets/service/icon6.svg'


const services = [
  {
    id: 1,
    title: 'Marketing Strategy',
    description:
      'Suscipit feugiat purus ac nunc amet. Id pulvinar arcu nibh orci non rhoncus lobortis',
    icon: Icon1,
    active: true,
  },
  {
    id: 2,
    title: 'Financial Management',
    description:
      'Sed lorem ut nulla tortor sit eget felis. Sit aliquet elementum ac nibh lorem nulla',
    icon: Icon2,
  },
  {
    id: 3,
    title: 'Business Strategy',
    description:
      'Vitae aliquam malesuada varius felis. Risus aliquam aliquam consequat habitant',
    icon: Icon3,
  },
  {
    id: 4,
    title: 'Sales and Marketing',
    description:
      'Suscipit feugiat purus ac nunc amet. Id pulvinar arcu nibh orci non rhoncus lobortis id neque.',
    icon: Icon4,
  },
  {
    id: 5,
    title: 'Digital Technology',
    description:
      'Suscipit feugiat purus ac nunc amet. Id pulvinar arcu nibh orci non rhoncus lobortis id neque.',
    icon: Icon5,
  },
  {
    id: 6,
    title: 'Human Resources',
    description:
      'Suscipit feugiat purus ac nunc amet. Id pulvinar arcu nibh orci non rhoncus lobortis id neque.',
    icon: Icon6,
  },
];

const ServiceGrid = () => {
  return (
    <section className="services container">
      <div className="services-grid">
        {services.map((service) => (
          <div
            key={service.id}
            className={`service-card ${service.active ? 'active' : ''}`}
          >
            <div className="icon">
              <img src={service.icon} alt={service.title} />
            </div>
            <h3 className='font-albert'>{service.title}</h3>
            <p className='font-albert'>{service.description}</p>
            <button className="details-btn font-albert">
              Details <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4.16675 10H15.8334" stroke="#F7F6F6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M10 4.16675L15.8333 10.0001L10 15.8334" stroke="#F7F6F6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
              </svg>

            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServiceGrid;
