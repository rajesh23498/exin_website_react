// src/components/SubscribeSection.jsx
import React from "react";

// Import CSS files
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

// Import images
import requestBg from "../assets/img/bg-img/request-bg.png";
import requestImg1 from "../assets/img/images/request-img-1.png";
import shape1 from "../assets/img/shapes/req-shape-1.png";

const Subscribe = () => {
  return (
    <section
      className="request-section"
      style={{
        marginTop: "200px",
        backgroundImage: `url(${requestBg})`,
      }}
    >
      {/* background overlay image */}
      <div
        className="bg-img"
        style={{ backgroundImage: `url(${requestImg1})` }}
      ></div>

      {/* shape image */}
      <div className="shape">
        <img src={shape1} alt="shape" />
      </div>

      <div className="container">
        <div className="row">
          <div className="col-lg-6"></div>

          <div className="col-xl-6 col-lg-12">
            <div className="request-content white-content pt-120 pb-120">
              <div className="section-heading white-content mb-20">
                <h4
                  className="sub-heading wow fade-in-bottom"
                  data-wow-delay="200ms"
                >
                  <span className="heading-icon">
                    <i className="fa-sharp fa-solid fa-bolt"></i>
                  </span>
                  Subscribe Newsletter
                </h4>

                <h2
                  className="section-title wow fade-in-bottom"
                  data-wow-delay="400ms"
                >
                  Top Industry Courses
                </h2>
              </div>

              <p
                className="desc mb-20 wow fade-in-bottom"
                data-wow-delay="400ms"
              >
                Quality technologies via fully tested methods of empowerment.
                Proactively disseminate web enabled best practices after cross
                functional expertise.
              </p>

              <div
                className="request-form-wrapper wow fade-in-bottom"
                data-wow-delay="500ms"
              >
                <form action="https://html.rrdevs.net/edcare/mail.php">
                  <div className="form-items">
                    <div className="form-item">
                      <input
                        type="text"
                        id="name"
                        name="name"
                        className="form-control"
                        placeholder="Course Name"
                      />
                    </div>
                    <div className="form-item">
                      <input
                        type="text"
                        id="email"
                        name="email"
                        className="form-control"
                        placeholder="Email Address"
                      />
                    </div>
                  </div>
                </form>
              </div>

              <div
                className="request-btn wow fade-in-bottom"
                data-wow-delay="600ms"
              >
                <button className="ed-primary-btn">Subscribe Now</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Subscribe;
