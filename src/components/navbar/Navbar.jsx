import React, { useEffect, useState } from "react";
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

import logo from "../assets/img/logo/7.png";
import logo1 from "../assets/img/logo/7.png";
import logoMobile from "../assets/img/logo/7.png";

import "bootstrap/dist/js/bootstrap.bundle.min.js";

const Navbar = () => {
  const [isSticky, setIsSticky] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [aboutOpen, setAboutOpen] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <>
      <div className="floating-buttons">
        <a
          href="https://api.whatsapp.com/send?phone=9230762794&text=Hola%21%20."
          className="float"
          target="_blank"
        >
          <i className="fab fa-whatsapp"></i>
        </a>
        <a href="tel:+918017486656" className="call-button">
          <i className="fas fa-phone-alt"></i>
        </a>
      </div>

      <header
        className={`header header-3 header-6 ${
          isSticky ? "fixed-top sticky-active" : ""
        }`}
      >
        <div className="top-bar">
          <div className="container">
            <div className="top-bar-inner">
              <div className="top-bar-left">
                <ul className="top-bar-list">
                  <li>
                    <i className="fa-regular fa-phone"></i>
                    <a href="tel:+919230762794"> +91-9230762794</a>
                  </li>
                  <li>
                    <i className="fa-regular fa-phone"></i>
                    <a href="tel:+918017486656">+91-8017486656</a>
                  </li>
                  <li>
                    <i className="fa-regular fa-clock"></i>
                    <span>Mon - Sat: 8:00 AM - 06:00 PM</span>
                  </li>
                </ul>
              </div>
              <div className="top-bar-right">
                <div className="register-box">
                  <div className="icon">
                    <i className="fa-regular fa-user"></i>
                  </div>
                  <a href="#">Login / Register</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className={`primary-header ${
            isSticky ? "fixed-top sticky-active" : ""
          }`}
        >
          <div className="container">
            <div className="primary-header-inner">
              <div className="header-logo d-lg-block">
                <a href="index.php">
                  <img src={logo} width="100" alt="Logo" />
                </a>
              </div>
              <div className="header-menu-wrap">
                <div className="mobile-menu-items">
                  <ul className="sub-menu">
                    <li className="menu-item-has-children active">
                      <a href="/">Home</a>
                    </li>
                    <li className="menu-item-has-children">
                      <a href="#">About Us</a>
                      <ul>
                        <li>
                          <a href="/abouts_main">About Us</a>
                        </li>
                        <li>
                          <a href="/achievements">Achievements & Honours</a>
                        </li>
                        <li>
                          <a href="/management">Management</a>
                        </li>
                        <li>
                          <a href="/credibility">Credibility</a>
                        </li>
                        <li>
                          <a href="/testimonials">Testimonials</a>
                        </li>
                        <li>
                          <a href="/placement">Placement</a>
                        </li>
                      </ul>
                    </li>
                    <li>
                      <a href="/allcourses">Courses</a>
                    </li>
                    <li>
                      <a href="/blog">Blog</a>
                    </li>
                    <li className="menu-item-has-children">
                      <a href="#">Gallery</a>
                      <ul>
                        <li>
                          <a href="/image_gallery">Image Gallery</a>
                        </li>
                        <li>
                          <a href="/video_gallery_main">Video Gallery</a>
                        </li>
                      </ul>
                    </li>
                    <li>
                      <a href="/contactus">Contact</a>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="header-right-wrap">
                <div className="header-right">
                  <a href="/contactus" className="ed-primary-btn header-btn">
                    Book Appointment
                  </a>
                  <div className="header-logo d-none d-lg-none">
                    <a href="/">
                      <img src={logo1} alt="Logo" />
                    </a>
                  </div>
                  <div className="header-right-item d-lg-none d-md-block">
                    <button
                      onClick={toggleMobileMenu}
                      className="mobile-side-menu-toggle"
                      data-bs-toggle="offcanvas"
                      data-bs-target="#offcanvasRight"
                      aria-controls="offcanvasRight"
                    >
                      <i className="fa-sharp fa-solid fa-bars"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div className={`mobile-side-menu ${mobileMenuOpen ? "open" : ""}`}>
        <div className="side-menu-content">
          <div className="side-menu-head">
            <a href="index.html">
              <img src={logoMobile} alt="logo" />
            </a>
            <button
              className="mobile-side-menu-close"
              onClick={toggleMobileMenu}
            >
              <i className="fa-regular fa-xmark"></i>
            </button>
          </div>
          <ul className="side-menu-list">
            <li>
              <i className="fa-light fa-location-dot"></i>Address :{" "}
              <span>Amsterdam, 109-74</span>
            </li>
            <li>
              <i className="fa-light fa-phone"></i>Phone :{" "}
              <a href="tel:+01569896654">+01 569 896 654</a>
            </li>
            <li>
              <i className="fa-light fa-envelope"></i>Email :{" "}
              <a href="mailto:info@example.com">info@example.com</a>
            </li>
          </ul>
        </div>
      </div>
      {mobileMenuOpen && (
        <div
          className="mobile-side-menu-overlay"
          onClick={toggleMobileMenu}
        ></div>
      )}

      {/* <button
        class="btn btn-primary"
        type="button"
        data-bs-toggle="offcanvas"
        data-bs-target="#offcanvasRight"
        aria-controls="offcanvasRight"
      >
        Toggle right offcanvas
      </button> */}

      <div
        className="offcanvas offcanvas-end"
        tabIndex="-1"
        id="offcanvasRight"
        aria-labelledby="offcanvasRightLabel"
      >
        <div className="offcanvas-header border-bottom">
          <h5 className="offcanvas-title" id="offcanvasRightLabel">
            <img src={logoMobile} alt="logo" width={80} />
          </h5>
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>

        <div className="offcanvas-body">
          <ul className="list-unstyled">
            <li className="mb-2">
              <a
                href="/"
                className="text-decoration-none d-block fw-bold py-2 px-1"
              >
                Home
              </a>
            </li>
            <hr />

            {/* About Us Dropdown */}
            <li className="mb-2">
              <button
                className="btn w-100 text-start fw-bold px-1"
                onClick={() => setAboutOpen(!aboutOpen)}
              >
                About Us
                <span className="float-end">{aboutOpen ? "▲" : "▼"}</span>
              </button>
              <hr />
              {aboutOpen && (
                <ul className="list-unstyled ps-3 pt-1">
                  <li>
                    <a href="about.php" className="d-block py-2 ">
                      About Us
                    </a>
                  </li>
                  <hr />

                  <li>
                    <a
                      href="achievements_and_honors.php"
                      className="d-block py-1 "
                    >
                      Achievements & Honours
                    </a>
                  </li>
                  <hr />
                  <li>
                    <a href="management.php" className="d-block py-1 ">
                      Management
                    </a>
                  </li>
                  <hr />
                  <li>
                    <a href="credibility.php" className="d-block py-1">
                      Credibility
                    </a>
                  </li>
                  <hr />
                  <li>
                    <a href="testimonials.php" className="d-block py-1">
                      Testimonials
                    </a>
                  </li>
                  <hr />
                  <li>
                    <a href="placement.php" className="d-block py-1">
                      Placement
                    </a>
                  </li>
                  <hr />
                </ul>
              )}
            </li>

            <li className="mb-2">
              <a
                href="all_course.php"
                className="text-decoration-none d-block py-2 fw-bold px-1 "
              >
                Courses
              </a>
            </li>
            <hr />

            <li className="mb-2">
              <a
                href="blog.php"
                className="text-decoration-none d-block py-2 fw-bold px-1"
              >
                Blog
              </a>
            </li>
            <hr />

            {/* Gallery Dropdown */}
            <li className="mb-2">
              <button
                className="btn w-100 text-start fw-bold px-1"
                onClick={() => setGalleryOpen(!galleryOpen)}
              >
                Gallery
                <span className="float-end">{galleryOpen ? "▲" : "▼"}</span>
              </button>
              <hr />
              {galleryOpen && (
                <ul className="list-unstyled ps-3 pt-2">
                  <li>
                    <a href="image_gallery.php" className="d-block py-1">
                      Image Gallery
                    </a>
                  </li>
                  <hr />
                  <li>
                    <a href="video_gallery.php" className="d-block py-1">
                      Video Gallery
                    </a>
                  </li>
                  <hr />
                </ul>
              )}
            </li>

            <li className="mb-2">
              <a
                href="contact.php"
                className="text-decoration-none d-block py-2 fw-bold px-1"
              >
                Contact
              </a>
            </li>
            <hr />
            <div className=" pt-3">
              <h5 className="fw-bold mb-3">Contact Info</h5>

              {/* Email */}
              <p className="mb-2 d-flex align-items-center mt-4 ">
                <span className="icon-box me-2">
                  <i className="fas fa-envelope text-primary"></i>
                </span>
                <a
                  href="mailto:info@example.com"
                  className="text-decoration-none fw-bold text-black"
                >
                  info@example.com
                </a>
              </p>

              {/* Phone */}
              <p className="mb-2 d-flex align-items-center">
                <span className="icon-box me-2">
                  <i className="fas fa-phone-alt text-success"></i>
                </span>
                <a
                  href="tel:+911234567890"
                  className="text-decoration-none fw-bold text-black"
                >
                  +91 12345 67890
                </a>
              </p>

              {/* Address */}
              <p className="mb-0 d-flex align-items-center fw-bold text-black">
                <span className="icon-box me-2">
                  <i className="fas fa-map-marker-alt text-danger"></i>
                </span>
                123, Your Street, Your City
              </p>
            </div>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Navbar;
