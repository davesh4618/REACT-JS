import { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import Home from "./Components/Home";
import Aboutus from "./Components/Aboutus";
import Contactus from "./Components/Contactus";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <nav>
        <Link to="/">
          <h1>Home</h1>
        </Link>

        <Link to="/about">
          <h1>About</h1>
        </Link>

        <Link to="/contact">
          <h1>Contact</h1>
        </Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<Aboutus />} />
        <Route path="/contact" element={<Contactus />} />
      </Routes>
    </>
  );
}

export default App;
