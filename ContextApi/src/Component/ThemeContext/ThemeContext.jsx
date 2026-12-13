import React, { createContext, useState } from "react";
export const Themedatacontext = createContext()
 
function ThemeContext({ children }) {

  return (

      <div>
        <Themedatacontext.Provider value="davesh">
          {children}
        </Themedatacontext.Provider>
        
      </div>
   
  );
}

export default ThemeContext;
