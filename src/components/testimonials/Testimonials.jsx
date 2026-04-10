// src/components/Testimonials.jsx
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import "../assets/css/bootstrap.min.css";
import "../assets/css/fontawesome.min.css";
import "../assets/css/venobox.min.css";
import "../assets/css/animate.min.css";
import "../assets/css/keyframe-animation.css";
import "../assets/css/odometer.min.css";
import "../assets/css/nice-select.css";
import "../assets/css/daterangepicker.css";
import "../assets/css/swiper.min.css";
import "../assets/css/main.css";
import "../assets/css/weavers.css";

import pageHeaderBg from "../assets/img/bg-img/page-header-bg.png";
import shape1 from "../assets/img/shapes/page-header-shape-1.png";
import shape2 from "../assets/img/shapes/page-header-shape-2.png";
import shape3 from "../assets/img/shapes/page-header-shape-3.png";

import author1 from "../assets/img/images/testi-author-1.png";
import author2 from "../assets/img/images/testi-author-2.png";
import Navbar from "../navbar/Navbar";
import Footer from "../footer/Footer";

const testimonialData = [
  {
    name: "David H. Smith",
    role: "IT Student",
    image: author1,
    rating: 5,
    score: 4.7,
    feedback:
      "The course exceeded my expectations in every way. The materials were well-organized and easy to follow, making even the most complex concepts understandable.",
  },
  {
    name: "Alex Hailey",
    role: "IT Student",
    image: author2,
    rating: 5,
    score: 4.7,
    feedback:
      "The course exceeded my expectations in every way. The materials were well-organized and easy to follow, making even the most complex concepts understandable.",
  },
];

const Testimonials = () => {
  return (
    <>
      <title>Testimonials</title>
      <Navbar />
      <section className="page-header">
        <div className="bg-item">
          <div
            className="bg-img"
            style={{ backgroundImage: `url(${pageHeaderBg})` }}
          ></div>
          <div className="overlay"></div>
          <div className="shapes">
            <div className="shape shape-1">
              <img src={shape1} alt="shape" />
            </div>
            <div className="shape shape-2">
              <img src={shape2} alt="shape" />
            </div>
            <div className="shape shape-3">
              <img src={shape3} alt="shape" />
            </div>
          </div>
        </div>
        <div className="container">
          <div className="page-header-content">
            <h1 className="title">Testimonials</h1>
            <h4 className="sub-title">
              <a className="home" href="/">
                Home
              </a>
              <span className="icon">/</span>
              <a className="inner-page" href="/testimonials">
                Testimonials
              </a>
            </h4>
          </div>
        </div>
      </section>

      <section className="testimonial-section-2 pt-120 pb-120">
        <div className="container">
          <div className="section-heading text-center">
            <h4
              className="sub-heading wow fade-in-bottom"
              data-wow-delay="200ms"
            >
              <span className="heading-icon">
                <i className="fa-sharp fa-solid fa-bolt"></i>
              </span>
              Our Testimonials
            </h4>
            <h2
              className="section-title wow fade-in-bottom"
              data-wow-delay="400ms"
            >
              Feedback’s From Our Student
            </h2>
          </div>

          <div className="testi-carousel">
            <Swiper
              modules={[Pagination, Autoplay]}
              pagination={{ clickable: true }}
              spaceBetween={30}
              autoplay={{ delay: 3000, disableOnInteraction: false }}
              breakpoints={{
                768: { slidesPerView: 2 },
                0: { slidesPerView: 1 },
              }}
              className="swiper-wrapper"
            >
              {[...testimonialData, ...testimonialData].map((item, i) => (
                <SwiperSlide key={i}>
                  <div className="testi-item-2">
                    <div className="testi-top-content">
                      <div className="testi-thumb">
                        <img src={item.image} alt="testi" />
                      </div>
                      <p>"{item.feedback}"</p>
                    </div>
                    <div className="testi-bottom">
                      <div className="author-info">
                        <h4 className="name">{item.name}</h4>
                        <span>{item.role}</span>
                      </div>
                      <ul className="testi-review">
                        {Array.from({ length: item.rating }).map((_, idx) => (
                          <li key={idx}>
                            <i className="fa-sharp fa-solid fa-star"></i>
                          </li>
                        ))}
                        <li className="point">({item.score})</li>
                      </ul>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Testimonials;
