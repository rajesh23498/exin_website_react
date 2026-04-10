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

import Navbar from "../navbar/Navbar";
import Footer from "../footer/Footer";

// Images
import bgImg from "../assets/img/bg-img/page-header-bg.png";
import shape1 from "../assets/img/shapes/page-header-shape-1.png";
import shape2 from "../assets/img/shapes/page-header-shape-2.png";
import shape3 from "../assets/img/shapes/page-header-shape-3.png";

import post1 from "../assets/img/blog/inner-post-1.png";
import post2 from "../assets/img/blog/inner-post-2.png";
import post3 from "../assets/img/blog/inner-post-3.png";
import post4 from "../assets/img/blog/inner-post-4.png";
import post5 from "../assets/img/blog/inner-post-5.png";
import post6 from "../assets/img/blog/inner-post-6.png";
import post7 from "../assets/img/blog/inner-post-7.png";
import post8 from "../assets/img/blog/inner-post-8.png";
import post9 from "../assets/img/blog/inner-post-9.png";

const blogPosts = [
  {
    image: post1,
    title: "The Impact of Technology Modern Classrooms Education",
  },
  {
    image: post2,
    title: "Building Resilience and Empathy in the Classroom",
  },
  {
    image: post3,
    title: "The Importance of Integrating Arts into Science and Technology",
  },
  {
    image: post4,
    title: "How Innovative Pedagogies Are Transforming Education",
  },
  {
    image: post5,
    title: "Online Education Is Empowering Adult Learners",
  },
  {
    image: post6,
    title: "The Critical Role of Education in a Changing Workforce",
  },
  {
    image: post7,
    title: "The Benefits and Challenges of Hybrid Learning Models",
  },
  {
    image: post8,
    title: "Student Achievement Best Practice for Schools and Families",
  },
  {
    image: post9,
    title: "Repurpose mission critical action life items rather total",
  },
];

const Blog = () => {
  return (
    <>
      <title>Blog</title>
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
            <h1 className="title">Blog</h1>
            <h4 className="sub-title">
              <a className="home" href="/">
                Home
              </a>
              <span className="icon">/</span>
              <a className="inner-page" href="/blog">
                Blog
              </a>
            </h4>
          </div>
        </div>
      </section>

      <section className="blog-grid-area pt-120 pb-120">
        <div className="container">
          <div className="row gy-4">
            {blogPosts.map((post, index) => (
              <div className="col-lg-4 col-md-6" key={index}>
                <div
                  className="post-card-2 post-card-3 inner-post-2 wow fade-in-bottom"
                  data-wow-delay="300ms"
                >
                  <div className="post-thumb">
                    <img src={post.image} alt="post" />
                  </div>
                  <div className="post-content-wrap">
                    <div className="post-content">
                      <ul className="post-meta">
                        <li>
                          <i className="fa-sharp fa-regular fa-clock"></i>August
                          15, 2025
                        </li>
                        <li>
                          <i className="fa-sharp fa-regular fa-folder"></i>
                          Marketing
                        </li>
                      </ul>
                      <h3 className="title">
                        <a href="/blog-details">{post.title}</a>
                      </h3>
                      <a href="/blog-details" className="ed-primary-btn">
                        Read More <i className="fa-regular fa-arrow-right"></i>
                      </a>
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

export default Blog;
