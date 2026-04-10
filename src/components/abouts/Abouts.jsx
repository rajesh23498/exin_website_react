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

import abouts from "../assets/img/about.png";

function Abouts() {
  return (
    <>
      <section className="content-section pt-120 pb-120 overflow-hidden">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div
                className="content-img-wrap wow fade-in-left"
                data-wow-delay="400ms"
              >
                <img src={abouts} alt="" />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="content-info">
                <div className="section-heading mb-20">
                  <h4
                    className="sub-heading wow fade-in-bottom"
                    data-wow-delay="200ms"
                  >
                    <span className="heading-icon">
                      <i className="fa-sharp fa-solid fa-bolt"></i>
                    </span>
                    About Us
                  </h4>
                  <h2
                    className="section-title wow fade-in-bottom"
                    data-wow-delay="400ms"
                  >
                    BUILDING THE BEST TODAY & BETTER TOMORROW
                  </h2>
                </div>
                <p className="mb-10 wow fade-in-bottom" data-wow-delay="500ms">
                  EXIN demonstrates a strong commitment to building a skilled
                  workforce by bridging the industry-institute gap through
                  relevant courses since 1986.
                </p>
                <p className="mb-10 wow fade-in-bottom" data-wow-delay="500ms">
                  Their focus on leveraging experienced professionals as faculty
                  provides students with practical, real-world insights.
                </p>
                <p className="mb-10 wow fade-in-bottom" data-wow-delay="500ms">
                  By shaping careers in design, technology, and management, EXIN
                  fosters innovation and excellence.
                </p>
                <p className="mb-10 wow fade-in-bottom" data-wow-delay="500ms">
                  Nurturing individual creativity leads to diverse design
                  solutions.
                </p>
                <p className="mb-10 wow fade-in-bottom" data-wow-delay="500ms">
                  State-of-the-art programs blend theory and practice, creating
                  valuable and skilled graduates.
                </p>
                <p className="mb-10 wow fade-in-bottom" data-wow-delay="500ms">
                  EXIN's commitment to excellence sets high standards, while
                  their passion for innovation and industry-ready professionals
                  ensures they remain at the forefront of education, preparing
                  students for today and driving a better tomorrow.
                </p>
                <button className="ed-primary-btn ">
                  <a href="about.php">Read More</a>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Abouts;
