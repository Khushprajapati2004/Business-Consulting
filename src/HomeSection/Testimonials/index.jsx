import React, { useState } from 'react';
import Img from '../../assets/TestimonialImg.svg';
import './Testimonials.scss';

const Testimonials = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Lorene Hudson",
      role: "CEO / Ritchie Group",
      text: "Suscipit feugiat purus ac nunc amet. Id pulvinar arcu nibh orci non rhoncus lobortis id neque. Sed lorem ut nulla tortor sit eget felis. Integer malesuada curabitur vel interdum leo justo at ultricies. Sit aliquet tempus elementum ac nibh lorem nulla morbi...",
      image: Img
    },
    {
      id: 2,
      name: "John Smith",
      role: "CTO / Tech Solutions",
      text: "Amazing service and support! The team went above and beyond to deliver exceptional results. Highly recommended for anyone looking for professional solutions.",
      image: Img
    },
    {
      id: 3,
      name: "Sarah Johnson",
      role: "Marketing Director / Brand Co",
      text: "Outstanding work ethic and attention to detail. They transformed our digital presence and helped us achieve our business goals efficiently.",
      image: Img
    },
    {
      id: 4,
      name: "Michael Brown",
      role: "Founder / Startup Inc",
      text: "Professional, reliable, and innovative. The results exceeded our expectations and the collaboration was seamless throughout the project.",
      image: Img
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div className='Testimonial'>
      <section className='main-testimonial container font-albert'>
        
        {/* Image Section */}
        <div className="testimonial-image">
          <img 
            src={testimonials[currentSlide].image} 
            alt={`Testimonial-${testimonials[currentSlide].name}`} 
          />
        </div>

        {/* Content Section */}
        <div className="testimonial-content">
          <h2>Testimonials</h2>

          <div className="testimonial-slider">
            <div 
              className="slider-track"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={testimonial.id} className="slide">
                  <p>{testimonial.text}</p>

                  <div className='subject'>
                    <h4>{testimonial.name}</h4>
                    <span>{testimonial.role}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quote SVG */}
          <svg 
            width="66" 
            height="57" 
            viewBox="0 0 66 57" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className="quote-svg"
          >
            <path d="M52.3286 0H66L52.14 28.8298H66V57H37.8086V28.8298L52.3286 0ZM14.4257 0H28.1914L14.2371 28.8298H28.1914V57H0V28.8298L14.4257 0Z" fill="#000D51" />
          </svg>

          {/* Navigation Controls */}
          <div className="slider-controls">
            <button className="nav-btn prev-btn" onClick={prevSlide}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 18L9 12L15 6" stroke="#000D51" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            
            <div className="slider-dots">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`dot ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => goToSlide(index)}
                />
              ))}
            </div>

            <button className="nav-btn next-btn" onClick={nextSlide}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 18L15 12L9 6" stroke="#000D51" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;