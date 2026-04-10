// CourseSection.jsx

import React from "react";
import { Link } from "react-router-dom";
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

import img1 from "../assets/img/courses/1.png";
import img2 from "../assets/img/courses/2.png";
import img3 from "../assets/img/courses/3.png";
import img4 from "../assets/img/courses/4.png";
import img5 from "../assets/img/courses/5.png";
import img6 from "../assets/img/courses/6.png";

const courses = [
  {
    title: "Interior/Exterior Spatial Design with Smart Tech",
    img: img1,
    link: "interior_exterior_spatial_design_smart_tech.php",
    whatsapp: "Interior/Exterior Spatial Design with Smart Tech.",
  },
  {
    title: "Architectural Assistant",
    img: img2,
    link: "architectural_assistant.php",
    whatsapp: "Architectural Assistant.",
  },
  {
    title: "Web/App Design with UX/UI",
    img: img3,
    link: "web_app_design_with_ux_ui.php",
    whatsapp: "Web/App Design with UX/UI.",
  },
  {
    title: "Fashion/Textile Design Management & Merchandise",
    img: img4,
    link: "fashion_textile_design_management_merchandise.php",
    whatsapp: "Fashion/Textile Design Management & Merchandise.",
  },
  {
    title: "3D Animation & Motion Graphics",
    img: img5,
    link: "three_d_animation_motion_graphics.php",
    whatsapp: "3D Animation And Motion Graphics.",
  },
  {
    title: "Multimedia & Mass Communication with Smart Tech",
    img: img6,
    link: "multimedia_mass_communication_smart_tech.php",
    whatsapp: "Multimedia And Mass Communication with Smart Tech.",
  },
];

const OurCourses = () => {
  return (
    <section className="feature-course pt-50 pb-100">
      <div className="container">
        <div className="section-heading text-center">
          <h4 className="sub-heading wow fade-in-bottom" data-wow-delay="200ms">
            <span className="heading-icon">
              <i className="fa-sharp fa-solid fa-bolt"></i>
            </span>
            Our Courses
          </h4>
          <h2
            className="section-title wow fade-in-bottom"
            data-wow-delay="400ms"
          >
            Our Courses
          </h2>
        </div>

        <div className="course-tab-content tab-content" id="myTabContent">
          <div
            className="tab-pane fade show active"
            id="home"
            role="tabpanel"
            aria-labelledby="home-tab"
          >
            <div className="row gy-4 justify-content-center">
              {courses.map((course, index) => (
                <div className="col-lg-4 col-md-6" key={index}>
                  <div className="course-item">
                    <div className="course-thumb-wrap">
                      <div className="course-thumb">
                        <img src={course.img} alt="course" />
                      </div>
                    </div>
                    <div className="course-content">
                      <h3 className="title">
                        <a href={course.link} style={{ fontSize: "15px" }}>
                          {course.title}
                        </a>
                      </h3>
                    </div>
                    <div className="bottom-content">
                      <a href={course.link} className="course-btn">
                        View Details
                      </a>
                      <a
                        href={`https://api.whatsapp.com/send?phone=9230762794&text=${encodeURIComponent(
                          course.whatsapp
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="course-btn"
                        style={{ color: "green" }}
                      >
                        <i className="fab fa-whatsapp"></i> Whatsapp
                      </a>
                    </div>
                  </div>
                </div>
              ))}

              <div className="col-lg-12 col-md-6 text-center">
                <a href="/allcourses">
                  <button className="ed-primary-btn">All Courses</button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurCourses;
