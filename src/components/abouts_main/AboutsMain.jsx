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
import aboutImg1 from "../assets/img/about.png";
import courseImg from "../assets/img/courses/4.png";
import iconVision from "../assets/img/icon/vision.png";
import iconMission from "../assets/img/icon/mission.png";
import Navbar from "../navbar/Navbar";
import Footer from "../footer/Footer";

const AboutsMain = () => {
  return (
    <>
      <title>Abouts Main</title>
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
            <h1 className="title">About Us</h1>
            <h4 className="sub-title">
              <a className="home" href="/">
                Home{" "}
              </a>
              <span className="icon">/</span>
              <a className="inner-page" href="/about">
                {" "}
                About Us
              </a>
            </h4>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section pt-120 pb-30">
        <div className="container">
          <div className="row">
            <div className="col-xl-6 col-lg-12">
              <div
                className="about-img-wrap wow fade-in-left"
                data-wow-delay="400ms"
              >
                <img src={aboutImg1} alt="about" />
              </div>
            </div>
            <div className="col-xl-6 col-lg-12">
              <div className="about-content">
                <div className="section-heading mb-40">
                  <h4
                    className="sub-heading wow fade-in-bottom"
                    data-wow-delay="200ms"
                  >
                    <span className="heading-icon">
                      <i className="fa-sharp fa-solid fa-bolt"></i>
                    </span>
                    Get More About Us
                  </h4>
                  <h2
                    className="section-title wow fade-in-bottom"
                    data-wow-delay="400ms"
                  >
                    CENTRE OF EXCELLENCE WITH CORE VALUES-GOALS-CODE OF ETHICS
                  </h2>
                  <p
                    className="mt-20 wow fade-in-bottom"
                    data-wow-delay="500ms"
                  >
                    Pioneer in Design, Skills/Re-Skills/Up-Skills/Multi-Skills
                    Education in India and Pan Asia playing a significant role.
                  </p>
                  <p
                    className="mt-20 wow fade-in-bottom"
                    data-wow-delay="500ms"
                  >
                    Leading media houses have acknowledged EXIN as a "PIONEER"
                    and always Focus on Quality Education, Research, and
                    Technology with Management.
                  </p>
                  <p
                    className="mt-20 wow fade-in-bottom"
                    data-wow-delay="500ms"
                  >
                    It continuously updates its syllabus to align with the
                    latest technological advancements and industry demand and
                    aims to develop students by imparting quality education and
                    instilling self-worth and discipline.
                  </p>
                  <p
                    className="mt-20 wow fade-in-bottom"
                    data-wow-delay="500ms"
                  >
                    Strong Track Record of alumni network of over 28,000+
                    professionals spread worldwide and boasts a 100% placement &
                    self-employment.
                  </p>
                  <p
                    className="mt-20 wow fade-in-bottom"
                    data-wow-delay="500ms"
                  >
                    Recognition and Affiliations from various government bodies,
                    universities, and organizations, which adds to its
                    credibility as a Center of Excellence and Global Presence
                    and Standards.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default AboutsMain;
