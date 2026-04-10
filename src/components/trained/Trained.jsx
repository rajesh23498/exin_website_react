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

export default function Trained() {
  return (
    <>
      <section className="counter-section">
        <div className="container">
          <div className="row counter-wrap gy-lg-0 gy-5">
            <div className="col-lg-3 col-md-6">
              <div
                className="counter-item item-1 white-content wow fade-in-bottom"
                data-wow-delay="200ms"
              >
                <h3 className="title">
                  <span className="odometer" data-count="28,789">
                    0
                  </span>
                  +
                </h3>
                <p>Successfully Trained</p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div
                className="counter-item white-content wow fade-in-bottom"
                data-wow-delay="400ms"
              >
                <h3 className="title">
                  <span className="odometer" data-count="36,344">
                    0
                  </span>
                  +
                </h3>
                <p>classNamees Completed</p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div
                className="counter-item white-content wow fade-in-bottom"
                data-wow-delay="500ms"
              >
                <h3 className="title">
                  <span className="odometer" data-count="93.49">
                    0
                  </span>
                  %
                </h3>
                <p>Placement Track</p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div
                className="counter-item item-4 white-content wow fade-in-bottom"
                data-wow-delay="600ms"
              >
                <h3 className="title">
                  <span className="odometer" data-count="21.23">
                    0
                  </span>
                  %
                </h3>
                <p>Self-Eploymemt Track</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
