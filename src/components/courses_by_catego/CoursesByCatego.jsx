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

import Category from "../assets/img/category/1.png";
import Category2 from "../assets/img/category/2.png";
import Category3 from "../assets/img/category/3.png";

function CoursesByCatego() {
  return (
    <>
      <section className="blog-section pt-120 pb-50">
        <div className="container">
          <div className="section-heading text-center">
            <h4
              className="sub-heading wow fade-in-bottom"
              data-wow-delay="200ms"
            >
              <span className="heading-icon">
                <i className="fa-sharp fa-solid fa-bolt"></i>
              </span>
              Courses By Category
            </h4>
            <h2
              className="section-title wow fade-in-bottom"
              data-wow-delay="400ms"
            >
              Courses By Category
            </h2>
          </div>
          <div className="row gy-lg-0 gy-4 justify-content-center post-card-2-wrap">
            <div className="col-lg-4 col-md-6">
              <div
                className="post-card-2 post-card-3 wow fade-in-bottom"
                data-wow-delay="300ms"
              >
                <div className="post-thumb zoom-hover">
                  <img src={Category} alt="post" />
                </div>
                <div className="post-content-wrap">
                  <div className="">
                    <h3 className="title">
                      <a href="design_and_multimedia_academy.php">
                        Design & Multimedia Academy
                      </a>
                    </h3>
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
                  <img src={Category2} alt="post" />
                </div>
                <div className="post-content-wrap">
                  <div className="">
                    <h3 className="title">
                      <a href="it_and_ites_academy.php">IT & ITeS Academy </a>
                    </h3>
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
                  <img src={Category3} alt="post" />
                </div>
                <div className="post-content-wrap">
                  <div className="">
                    <h3 className="title">
                      <a href="management_academy.php">Management Academy</a>
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default CoursesByCatego;
