import React, { useState, useEffect } from "react";
import Header from "../../components/header/Header";
import "./Home.css";
import { authAPI, slidesAPI } from "../../api/services";
import Loading from "../../components/Loading";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const HomePage = () => {
  const [user, setUser] = useState(null);
  const [slides, setSlides] = useState([]);
  const [loading, setLoading] = useState(true); 

  
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
       
        const slidesRes = await slidesAPI.getAll();
        setSlides(slidesRes.data);
        
        const token = localStorage.getItem("token");
        if (token) {
          try {
            const userRes = await authAPI.getCurrentUser();
            setUser(userRes.data.user);
          } catch (err) {
            console.error("User fetch error:", err);
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            setUser(null);
          }
        }
      } catch (err) {
        console.error("Data fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="home-page">
      <Header />

      <div className="welcome-section">
        <div className="container">
          <h1>Xush kelibsiz!</h1>
          {user ? (
            <div className="user-info">
              <h2>Salom, {user.name} {user.lastName}!</h2>
              <p>Email: {user.email}</p>
              <p>Bizning onlayn do'konimizga xush kelibsiz!</p>
            </div>
          ) : (
            <div className="guest-info">
              <h2>Salom, foydalanuvchi!</h2>
              <p>Eng yaxshi mahsulotlarni bizning do'konimizdan toping!</p>
              <div className="cta-buttons">
                <a href="/products" className="btn btn-primary">Mahsulotlarni ko'rish</a>
                <a href="/login" className="btn btn-secondary">Kirish</a>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="slider-container">
        {loading ? (
          <Loading message="Slaydlar yuklanmoqda..." />
        ) : slides.length > 0 ? (
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            loop={true}
            className="home-swiper"
          >
            {slides.map((slide) => (
              <SwiperSlide key={slide.id}>
                <div className="slide">
                  <img src={slide.image} alt={`slide-${slide.id}`} />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <p>Slaydlar mavjud emas</p>
        )}
      </div>
    </div>
  );
};

export default HomePage;
