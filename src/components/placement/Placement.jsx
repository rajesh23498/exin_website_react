// src/components/PlacementTable.jsx

import React, { useEffect } from "react";
import $ from "jquery";
// import "../assest/js/datatables.net-dt/js/dataTables.dataTables";
// import "../assest/js/datatables.net-dt/css/jquery.dataTables.css";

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

// Image imports (React handles image paths via import)
import bgImg from "../assets/img/bg-img/page-header-bg.png";
import shape1 from "../assets/img/shapes/page-header-shape-1.png";
import shape2 from "../assets/img/shapes/page-header-shape-2.png";
import shape3 from "../assets/img/shapes/page-header-shape-3.png";

import Navbar from "../navbar/Navbar";
import Footer from "../footer/Footer";

const PlacementTable = () => {
  return (
    <>
      <title>Placement</title>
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
            <h1 className="title">Placement</h1>
            <h4 className="sub-title">
              <a className="home" href="/">
                Home{" "}
              </a>
              <span className="icon">/</span>
              <a className="inner-page" href="/placement">
                Placement
              </a>
            </h4>
          </div>
        </div>
      </section>

      <section className="placement-table-section pt-120 pb-120">
        <div className="container">
          <div className="table-responsive">
            <table
              id="placement-table"
              className="table table-striped table-bordered table-hover"
            >
              <thead>
                <tr className="table-header">
                  <th>S.no</th>
                  <th>Year</th>
                  <th>Student Name</th>
                  <th>Employment Type</th>
                  <th>Company Name</th>
                  <th>Batch</th>
                  <th>Branch Name</th>
                  <th>Placement Place</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>2023</td>
                  <td>John Doe</td>
                  <td>Full-time</td>
                  <td>XYZ Corp.</td>
                  <td>A1</td>
                  <td>Computer Science</td>
                  <td>Bangalore</td>
                </tr>
                <tr>
                  <td>2</td>
                  <td>2023</td>
                  <td>Jane Smith</td>
                  <td>Intern</td>
                  <td>ABC Ltd.</td>
                  <td>A1</td>
                  <td>Mechanical</td>
                  <td>Hyderabad</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <style>{`
        .table th, .table td {
          padding: 15px;
          text-align: center;
          font-size: 14px;
          color: #555;
        }
        .table thead {
          background-color: #f39c12;
          color: #fff;
        }
        .table-striped tbody tr:nth-child(odd) {
          background-color: #f9f9f9;
        }
        .table-bordered {
          border: 1px solid #ddd;
        }
        .table-hover tbody tr:hover {
          background-color: #f1c40f;
          color: #fff;
        }
        @media (max-width: 768px) {
          .table th, .table td {
            padding: 10px;
            font-size: 12px;
          }
        }
      `}</style>
      <Footer />
    </>
  );
};

export default PlacementTable;
