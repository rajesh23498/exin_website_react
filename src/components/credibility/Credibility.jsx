// src/components/Credibility.jsx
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

import pageHeaderBg from "../assets/img/bg-img/page-header-bg.png";
import shape1 from "../assets/img/shapes/page-header-shape-1.png";
import shape2 from "../assets/img/shapes/page-header-shape-2.png";
import shape3 from "../assets/img/shapes/page-header-shape-3.png";

import img1 from "../assets/img/credibility/1.png";
import img2 from "../assets/img/credibility/2.png";
import img3 from "../assets/img/credibility/3.png";
import img4 from "../assets/img/credibility/4.png";
import img5 from "../assets/img/credibility/5.png";
import img6 from "../assets/img/credibility/6.png";
import img7 from "../assets/img/credibility/7.png";
import img8 from "../assets/img/credibility/8.png";
import Navbar from "../navbar/Navbar";
import Footer from "../footer/Footer";

const Credibility = () => {
  const images = [img1, img2, img3, img4, img5, img6, img7, img8];

  return (
    <>
      <title>Credibility</title>
      <Navbar />
      <style>{`
        .about-img-wrap {
          height: 350px;
        }
      `}</style>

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
            <h1 className="title">Credibility</h1>
            <h4 className="sub-title">
              <a className="home" href="/">
                Home{" "}
              </a>
              <span className="icon">/</span>
              <a className="inner-page" href="/credibility">
                Credibility
              </a>
            </h4>
          </div>
        </div>
      </section>

      <section className="about-section pt-140 pb-140">
        <div className="container">
          <div className="row">
            {images.map((img, idx) => (
              <div className="col-xl-12 col-lg-12 pt-40" key={idx}>
                <div>
                  <img
                    src={img}
                    alt={`credibility-${idx + 1}`}
                    style={{
                      borderRadius: "15px",
                      border: "5px solid #fff",
                      boxShadow: "0px 0px 5px 0px",
                      width: "100%",
                    }}
                  />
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

export default Credibility;
