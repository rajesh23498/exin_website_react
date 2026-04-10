import React, { useEffect, useState } from "react";
import Navbar from "../navbar/Navbar";
import Footer from "../footer/Footer";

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
// import logo from "../assets/img/logo/logo-1.png";

const ContactUs = () => {
  const [captcha, setCaptcha] = useState({ question: "", answer: 0 });

  useEffect(() => {
    const num1 = Math.floor(Math.random() * 10);
    const num2 = Math.floor(Math.random() * 10);
    setCaptcha({ question: `What is ${num1} + ${num2}?`, answer: num1 + num2 });
  }, []);

  // ✅ Define this inside the component
  const handleNumberInput = (e) => {
    e.target.value = e.target.value.replace(/[^0-9]/g, "");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // ... rest of your code
  };

  return (
    <>
      <title>Contact Us</title>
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
            <h1 className="title">Contact Us</h1>
            <h4 className="sub-title">
              <a className="home" href="/">
                Home{" "}
              </a>
              <span className="icon">/</span>
              <a className="inner-page" href="/contact">
                {" "}
                Contact Us
              </a>
            </h4>
          </div>
        </div>
      </section>

      <section className="contact-section pt-120 pb-120">
        <h2 style={{ textAlign: "center", paddingBottom: "50px" }}>
          Camac Street
        </h2>
        <div className="container">
          <div className="row gy-lg-0 gy-5">
            <div className="col-lg-7">
              <div className="blog-contact-form contact-form">
                <h2 className="title mb-0">Leave A Reply</h2>
                <p className="mb-30 mt-10">
                  Fill-up The Form and Message us of your amazing question
                </p>
                <div className="request-form">
                  <form
                    onSubmit={handleSubmit}
                    method="post"
                    className="form-horizontal"
                  >
                    <div className="form-group row">
                      <div className="col-md-6">
                        <div className="form-item">
                          <input
                            type="text"
                            name="fullname"
                            className="form-control"
                            placeholder="Your Name"
                            required
                          />
                          <div className="icon">
                            <i className="fa-regular fa-user"></i>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="form-item">
                          <input
                            type="email"
                            name="email"
                            className="form-control"
                            placeholder="Your Email"
                            required
                          />
                          <div className="icon">
                            <i className="fa-sharp fa-regular fa-envelope"></i>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="form-group row">
                      <div className="col-md-12">
                        <div className="form-item">
                          <input
                            type="tel"
                            name="number"
                            className="form-control"
                            placeholder="Your Phone Number"
                            minLength="10"
                            maxLength="10"
                            required
                            onInput={handleNumberInput}
                          />
                          <div className="icon">
                            <i className="fa-sharp fa-regular fa-phone"></i>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="form-group row">
                      <div className="col-md-12">
                        <div className="form-item message-item">
                          <textarea
                            name="message"
                            rows="5"
                            className="form-control address"
                            placeholder="Message"
                            required
                          ></textarea>
                          <div className="icon">
                            <i className="fa-light fa-messages"></i>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="form-group row">
                      <div className="col-md-12">
                        <div className="form-item">
                          <label>{captcha.question}</label>
                          <input
                            type="text"
                            id="captcha-answer"
                            className="form-control"
                            placeholder="Your Answer"
                            required
                          />
                        </div>
                      </div>
                    </div>
                    <div className="submit-btn">
                      <button className="ed-primary-btn" type="submit">
                        Submit Message
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>

            <div className="col-lg-5 col-md-12">
              <div className="contact-content">
                <div className="contact-top">
                  <h3 className="title">Office Information</h3>
                  <p>
                    Completely recapitalize 24/7 communities via standards
                    compliant metrics whereas.
                  </p>
                </div>
                <div className="contact-list">
                  <div className="list-item">
                    <div className="icon">
                      <i className="fa-sharp fa-solid fa-phone"></i>
                    </div>
                    <div className="content">
                      <h4 className="title">Phone Number & Email</h4>
                      <span>
                        <a href="tel:+919230762794">+91-9230762794</a>
                      </span>
                      <span>
                        <a href="mailto:exincounsellor504@gmail.com">
                          exincounsellor504@gmail.com
                        </a>
                      </span>
                    </div>
                  </div>
                  <div className="list-item">
                    <div className="icon">
                      <i className="fa-sharp fa-solid fa-location-dot"></i>
                    </div>
                    <div className="content">
                      <h4 className="title">Our Office Address</h4>
                      <p>
                        Rajkamal Building 4th Floor 13,
                        <br />
                        Camac Street Kolkata-700017
                      </p>
                    </div>
                  </div>
                  <div className="list-item">
                    <div className="icon">
                      <i className="fa-sharp fa-solid fa-clock"></i>
                    </div>
                    <div className="content">
                      <h4 className="title">Official Work Time</h4>
                      <span>Sunday & Saturday: 10:00 - 07:00</span>
                    </div>
                  </div>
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

export default ContactUs;
