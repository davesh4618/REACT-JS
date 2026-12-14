import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import Usercontextprovider from "./Context/Usercontextprovider";
import Login from "./Component/Login";
import Profile from "./Component/profile";
function App() {
 

  return (
    <>
      <Usercontextprovider>
        <h1>Hello, React!</h1>
        <Login />
        <Profile />
      </Usercontextprovider>
    </>
  );
}

export default App;
