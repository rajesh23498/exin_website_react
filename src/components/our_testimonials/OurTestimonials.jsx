// src/components/TestimonialsSection.jsx

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

// Required CSS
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

// Images
import author1 from "../assets/img/images/testi-author-1.png";
import author2 from "../assets/img/images/testi-author-2.png";

// Testimonials data
const testimonials = [
  {
    image: author1,
    name: "David H. Smith",
    role: "IT Student",
    review:
      "The course exceeded my expectations in every way. The materials were well-organized and easy to follow, making even the most complex concepts understandable.",
    rating: 4.7,
  },
  {
    image: author2,
    name: "Alex Hailey",
    role: "IT Student",
    review:
      "The course exceeded my expectations in every way. The materials were well-organized and easy to follow, making even the most complex concepts understandable.",
    rating: 4.7,
  },
  {
    image: author1,
    name: "David H. Smith",
    role: "IT Student",
    review:
      "The course exceeded my expectations in every way. The materials were well-organized and easy to follow, making even the most complex concepts understandable.",
    rating: 4.7,
  },
  {
    image: author2,
    name: "Alex Hailey",
    role: "IT Student",
    review:
      "The course exceeded my expectations in every way. The materials were well-organized and easy to follow, making even the most complex concepts understandable.",
    rating: 4.7,
  },
];

const OurTestimonials = () => {
  return (
    <section className="testimonial-section-2 pb-120 pt-120">
      <div className="container">
        <div className="section-heading text-center">
          <h4 className="sub-heading wow fade-in-bottom" data-wow-delay="200ms">
            <span className="heading-icon ">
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
            autoplay={{ delay: 3000 }}
            spaceBetween={30}
            slidesPerView={2}
            loop={true}
            className="swiper-wrapper"
          >
            {testimonials.map((item, index) => (
              <SwiperSlide key={index}>
                <div className="testi-item-2">
                  <div className="testi-top-content">
                    <div className="testi-thumb">
                      <img src={item.image} alt="testi" />
                    </div>
                    <p>"{item.review}"</p>
                  </div>
                  <div className="testi-bottom">
                    <div className="author-info">
                      <h4 className="name">{item.name}</h4>
                      <span>{item.role}</span>
                    </div>
                    <ul className="testi-review">
                      {[...Array(5)].map((_, i) => (
                        <li key={i}>
                          <i className="fa-sharp fa-solid fa-star"></i>
                        </li>
                      ))}
                      <li className="point">({item.rating})</li>
                    </ul>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default OurTestimonials;
