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
import pageHeaderBg from "../assets/img/bg-img/page-header-bg.png";
import shape1 from "../assets/img/shapes/page-header-shape-1.png";
import shape2 from "../assets/img/shapes/page-header-shape-2.png";
import shape3 from "../assets/img/shapes/page-header-shape-3.png";
import avImage from "../assets/img/av.jpg";
import Navbar from "../navbar/Navbar";
import Footer from "../footer/Footer";

const Achievements = () => {
  return (
    <>
      <Navbar />
      <title>Achievements & Honours</title>

      {/* Page Header */}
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
            <h1 className="title">Achievements & Honours</h1>
            <h4 className="sub-title">
              <a className="home" href="/">
                Home
              </a>
              <span className="icon">/</span>
              <a className="inner-page" href="/achievements">
                Achievements & Honours
              </a>
            </h4>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section pt-120 pb-120">
        <div className="container">
          <div className="row">
            {/* Left Image */}
            <div className="col-xl-6 col-lg-12">
              <div
                className="about-img-wrap wow fade-in-left"
                data-wow-delay="400ms"
              >
                <img
                  src={avImage}
                  alt="about"
                  style={{
                    borderRadius: "15px",
                    border: "5px solid #fff",
                    boxShadow: "0px 0px 5px 0px",
                  }}
                />
              </div>
            </div>

            {/* Right Content */}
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
                    EXIN Awards & Recognitions
                  </h4>
                  <h2
                    className="section-title wow fade-in-bottom"
                    data-wow-delay="400ms"
                  >
                    EXIN Awards & Recognitions
                  </h2>

                  <p
                    className="mt-20 wow fade-in-bottom"
                    data-wow-delay="500ms"
                  >
                    <strong>Skill & Entrepreneurship Award (2005)</strong> by{" "}
                    <em>GURUKUL</em>, recognizing EXIN's excellence in
                    vocational training since 1986 in collaboration with Johnson
                    & Nicholson, with PAN Asia operations and a 100% placement
                    record.
                  </p>

                  <p
                    className="mt-20 wow fade-in-bottom"
                    data-wow-delay="500ms"
                  >
                    <strong>BAM Award (2014)</strong> for{" "}
                    <em>Best Innovative Media Vehicle</em> in Skilling &
                    Training at the Indian Brand Convention.
                  </p>

                  <p
                    className="mt-20 wow fade-in-bottom"
                    data-wow-delay="500ms"
                  >
                    <strong>
                      Lokotantro Corporate Excellence Award (2001–02)
                    </strong>
                    , honored as one of <em>India’s Most Ethical Companies</em>{" "}
                    for strong governance and sustained student career impact.
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Left Content */}
            <div className="col-xl-6 col-lg-12">
              <div className="about-content">
                <div className="section-heading mb-40">
                  <p
                    className="mt-20 wow fade-in-bottom"
                    data-wow-delay="500ms"
                  >
                    <strong>Brand Equity Provider of the Year (2003)</strong> at
                    the <em>5th International Branding Awards</em> in Singapore
                    by the World’s Branding Congress.
                  </p>

                  <p
                    className="mt-20 wow fade-in-bottom"
                    data-wow-delay="500ms"
                  >
                    Listed among the{" "}
                    <strong>
                      Top 100 Global Professional Training Providers
                    </strong>{" "}
                    by <em>APTI-IA</em> (Association of Professional Training
                    Institutes of India & Abroad).
                  </p>

                  <p
                    className="mt-20 wow fade-in-bottom"
                    data-wow-delay="500ms"
                  >
                    <strong>Certificate of Excellence (2001–02)</strong> at the{" "}
                    <em>All India Innovation Forum</em> for its high-impact
                    incubation model in design innovation.
                  </p>

                  <p
                    className="mt-20 wow fade-in-bottom"
                    data-wow-delay="500ms"
                  >
                    Awarded as the{" "}
                    <strong>Oldest & Pioneer in Design Education</strong> at the{" "}
                    <em>Indo-Bangladesh Education Congress (2013)</em>.
                  </p>

                  <p
                    className="mt-20 wow fade-in-bottom"
                    data-wow-delay="500ms"
                  >
                    Honored for the{" "}
                    <strong>Most Impactful Skill Enhancement Initiative</strong>{" "}
                    at the <em>Indo-Sri Lanka Skill Education Awards (2004)</em>{" "}
                    for impactful implementation in skill training.
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Right Image */}
            <div className="col-xl-6 col-lg-12">
              <div
                className="about-img-wrap wow fade-in-left"
                data-wow-delay="400ms"
              >
                <img
                  src={avImage}
                  alt="about"
                  style={{
                    borderRadius: "15px",
                    border: "5px solid #fff",
                    boxShadow: "0px 0px 5px 0px",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Achievements;
