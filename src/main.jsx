import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import ReactDom from "react-dom/client";
import {
  Route,
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
} from "react-router-dom";

import HeroSection from "./components/herosection/HeroSection.jsx";
import AboutsMain from "./components/abouts_main/AboutsMain.jsx";
import Achievements from "./components/achievements/Achievements.jsx";
import Management from "./components/management/Management.jsx";
import Credibility from "./components/credibility/Credibility.jsx";
import Testimonials from "./components/testimonials/Testimonials.jsx";
import Placement from "./components/placement/Placement.jsx";
import AllCourses from "./components/all_courses/AllCourses.jsx";
import Blog from "./components/blog/blog.jsx";
import ImageGallery from "./components/image_gallery/ImageGallery.jsx";
import VideoGalleryMain from "./components/video_gallery_main/VideoGalleryMain.jsx";
import ContactUs from "./components/contactus/ContactUs.jsx";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route>
      <Route path="/" element={<HeroSection />}></Route>
      <Route path="/abouts_main" element={<AboutsMain />}></Route>
      <Route path="/achievements" element={<Achievements />}></Route>
      <Route path="/management" element={<Management />}></Route>
      <Route path="/credibility" element={<Credibility />}></Route>
      <Route path="/testimonials" element={<Testimonials />}></Route>
      <Route path="/placement" element={<Placement />}></Route>
      <Route path="/allcourses" element={<AllCourses />}></Route>
      <Route path="/blog" element={<Blog />}></Route>
      <Route path="/image_gallery" element={<ImageGallery />}></Route>
      <Route path="/video_gallery_main" element={<VideoGalleryMain />}></Route>
      <Route path="/contactus" element={<ContactUs />}></Route>
    </Route>
  )
);

ReactDom.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router}>
      <App />
    </RouterProvider>
  </React.StrictMode>
);
