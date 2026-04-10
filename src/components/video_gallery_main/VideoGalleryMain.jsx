import React, { useEffect } from "react";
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

import bgImg from "../assets/img/bg-img/page-header-bg.png";
import shape1 from "../assets/img/shapes/page-header-shape-1.png";
import shape2 from "../assets/img/shapes/page-header-shape-2.png";
import shape3 from "../assets/img/shapes/page-header-shape-3.png";

import Navbar from "../navbar/Navbar";
import Footer from "../footer/Footer";

const videos = [
  "https://www.youtube.com/embed/w9HdyQp_2d4",
  "https://www.youtube.com/embed/umpmd7Sm2tE",
  "https://www.youtube.com/embed/mU90BzH-ksQ",
  "https://www.youtube.com/embed/m85xILp1bPw",
  "https://www.youtube.com/embed/HKBnwXn7DUM",
  "https://www.youtube.com/embed/haEmKRQbzcY",
];

const thumbnails = [
  "https://img.youtube.com/vi/tgbNymZ7vqY/0.jpg",
  "https://img.youtube.com/vi/oHg5SJYRHA0/0.jpg",
  "https://img.youtube.com/vi/tgbNymZ7vqY/0.jpg",
  "https://img.youtube.com/vi/oHg5SJYRHA0/0.jpg",
  "https://img.youtube.com/vi/tgbNymZ7vqY/0.jpg",
  "https://img.youtube.com/vi/oHg5SJYRHA0/0.jpg",
];

const VideoGalleryMain = () => {
  useEffect(() => {
    const links = document.querySelectorAll(".gallery-item");
    const modal = document.getElementById("lightbox-modal");
    const modalBody = modal.querySelector(".lightbox-content");
    const bsModal = new window.bootstrap.Modal(modal);

    links.forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const videoURL = link.getAttribute("href");
        const isYouTube =
          videoURL.includes("youtube.com") || videoURL.includes("youtu.be");
        const isMP4 = videoURL.endsWith(".mp4");

        let embed = "";

        if (isYouTube) {
          embed = `<iframe width="100%" height="600" src="${videoURL}?autoplay=1" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
        } else if (isMP4) {
          embed = `<video width="100%" height="auto" controls autoplay><source src="${videoURL}" type="video/mp4">Your browser does not support HTML5 video.</video>`;
        } else {
          embed = `<p class="text-danger">Unsupported video type</p>`;
        }

        modalBody.innerHTML = embed;
        bsModal.show();
      });
    });

    modal.addEventListener("hidden.bs.modal", () => {
      modalBody.innerHTML = "";
    });
  }, []);

  return (
    <>
      <title>Video Gallery</title>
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
            <h1 className="title">Video Gallery</h1>
            <h4 className="sub-title">
              <a className="home" href="/">
                Home{" "}
              </a>
              <span className="icon">/</span>
              <a className="inner-page" href="/video-gallery">
                Video Gallery
              </a>
            </h4>
          </div>
        </div>
      </section>

      <section className="about-section pt-120 pb-120">
        <div className="container">
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4 gallery-grid">
            {videos.map((video, index) => (
              <div className="col" key={index}>
                <a className="gallery-item" href={video}>
                  <img
                    src={thumbnails[index]}
                    className="img-fluid"
                    alt={`Video ${index + 1}`}
                  />
                </a>
              </div>
            ))}
          </div>
        </div>

        <div
          className="modal fade lightbox-modal"
          id="lightbox-modal"
          tabIndex="-1"
        >
          <div className="modal-dialog modal-dialog-centered modal-fullscreen">
            <div className="modal-content">
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
              <div className="modal-body">
                <div className="lightbox-content"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default VideoGalleryMain;
