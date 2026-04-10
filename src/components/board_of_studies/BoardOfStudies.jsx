import React from "react";

// CSS imports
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
import bgShape from "../assets/img/new-update/shapes/team-bg-shape.png";
import chandan from "../assets/img/images/chandan.jpg";
import neha from "../assets/img/images/neha.jpg";
import dhruba from "../assets/img/images/Dhruba.jpg";
import loknath from "../assets/img/images/Loknath Shastri.jpg";

const teamMembers = [
  {
    name: "Chandan Roy",
    role: "EXECUTIVE_MANAGEMENT",
    image: chandan,
    link: "teachers.php",
  },
  {
    name: "Neha Roy",
    role: "BOARD_OF_FACULTIES",
    image: neha,
    link: "teachers.php",
  },
  {
    name: "Dhruba Sarkar",
    role: "BOARD_OF_FACULTIES",
    image: dhruba,
    link: "teachers.php",
  },
  {
    name: "Loknath Shastri",
    role: "BOARD_OF_FACULTIES",
    image: loknath,
    link: "teachers.php",
  },
];

const BoarOfStudies = () => {
  return (
    <section
      className="team-section-7 pt-120 pb-120"
      style={{ position: "relative" }}
    >
      <div
        className="bg-shape"
        style={{
          backgroundImage: `url(${bgShape})`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: -1,
        }}
      ></div>

      <div className="container">
        <div className="section-heading text-center">
          <h4 className="sub-heading wow fade-in-bottom" data-wow-delay="200ms">
            <span className="heading-icon">
              <i className="fa-sharp fa-solid fa-bolt"></i>
            </span>
            BOARD OF STUDIES & MENTORSHIP
          </h4>
          <h2
            className="section-title wow fade-in-bottom"
            data-wow-delay="400ms"
          >
            BOARD OF STUDIES & MENTORSHIP
          </h2>
        </div>

        <div className="row gy-lg-0 gy-4">
          {teamMembers.map((member, index) => (
            <div className="col-lg-3 col-md-6" key={index}>
              <div className="team-item-6">
                <div className="team-thumb">
                  <img src={member.image} alt="team" />
                </div>
                <div className="team-content text-center">
                  <h3 className="title">
                    <a href={member.link}>{member.name}</a>
                  </h3>
                  <span>{member.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BoarOfStudies;
