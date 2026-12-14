import React, { useState } from "react";
import Usercontext from "./Usercontext.js";

function Usercontextprovider({ children }) {
  const [user, setUser] = useState(null);

  return (
    <Usercontext.Provider value={{ user, setUser }}>
      {children}
    </Usercontext.Provider>
  );
}

export default Usercontextprovider;
