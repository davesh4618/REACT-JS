import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import Usercontextprovider from "./Context/Usercontextprovider";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
     <Usercontextprovider>
      <h1>Hello, React!</h1>
     </Usercontextprovider>
    </>
  );
}

export default App;
