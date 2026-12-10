import { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import Home from "./Components/Home";
import Aboutus from "./Components/Aboutus";
import Contactus from "./Components/Contactus";
import Navbar from "./Components/navbar/Navbar";
import Product from "./Components/Product";
function App() {
  const [count, setCount] = useState(0);

  return (
    <>
    <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<Aboutus />} />
        <Route path="/contact" element={<Contactus />} />
        <Route path="/product" element={<Product/>} /> 
      </Routes>
    </>
  );
}

export default App;
