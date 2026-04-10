// src/components/PartnersSection.jsx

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

// Image imports
import logo1 from "../assets/img/logo/1.png";
import logo2 from "../assets/img/logo/2.png";
import logo3 from "../assets/img/logo/3.png";
import logo4 from "../assets/img/logo/4.png";
import logo5 from "../assets/img/logo/5.png";
import logo6 from "../assets/img/logo/6.png";
import logo15 from "../assets/img/logo/15.png";
import logo8 from "../assets/img/logo/8.png";
import logo9 from "../assets/img/logo/9.png";
import logo10 from "../assets/img/logo/10.png";
import logo11 from "../assets/img/logo/11.png";
import logo12 from "../assets/img/logo/12.png";

const logos = [
  logo1,
  logo2,
  logo3,
  logo4,
  logo5,
  logo6,
  logo15,
  logo8,
  logo9,
  logo10,
  logo11,
  logo12,
];

const OurPartners = () => {
  return (
    <section className="feature-course pt-50 pb-120">
      <div className="container">
        <div className="section-heading text-center">
          <h4 className="sub-heading wow fade-in-bottom" data-wow-delay="200ms">
            <span className="heading-icon">
              <i className="fa-sharp fa-solid fa-bolt"></i>
            </span>
            PARTNERS & RECRUITERS
          </h4>
          <h2
            className="section-title wow fade-in-bottom"
            data-wow-delay="400ms"
          >
            OUR PARTNERS & RECRUITERS
          </h2>
        </div>

        <div className="row">
          {logos.map((logo, index) => (
            <div className="col-lg-2 col-md-2 pt-3" key={index}>
              <div
                className="post-thumb"
                style={{
                  padding: "5px",
                  boxShadow: "2px 3px 5px 1px lightblue",
                  borderRadius: "10px",
                  background: "#fff",
                }}
              >
                <img src={logo} alt={`logo-${index + 1}`} />
              </div>
            </div>
          ))}
        </div>

        <div className="col-lg-12 col-md-6 pt-50 text-center">
          <button className="ed-primary-btn">
            <a href="university.php">Views All</a>
          </button>
        </div>
      </div>
    </section>
  );
};

export default OurPartners;
