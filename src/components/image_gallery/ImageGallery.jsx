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
import Navbar from "../navbar/Navbar";
import Footer from "../footer/Footer";

import bgImg from "../assets/img/bg-img/page-header-bg.png";
import shape1 from "../assets/img/shapes/page-header-shape-1.png";
import shape2 from "../assets/img/shapes/page-header-shape-2.png";
import shape3 from "../assets/img/shapes/page-header-shape-3.png";

const images = [251, 678, 74, 92, 62, 575, 110, 177, 197];

const ImageGallery = () => {
  useEffect(() => {
    const galleryGrid = document.querySelector(".gallery-grid");
    const links = galleryGrid.querySelectorAll("a");
    const imgs = galleryGrid.querySelectorAll("img");
    const lightboxModal = document.getElementById("lightbox-modal");
    const bsModal = new window.bootstrap.Modal(lightboxModal);
    const modalBody = lightboxModal.querySelector(".lightbox-content");

    const createCaption = (caption) =>
      `<div class="carousel-caption d-none d-md-block"><h4 class="m-0">${caption}</h4></div>`;

    const createIndicators = (img) => {
      let markup = "";
      const countSlides = links.length;
      const parentCol = img.closest(".col");
      const curIndex = [...parentCol.parentElement.children].indexOf(parentCol);
      for (let i = 0; i < countSlides; i++) {
        markup += `<button type="button" data-bs-target="#lightboxCarousel" data-bs-slide-to="${i}" ${
          i === curIndex ? "class='active' aria-current='true'" : ""
        } aria-label="Slide ${i + 1}"></button>`;
      }
      return markup;
    };

    const createSlides = (img) => {
      let markup = "";
      const currentImgSrc = img.closest(".gallery-item").getAttribute("href");

      for (const img of imgs) {
        const imgSrc = img.closest(".gallery-item").getAttribute("href");
        const imgAlt = img.getAttribute("alt");
        markup += `<div class="carousel-item${
          currentImgSrc === imgSrc ? " active" : ""
        }">
          <img class="d-block img-fluid w-100" src="${imgSrc}" alt="${imgAlt}"/>
          ${imgAlt ? createCaption(imgAlt) : ""}
        </div>`;
      }
      return markup;
    };

    const createCarousel = (img) => {
      const markup = `
        <div id="lightboxCarousel" class="carousel slide carousel-fade" data-bs-ride="true">
          <div class="carousel-indicators">
            ${createIndicators(img)}
          </div>
          <div class="carousel-inner justify-content-center mx-auto">
            ${createSlides(img)}
          </div>
          <button class="carousel-control-prev" type="button" data-bs-target="#lightboxCarousel" data-bs-slide="prev">
            <span class="carousel-control-prev-icon" aria-hidden="true"></span>
            <span class="visually-hidden">Previous</span>
          </button>
          <button class="carousel-control-next" type="button" data-bs-target="#lightboxCarousel" data-bs-slide="next">
            <span class="carousel-control-next-icon" aria-hidden="true"></span>
            <span class="visually-hidden">Next</span>
          </button>
        </div>
      `;
      modalBody.innerHTML = markup;
    };

    links.forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const currentImg = link.querySelector("img");
        const lightboxCarousel = document.getElementById("lightboxCarousel");

        if (lightboxCarousel) {
          const parentCol = link.closest(".col");
          const index = [...parentCol.parentElement.children].indexOf(
            parentCol
          );
          const bsCarousel = new window.bootstrap.Carousel(lightboxCarousel);
          bsCarousel.to(index);
        } else {
          createCarousel(currentImg);
        }
        bsModal.show();
      });
    });
  }, []);

  return (
    <>
      <title>Image Gallery</title>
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
            <h1 className="title">Image Gallery</h1>
            <h4 className="sub-title">
              <a className="home" href="/">
                Home{" "}
              </a>
              <span className="icon">/</span>
              <a className="inner-page" href="/gallery">
                Image Gallery
              </a>
            </h4>
          </div>
        </div>
      </section>

      <section className="about-section pt-120 pb-120">
        <div className="container">
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4 gallery-grid">
            {images.map((id, idx) => (
              <div className="col" key={idx}>
                <a
                  className="gallery-item"
                  href={`https://picsum.photos/id/${id}/1200/800.webp`}
                >
                  <img
                    src={`https://picsum.photos/id/${id}/480/320.webp`}
                    className="img-fluid"
                    alt={`Gallery Image ${idx + 1}`}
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

export default ImageGallery;
