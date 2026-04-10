// src/components/Footer.jsx
import React from "react";

// CSS Imports
import "../assets/css/bootstrap.min.css";
import "../assets/css/fontawesome.min.css";
// import "../assets/css/venobox.min.css";
import "../assets/css/animate.min.css";
import "../assets/css/keyframe-animation.css";
import "../assets/css/odometer.min.css";
import "../assets/css/nice-select.css";
import "../assets/css/daterangepicker.css";
import "../assets/css/swiper.min.css";
import "../assets/css/main.css";
import "../assets/css/weavers.css";
// import "../assets/js/vendor/jquary-3.6.0.min.js";

// Image Imports
import footerPost1 from "../assets/img/images/footer-post-1.png";
import footerPost2 from "../assets/img/images/footer-post-2.png";
import footerBg from "../assets/img/bg-img/footer-bg.png";

const Footer = () => {
  return (
    <>
      <footer
        className="footer-section pt-120"
        style={{ backgroundImage: `url(${footerBg})` }}
      >
        <div className="footer-top-wrap">
          <div className="container">
            <div className="row footer-wrap">
              {/* Get in touch */}
              <div className="col-lg-3 col-md-6">
                <div className="footer-widget">
                  <h3 className="widget-header">Get in touch!</h3>
                  <p className="mb-30">
                    Fusce varius, dolor tempor interdum tristiquei bibendum.
                  </p>
                  <div className="footer-contact">
                    <span className="number">
                      <i className="fa-regular fa-phone "></i>
                      <a href="tel:+91-9230762794">+91-9230762794</a>
                    </span>
                    <a
                      href="mailto:exincounsellor504@gmail.com"
                      className="mail"
                    >
                      exincounsellor504@gmail.com
                    </a>
                  </div>
                  <ul className="footer-social ">
                    <li>
                      <a href="#" className="icon-box">
                        <i className="fab fa-facebook-f"></i>
                      </a>
                    </li>
                    <li>
                      <a href="#" className="icon-box">
                        <i className="fab fa-instagram"></i>
                      </a>
                    </li>
                    <li>
                      <a href="#" className="icon-box">
                        <i className="fab fa-behance"></i>
                      </a>
                    </li>
                    <li>
                      <a href="#" className="icon-box">
                        <i className="fab fa-youtube"></i>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Company Info */}
              <div className="col-lg-3 col-md-6">
                <div className="footer-widget widget-2">
                  <h3 className="widget-header">Company Info</h3>
                  <ul className="footer-list">
                    <li>
                      <a href="/abouts_main">About Us</a>
                    </li>
                    <li>
                      <a href="#">Resource Center</a>
                    </li>
                    <li>
                      <a href="#">Careers</a>
                    </li>
                    <li>
                      <a href="#">Instructor</a>
                    </li>
                    <li>
                      <a href="#">Become A Teacher</a>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Useful Links */}
              <div className="col-lg-3 col-md-6">
                <div className="footer-widget">
                  <h3 className="widget-header">Useful Links</h3>
                  <ul className="footer-list">
                    <li>
                      <a href="#">All Courses</a>
                    </li>
                    <li>
                      <a href="#">Digital Marketing</a>
                    </li>
                    <li>
                      <a href="#">Design & Branding</a>
                    </li>
                    <li>
                      <a href="#">Storytelling & Voice Over</a>
                    </li>
                    <li>
                      <a href="#">News & Blogs</a>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Recent Post */}
              <div className="col-lg-3 col-md-6">
                <div className="footer-widget">
                  <h3 className="widget-header">Recent Post</h3>

                  <div className="sidebar-post mb-20">
                    <img src={footerPost1} alt="post" />
                    <div className="post-content">
                      <h3 className="title">
                        <a href="#">Where Dreams Find a Home</a>
                      </h3>
                      <ul className="post-meta">
                        <li>
                          <i className="fa-light fa-calendar"></i>20 April, 2025
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="sidebar-post">
                    <img src={footerPost2} alt="post" />
                    <div className="post-content">
                      <h3 className="title">
                        <a href="#">Where Dreams Find a Home</a>
                      </h3>
                      <ul className="post-meta">
                        <li>
                          <i className="fa-light fa-calendar"></i>20 April, 2025
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="copyright-area">
          <div className="container">
            <div className="copyright-content">
              <p>
                Copyright © 2025 <span style={{ color: "red" }}>Exin</span>. All
                Rights Reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Scroll to Top */}
      <div id="scrollup">
        <button id="scroll-top" className="scroll-to-top">
          <i className="fa-regular fa-arrow-up-long"></i>
        </button>
      </div>
    </>
  );
};

export default Footer;
