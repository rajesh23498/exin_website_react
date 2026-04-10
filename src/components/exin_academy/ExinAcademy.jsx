import React from "react";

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

import courses from "../assets/img/courses/16.png";
import courses1 from "../assets/img/courses/17.png";
import courses2 from "../assets/img/courses/18.png";

export default function ExinAcademy() {
  return (
    <div>
      <section className="blog-section pt-120 pb-120">
        <div className="container">
          <div className="section-heading text-center">
            <h4
              className="sub-heading wow fade-in-bottom"
              data-wow-delay="200ms"
            >
              <span className="heading-icon">
                <i className="fa-sharp fa-solid fa-bolt"></i>
              </span>
              EXIN ACADEMY OF EXCELLENCE
            </h4>
            <h2
              className="section-title wow fade-in-bottom"
              data-wow-delay="400ms"
            >
              EXIN ACADEMY OF EXCELLENCE
            </h2>
          </div>
          <div className="row gy-lg-0 gy-4 justify-content-center post-card-2-wrap">
            <div className="col-lg-4 col-md-6">
              <div
                className="post-card-2 post-card-3 wow fade-in-bottom"
                data-wow-delay="300ms"
              >
                <div className="post-thumb zoom-hover">
                  <img src={courses} alt="post" />
                </div>
                <div className="post-content-wrap">
                  <div className="">
                    <h3 className="title">
                      <a href="exins_internationally_acclaimed.php">
                        EXIN'S INTERNATIONALLY ACCLAIMED
                      </a>
                    </h3>
                    <span className="long-arrow "></span>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div
                className="post-card-2 post-card-3 wow fade-in-bottom"
                data-wow-delay="400ms"
              >
                <div className="post-thumb zoom-hover">
                  <img src={courses1} alt="post" />
                </div>
                <div className="post-content-wrap">
                  <div className="">
                    <h3 className="title">
                      <a href="exins_intellectual_intelligence.php">
                        EXIN'S INTELLECTUAL INTELLIGENCE
                      </a>
                    </h3>
                    <span className="long-arrow"></span>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div
                className="post-card-2 post-card-3 wow fade-in-bottom"
                data-wow-delay="500ms"
              >
                <div className="post-thumb zoom-hover">
                  <img src={courses2} alt="post" />
                </div>
                <div className="post-content-wrap">
                  <div className="">
                    <h3 className="title">
                      <a href="exins_innovation_and_incubation.php">
                        EXIN'S INNOVATION & INCUBATION
                      </a>
                    </h3>
                    <span className="long-arrow"></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
