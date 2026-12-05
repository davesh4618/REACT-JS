import { useState } from "react";
import Header from "./Component/Header/Header.jsx";
import "./App.css";
import Footer from "./Component/Footer/Footer.jsx";
import Home from "./Component/Home/Home.jsx";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <p className="bg-green-200">hello</p>
      <Header></Header>
      <Home></Home>
      <Footer></Footer>
    </>
  );
}

export default App;
