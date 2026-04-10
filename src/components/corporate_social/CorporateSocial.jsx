import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

// Swiper styles
import "swiper/css";
import "swiper/css/navigation";

// Essential CSS only
import "../assets/css/bootstrap.min.css";
import "../assets/css/fontawesome.min.css";
import "../assets/css/animate.min.css";
import "../assets/css/swiper.min.css";
import "../assets/css/main.css";
import "../assets/css/weavers.css";

// Images
import img1 from "../assets/img/carpo/1.png";
import img2 from "../assets/img/carpo/2.png";
import img3 from "../assets/img/images/course-feature-3.png";
import img4 from "../assets/img/images/course-feature-4.png";

const csrItems = [
  {
    title: "WOMEN EMPOWERMENT",
    link: "women_empowerment.php",
    image: img1,
  },
  {
    title: "HOLISTIC GROWTH",
    link: "holistic_growth.php",
    image: img2,
  },
  {
    title: "SELF EMPLOYMENT",
    link: "self_employment.php",
    image: img3,
  },
  {
    title: "EMPOWERMENT OF PHYSICALLY CHALLENGED",
    link: "empowerment_of_physically_challenged.php",
    image: img4,
  },
];

const CorporateSocial = () => {
  return (
    <section className="course-feature pt-120 pb-120">
      <div className="container">
        <div className="course-top heading-space d-flex justify-content-between align-items-center">
          <div className="section-heading mb-0">
            <h4
              className="sub-heading wow fade-in-bottom"
              data-wow-delay="200ms"
            >
              <span className="heading-icon">
                <i className="fa-sharp fa-solid fa-bolt"></i>
              </span>
              CORPORATE SOCIAL RESPONSIBILITY
            </h4>
            <h2
              className="section-title wow fade-in-bottom"
              data-wow-delay="400ms"
            >
              CORPORATE SOCIAL RESPONSIBILITY
            </h2>
          </div>
          <div className="swiper-arrow d-flex gap-2">
            <div className="swiper-button-prev custom-nav">
              <i className="fa fa-arrow-left"></i>
            </div>
            <div className="swiper-button-next custom-nav">
              <i className="fa fa-arrow-right"></i>
            </div>
          </div>
        </div>

        <div className="course-feature-carosuel mt-4">
          <Swiper
            modules={[Autoplay]}
            spaceBetween={20}
            slidesPerView={4}
            loop={true}
            autoplay={{ delay: 2000 }}
            breakpoints={{
              320: { slidesPerView: 2 },
              768: { slidesPerView: 3 },
              1024: { slidesPerView: 4 },
            }}
          >
            {csrItems.map((item, index) => (
              <SwiperSlide key={index}>
                <div className="course-feature-item">
                  <div className="course-feature-img">
                    <img src={item.image} alt="course" />
                  </div>
                  <div className="content text-center">
                    <h3 className="title">
                      <a href={item.link}>{item.title}</a>
                    </h3>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default CorporateSocial;
