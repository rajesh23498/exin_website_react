import React from "react";

import "../assets/css/fontawesome.min.css";
import "../assets/css/animate.min.css";
import "../assets/css/keyframe-animation.css";
import "../assets/css/odometer.min.css";
import "../assets/css/nice-select.css";
import "../assets/css/daterangepicker.css";
import "../assets/css/swiper.min.css";
import "../assets/css/main.css";
import "../assets/css/weavers.css";

import bgImg from "../assets/img/bg-img/page-header-bg.png";
import shape1 from "../assets/img/shapes/page-header-shape-1.png";
import shape2 from "../assets/img/shapes/page-header-shape-2.png";
import shape3 from "../assets/img/shapes/page-header-shape-3.png";
import Navbar from "../navbar/Navbar";
import Footer from "../footer/Footer";

// Import course images statically
import img1 from "../assets/img/courses/1.png";
import img2 from "../assets/img/courses/2.png";
import img3 from "../assets/img/courses/3.png";
import img4 from "../assets/img/courses/4.png";
import img5 from "../assets/img/courses/5.png";
import img6 from "../assets/img/courses/6.png";
import img7 from "../assets/img/courses/7.png";
import img8 from "../assets/img/courses/8.png";
import img9 from "../assets/img/courses/9.png";
import img10 from "../assets/img/courses/10.png";
import img11 from "../assets/img/courses/11.png";
import img12 from "../assets/img/courses/12.png";
import img13 from "../assets/img/courses/13.png";
import img14 from "../assets/img/courses/14.png";
import img15 from "../assets/img/courses/15.png";

const courseImages = [
  img1,
  img2,
  img3,
  img4,
  img5,
  img6,
  img7,
  img8,
  img9,
  img10,
  img11,
  img12,
  img13,
  img14,
  img15,
];

const courses = [
  {
    title: "Interior/Exterior Spatial Design with Smart Tech",
    link: "interior_exterior_spatial_design_smart_tech",
  },
  { title: "Architectural Assistant", link: "architectural_assistant" },
  { title: "Web/App Design with UX/UI", link: "web_app_design_with_ux_ui" },
  {
    title: "Fashion/Textile Design Management & Merchandise",
    link: "fashion_textile_design_management_merchandise",
  },
  {
    title: "3D Animation & Motion Graphics",
    link: "three_d_animation_motion_graphics",
  },
  {
    title: "Multimedia & Mass Communication with Smart Tech",
    link: "multimedia_mass_communication_smart_tech",
  },
  {
    title: "Product/Packaging/Communication Design with Smart Tech",
    link: "product_packaging_communication_design_smart_tech",
  },
  {
    title: "Beautician with Image & Lifestyle Design",
    link: "beautician_image_lifestyle_design",
  },
  {
    title:
      "360-Degree Digital Media with Content Management, Branding & Marketing",
    link: "digital_media_content_branding_marketing",
  },
  {
    title:
      "Big Data Science with AI, EI, ML, IoT, Blockchain & Cloud Computing",
    link: "big_data_science_with_ai_ei_ml_iot_blockchain_cloud_computing",
  },
  {
    title:
      "Cybersecurity & Ethical Hacking with Hardware Networking, CCTV Surveillance",
    link: "cybersecurity_ethical_hacking_with_hardware_networking_cctv_surveillance",
  },
  {
    title: "Computer Smart Application & High-Tech Programming",
    link: "computer_smart_application_high_tech_programming",
  },
  {
    title: "GIS & GPS Technology with Remote Sensing",
    link: "gis_gps_technology_with_remote_sensing",
  },
  {
    title: "Computerised Numericals Technology with Applied Simulation",
    link: "computerised_numericals_technology_with_applied_simulation",
  },
  {
    title:
      "Embedded Technology with Microcontroller Semiconductor in Advance Robotics",
    link: "embedded_technology_with_microcontroller_semiconductor_in_advance_robotics",
  },
];

const AllCourses = () => {
  return (
    <>
      <title>All Courses</title>
      <Navbar />
      <section className="page-header">
        <div className="bg-item">
          <div
            className="bg-img"
            style={{ backgroundImage: `url(${bgImg})` }}
          ></div>
          <div className="overlay"></div>
          <div className="shapes">
            <div className="shape shape-1">
              <img src={shape1} alt="shape1" />
            </div>
            <div className="shape shape-2">
              <img src={shape2} alt="shape2" />
            </div>
            <div className="shape shape-3">
              <img src={shape3} alt="shape3" />
            </div>
          </div>
        </div>
        <div className="container">
          <div className="page-header-content">
            <h1 className="title">All Courses</h1>
            <h4 className="sub-title">
              <a className="home" href="/">
                Home
              </a>
              <span className="icon">/</span>
              <a className="inner-page" href="/courses">
                All Courses
              </a>
            </h4>
          </div>
        </div>
      </section>

      <section className="feature-course pt-50 pb-100">
        <div className="container">
          <div className="section-heading text-center">
            <h4
              className="sub-heading wow fade-in-bottom"
              data-wow-delay="200ms"
            >
              <span className="heading-icon">
                <i className="fa-sharp fa-solid fa-bolt"></i>
              </span>
              our courses
            </h4>
            <h2
              className="section-title wow fade-in-bottom"
              data-wow-delay="400ms"
            >
              our courses
            </h2>
          </div>

          <div className="row gy-4 justify-content-center">
            {courses.map((course, index) => (
              <div className="col-lg-4 col-md-6" key={index}>
                <div className="course-item">
                  <div className="course-thumb-wrap">
                    <div className="course-thumb">
                      <img src={courseImages[index]} alt={course.title} />
                    </div>
                  </div>
                  <div className="course-content">
                    <h3 className="title" style={{ fontSize: "15px" }}>
                      <a href={`/${course.link}.php`}>{course.title}</a>
                    </h3>
                  </div>
                  <div className="bottom-content">
                    <a href={`/${course.link}.php`} className="course-btn">
                      View Details
                    </a>
                    <a
                      href={`https://api.whatsapp.com/send?phone=9230762794&text=${encodeURIComponent(
                        course.title
                      )}.`}
                      className="course-btn"
                      target="_blank"
                      rel="noreferrer"
                      style={{ color: "green" }}
                    >
                      <i className="fab fa-whatsapp"></i> Whatsapp
                    </a>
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

export default AllCourses;
