import React, { useContext } from 'react'
import Nav2 from './Nav2'

function Navbar(props) {

  return (
    <div>
      <Nav2  />
      {props.children}
    </div>
  )
}

export default Navbar
