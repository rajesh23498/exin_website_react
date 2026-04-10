import React from "react";

import "../assets/css/bootstrap.min.css";
import "../assets/css/fontawesome.min.css";
import "../assets/css/venobox.min.css";
import "../assets/css/animate.min.css";
import "../assets/css/keyframe-animation.css";
import "../assets/css/odometer.min.css";
import "../assets/css/nice-select.css";
import "../assets/css/daterangepicker.css";
import "../assets/css/main.css";
import "../assets/css/weavers.css";

import bgimg from "../assets/img/bg-img/cta-bg-img.png";
import bgimg1 from "../assets/img/shapes/dot-shape.png";
import bgimg2 from "../assets/img/shapes/cta-shape-2.png";

export default function Scholarship() {
  return (
    <div>
      <section className="cta-section pt-140 pb-140">
        <div className="cta-bg-img">
          <img src={bgimg} alt="cta" />
        </div>
        <div className="shapes">
          <div className="shape-1">
            <img src={bgimg1} alt="shape" />
          </div>
          <div className="shape-2">
            <img src={bgimg2} alt="shape" />
          </div>
        </div>
        <div className="container">
          <div className="cta-content">
            <h5 className="title wow fade-in-bottom" data-wow-delay="200ms">
              Scholarship | Loan | Instalments | OJT | Internship | Earn & Learn
            </h5>
            <p className="wow fade-in-bottom" data-wow-delay="400ms">
              The ability to learn at my own pace was a game-changer for me. The
              flexible schedule allowed me to balance my studies with work and
              personal life, making it possible to complete the course without
              feeling overwhelmed."
            </p>
            <div
              className="cta-btn-wrap wow fade-in-bottom"
              data-wow-delay="500ms"
            >
              <a href="contact.php" className="ed-primary-btn cta-btn">
                Become a Student<i className="fa-regular fa-arrow-right"></i>
              </a>
              <a href="contact.php" className="ed-primary-btn cta-btn-2">
                Become a Teacher<i className="fa-regular fa-arrow-right"></i>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
