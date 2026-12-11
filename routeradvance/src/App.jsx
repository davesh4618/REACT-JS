import { useState } from "react";
import "./App.css";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";
import Home from "../pages/Home";
import About from "../pages/About";
import Product from "../pages/Product";
import { Route, Routes } from "react-router-dom";
import Notfound from "../component/notfound";
import Men from "../pages/Men";
import Women from "../pages/Women";
import Course from "../pages/Courses";
import CoursesDetail from "../pages/CoursesDetail";
function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/course" element={<Course />} />
        <Route path="/course/:courseId" element={<CoursesDetail />} />
        <Route path="/product" element={<Product />}>
          <Route path="/product/men" element={<Men />} />
          <Route path="/product/women" element={<Women />} />
        </Route>
        <Route path="*" element={<Notfound />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
