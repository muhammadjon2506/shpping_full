import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchSliders } from '../../redux/slice/sliderSlice';
import { Link } from 'react-router-dom';
import './Slider.css';

const Slider = () => {
  const dispatch = useDispatch();
  const { data: sliders, status } = useSelector(state => state.sliders);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    dispatch(fetchSliders());
  }, [dispatch]);

  useEffect(() => {
    if (sliders.length > 0) {
      const timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % sliders.length);
      }, 5000); // 5 soniyada bir marta o'zgaradi

      return () => clearInterval(timer);
    }
  }, [sliders.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + sliders.length) % sliders.length);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % sliders.length);
  };

  if (status === "loading") {
    return <div className="slider-loading">Slider yuklanmoqda...</div>;
  }

  if (status === "failed" || sliders.length === 0) {
    return null;
  }

  return (
    <div className="slider-container">
      <div className="slider">
        {sliders.map((slide, index) => (
          <div
            key={slide.id}
            className={`slide ${index === currentSlide ? 'active' : ''}`}
            style={{
              backgroundImage: `url(${slide.image})`,
            }}
          >
            <div className="slide-content">
              <h2 className="slide-title">{slide.title}</h2>
              <p className="slide-description">{slide.description}</p>
              <Link to={slide.link} className="slide-button">
                {slide.buttonText}
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation buttons */}
      <button className="slider-btn prev" onClick={goToPrevious}>
        &#8249;
      </button>
      <button className="slider-btn next" onClick={goToNext}>
        &#8250;
      </button>

      {/* Dots indicator */}
      <div className="slider-dots">
        {sliders.map((_, index) => (
          <button
            key={index}
            className={`dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default Slider;
