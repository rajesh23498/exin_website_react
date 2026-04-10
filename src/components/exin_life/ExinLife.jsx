// ExinLifeSection.jsx
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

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

import img1 from "../assets/img/sm/1.png";
import img2 from "../assets/img/sm/2.png";
import img3 from "../assets/img/sm/3.png";
import img4 from "../assets/img/sm/4.png";

const courseFeatures = [
  {
    img: img1,
    link: "on_campus.php",
    title: "ON-CAMPUS & OFF-CAMPUS BLENDING MODE OF QUALITY EDUCATION",
  },
  {
    img: img2,
    link: "extracurricular_activities.php",
    title: "EXTRACURRICULAR ACTIVITIES",
  },
  {
    img: img3,
    link: "hostel_and_pg_accommodation.php",
    title: "HOSTEL & PG ACCOMMODATION",
  },
  {
    img: img4,
    link: "rnd_innovation_placement_and_incubation_cell.php",
    title: "R&D/INNOVATION, PLACEMENT & INCUBATION CELL",
  },
];

const ExinLife = () => {
  return (
    <section className="course-feature pt-50 pb-120">
      <div className="container">
        <div className="course-top heading-space d-flex justify-content-between align-items-center">
          <div className="section-heading mb-0">
            <h4
              className="sub-heading wow fade-in-bottom"
              data-wow-delay="200ms"
            >
              <span className="heading-icon">
                <i className="fa-sharp fa-solid fa-bolt"></i>
              </span>
              Exin @ Life
            </h4>
            <h2
              className="section-title wow fade-in-bottom"
              data-wow-delay="400ms"
            >
              Exin @ Life
            </h2>
          </div>

          {/* <div className="swiper-arrow d-flex gap-2">
            <div className="swiper-button-prev custom-nav">
              <i className="fa fa-arrow-left"></i>
            </div>
            <div className="swiper-button-next custom-nav">
              <i className="fa fa-arrow-right"></i>
            </div>
          </div> */}
        </div>

        <div className="course-feature-carosuel mt-4">
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            navigation={{
              nextEl: ".swiper-button-next",
              prevEl: ".swiper-button-prev",
            }}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            loop={true}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {courseFeatures.map((feature, index) => (
              <SwiperSlide key={index}>
                <div className="course-feature-item">
                  <div className="course-feature-img">
                    <img src={feature.img} alt="course" />
                  </div>
                  <div className="content text-center">
                    <h3 className="title">
                      <a href={feature.link}>{feature.title}</a>
                    </h3>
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

export default ExinLife;
