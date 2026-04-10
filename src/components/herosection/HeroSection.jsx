// src/components/HeroSection.js
import React, { useEffect } from "react";
import WOW from "wowjs";
import "animate.css";
import "odometer/themes/odometer-theme-default.css";

// CSS Imports (Make sure these files exist)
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

// Image Imports
import heroImg2 from "../assets/img/new-update/hero-img2.png";
import heroImg3 from "../assets/img/new-update/hero-img-3.png";
import shape1 from "../assets/img/shapes/hero-shape-11.png";
import shape2 from "../assets/img/shapes/hero-shape-12.png";
import icon1 from "../assets/img/icon/about1.png";
import icon2 from "../assets/img/icon/about2.png";
import icon3 from "../assets/img/icon/about3.png";

import Navbar from "../navbar/Navbar";
import CoursesByCatego from "../courses_by_catego/CoursesByCatego";
import Abouts from "../abouts/Abouts";
import OurCourses from "../our_courses/OurCourses";
import Trained from "../trained/Trained";
import ExinAcademy from "../exin_academy/ExinAcademy";
import BoarOfStudies from "../board_of_studies/BoardOfStudies";
import CorporateSocial from "../corporate_social/CorporateSocial";
import Scholarship from "../scholarship/Scholarship";
import OurTestimonials from "../our_testimonials/OurTestimonials";
import LatestNews from "../latest_news/LatestNews";
import Subscribe from "../subscribe/Subscribe";
import VideoGallery from "../video_gallery/VideoGallery";
import Footer from "../footer/Footer";
import "odometer";

const HeroSection = () => {
  useEffect(() => {
    new WOW.WOW().init();

    const odometers = document.querySelectorAll(".odometer");

    // Delay the odometer value update to allow DOM to fully render
    const timeout = setTimeout(() => {
      odometers.forEach((el) => {
        const finalVal = el.getAttribute("data-count");
        el.innerText = finalVal;
      });
    }, 1000);

    // Clean up on unmount
    return () => clearTimeout(timeout);
  }, []);

  return (
    <>
      <style>
        {`
      .slick-arrow,
      .swiper-button-next,
      .swiper-button-prev {
      display: none !important;
        }
    `}
      </style>
      <title>Home </title>
      <Navbar />
      <section className="hero-section-2 hero-7 overflow-hidden">
        <div className="hero-img-wrap-7">
          <div className="hero-img-1">
            <img src={heroImg2} alt="hero" />
          </div>
          <div className="hero-img-2">
            <img src={heroImg3} alt="hero" />
          </div>
        </div>
        <div className="shapes">
          <div className="shape shape-1">
            <img src={shape1} alt="shape" />
          </div>
          <div className="shape shape-2">
            <img src={shape2} alt="shape" />
          </div>
        </div>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-12">
              <div className="hero-content-2 hero-content-7 text-center">
                <div className="section-heading mb-20 text-center">
                  <h4
                    className="sub-heading wow fade-in-bottom"
                    data-wow-delay="200ms"
                  >
                    <span className="heading-icon">
                      <i className="fa-sharp fa-solid fa-bolt"></i>
                    </span>
                    Welcome to Exterior Interior Ltd.
                  </h4>
                  <h2
                    className="section-title wow fade-in-bottom"
                    data-wow-delay="400ms"
                  >
                    Start learning from the <br />
                    India’s <span>best sites</span>
                  </h2>
                </div>
                <p className="desc">
                  EXCLUSIVE DREAMS/DEMANDING CAREER/FUTURE DESIGN MECHANISM"
                  WITH EXIN
                </p>

                <div
                  className="about-counter-items mb-0 wow fade-in-bottom"
                  data-wow-delay="600ms"
                >
                  <div className="about-counter-item">
                    <div className="icon">
                      <img src={icon1} alt="about" />
                    </div>
                    <div className="content">
                      <h3 className="title">
                        <span className="odometer" data-count="28">
                          0
                        </span>
                        <span className="number">K+</span>
                      </h3>
                      <p>
                        Already trained, certified & <br /> placed worldwide
                      </p>
                    </div>
                  </div>
                  <div className="about-counter-item">
                    <div className="icon">
                      <img src={icon2} alt="about" />
                    </div>
                    <div className="content">
                      <h3 className="title">
                        <span className="odometer" data-count="2.5">
                          0
                        </span>
                        <span className="number">K+</span>
                      </h3>
                      <p>
                        Students in diverse skill training <br /> programs
                      </p>
                    </div>
                  </div>
                  <div className="about-counter-item">
                    <div className="icon">
                      <img src={icon3} alt="about" />
                    </div>
                    <div className="content">
                      <h3 className="title">
                        <span className="odometer" data-count="7.3">
                          0
                        </span>
                        <span className="number">K+</span>
                      </h3>
                      <p>
                        Achievement of online <br /> certification
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CoursesByCatego />
      <Abouts />
      <OurCourses />
      <Trained />
      <ExinAcademy />
      <BoarOfStudies />
      <CorporateSocial />
      <Scholarship />
      <OurTestimonials />
      <LatestNews />
      <Subscribe />
      <VideoGallery />
      <Footer />
    </>
  );
};

export default HeroSection;
