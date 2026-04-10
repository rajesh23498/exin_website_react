// src/components/Management.jsx
import React from "react";

// CSS Imports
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
import pageHeaderBg from "../assets/img/bg-img/page-header-bg.png";
import shape1 from "../assets/img/shapes/page-header-shape-1.png";
import shape2 from "../assets/img/shapes/page-header-shape-2.png";
import shape3 from "../assets/img/shapes/page-header-shape-3.png";
import team1 from "../assets/img/team/team-1.png";
import team4 from "../assets/img/team/team-4.png";
import team5 from "../assets/img/team/team-5.png";
import team6 from "../assets/img/team/team-6.png";
import team7 from "../assets/img/team/team-7.png";
import team8 from "../assets/img/team/team-8.png";
import Navbar from "../navbar/Navbar";
import Footer from "../footer/Footer";

const teamMembers = [
  { name: "William Samuel", role: "Instructor", img: team5 },
  { name: "Olivia Sophia", role: "Instructor", img: team6 },
  { name: "Jacob Mason", role: "Instructor", img: team7 },
  { name: "William Samuel", role: "Instructor", img: team8 },
  { name: "Olivia Sophia", role: "Instructor", img: team1 },
  { name: "Jacob Mason", role: "Instructor", img: team4 },
];

const Management = () => {
  return (
    <>
      <title>Management</title>
      <Navbar />
      <section className="page-header">
        <div className="bg-item">
          <div
            className="bg-img"
            style={{ backgroundImage: `url(${pageHeaderBg})` }}
          ></div>
          <div className="overlay"></div>
          <div className="shapes">
            <div className="shape shape-1">
              <img src={shape1} alt="shape" />
            </div>
            <div className="shape shape-2">
              <img src={shape2} alt="shape" />
            </div>
            <div className="shape shape-3">
              <img src={shape3} alt="shape" />
            </div>
          </div>
        </div>
        <div className="container">
          <div className="page-header-content">
            <h1 className="title">MANAGEMENT</h1>
            <h4 className="sub-title">
              <a className="home" href="/">
                Home{" "}
              </a>
              <span className="icon">/</span>
              <a className="inner-page" href="/about">
                MANAGEMENT
              </a>
            </h4>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section pt-120 pb-120">
        <div className="container">
          <div className="row gy-4 justify-content-center">
            {teamMembers.map((member, index) => (
              <div key={index} className="col-xl-4 col-lg-4 col-md-6">
                <div
                  className="team-item-2 wow fade-in-bottom"
                  data-wow-delay={`${200 + index * 100}ms`}
                >
                  <div className="team-thumb">
                    <img src={member.img} alt="team" />
                    <div className="team-content">
                      <div className="instructor-info">
                        <h3 className="title">
                          <a href="/team-details">{member.name}</a>
                        </h3>
                        <span>{member.role}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Management;
