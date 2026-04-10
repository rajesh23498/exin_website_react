// src/components/BlogSection.jsx

import React from "react";

// ✅ CSS Imports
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

// ✅ Image Imports
import post1 from "../assets/img/blog/post-1.jpg";
import post10 from "../assets/img/blog/post-10.png";
import post11 from "../assets/img/blog/post-11.png";

const LatestNews = () => {
  return (
    <section className="blog-section pt-120 pb-120">
      <div className="container">
        <div className="section-heading text-center">
          <h4 className="sub-heading wow fade-in-bottom" data-wow-delay="200ms">
            <span className="heading-icon">
              <i className="fa-sharp fa-solid fa-bolt"></i>
            </span>
            News & Blogs
          </h4>
          <h2
            className="section-title wow fade-in-bottom"
            data-wow-delay="400ms"
          >
            Latest News Updates
          </h2>
        </div>

        <div className="row gy-lg-0 gy-4 justify-content-center post-card-2-wrap">
          <div className="col-lg-6 col-md-12">
            <div
              className="post-card post-card-1 post-card-5 wow fade-in-bottom"
              data-wow-delay="200ms"
            >
              <div className="post-thumb">
                <img src={post1} alt="post" />
              </div>
              <div className="post-content-wrap">
                <div className="post-content">
                  <span className="category">Learning</span>
                  <h3 className="title">
                    <a href="blog-details.php">
                      Repurpose mission critical action life items rather total
                      linkage suds
                    </a>
                  </h3>
                  <ul className="post-meta">
                    <li>
                      <i className="fa-sharp fa-regular fa-clock"></i>August 15,
                      2025
                    </li>
                    <li>
                      <i className="fa-sharp fa-regular fa-folder"></i>Marketing
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6 col-md-12">
            <div className="post-wrap-card">
              {/* Post Card 10 */}
              <div className="post-card-2 post-card-3 grid-post">
                <div className="post-thumb">
                  <img src={post10} alt="post" />
                </div>
                <div className="post-content-wrap">
                  <div className="post-content">
                    <h3 className="title">
                      <a href="blog-details.php">
                        The Impact of Technology Modern Classrooms Education
                      </a>
                    </h3>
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
                    <a href="blog-details.php" className="ed-primary-btn">
                      Learn More <i className="fa-regular fa-arrow-right"></i>
                    </a>
                  </div>
                </div>
              </div>

              {/* Post Card 11 */}
              <div className="post-card-2 post-card-3 grid-post mb-0">
                <div className="post-thumb">
                  <img src={post11} alt="post" />
                </div>
                <div className="post-content-wrap">
                  <div className="post-content">
                    <h3 className="title">
                      <a href="blog-details.php">
                        The Impact of Technology Modern Classrooms Education
                      </a>
                    </h3>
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
                    <a href="blog-details.php" className="ed-primary-btn">
                      Learn More <i className="fa-regular fa-arrow-right"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LatestNews;
