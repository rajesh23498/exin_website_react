// src/components/VideoSection.jsx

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

// Image import
import videoImg from "../assets/img/new-update/video-img.png";

const videos = [
  {
    id: 1,
    url: "https://youtu.be/JwC-Qx1lJso?feature=shared",
    thumbnail: videoImg,
  },
  {
    id: 2,
    url: "https://youtu.be/JwC-Qx1lJso?feature=shared",
    thumbnail: videoImg,
  },
  {
    id: 3,
    url: "https://youtu.be/JwC-Qx1lJso?feature=shared",
    thumbnail: videoImg,
  },
  {
    id: 4,
    url: "https://youtu.be/JwC-Qx1lJso?feature=shared",
    thumbnail: videoImg,
  },
  {
    id: 5,
    url: "https://youtu.be/JwC-Qx1lJso?feature=shared",
    thumbnail: videoImg,
  },
  {
    id: 6,
    url: "https://youtu.be/JwC-Qx1lJso?feature=shared",
    thumbnail: videoImg,
  },
];

const VideoGallery = () => {
  return (
    <section className="video-section pt-120 pb-120">
      <div className="round-shape"></div>
      <div className="container">
        <div className="section-heading text-center">
          <h4 className="sub-heading wow fade-in-bottom" data-wow-delay="200ms">
            <span className="heading-icon">
              <i className="fa-sharp fa-solid fa-bolt"></i>
            </span>
            Video Gallery
          </h4>
          <h2
            className="section-title wow fade-in-bottom"
            data-wow-delay="400ms"
          >
            Video Gallery
          </h2>
        </div>

        <div className="row">
          {videos.map((video) => (
            <div className="col-lg-4 pt-3" key={video.id}>
              <div
                className="video-wrap wow fade-in-bottom"
                data-wow-delay="500ms"
              >
                <div className="shapes">
                  <div className="shape-1"></div>
                </div>
                <div className="video-img">
                  <img src={video.thumbnail} alt="video" target="blank" />
                  <div className="video-btn">
                    <a
                      className="video-popup venobox"
                      data-autoplay="true"
                      data-vbtype="video"
                      href={video.url}
                    >
                      <div className="play-btn">
                        <i className="fa-sharp fa-solid fa-play"></i>
                      </div>
                      <div className="ripple"></div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <div
            className="col-lg-12 col-md-6 pt-50"
            style={{ textAlign: "center" }}
          >
            <button className="ed-primary-btn">All Courses</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoGallery;
