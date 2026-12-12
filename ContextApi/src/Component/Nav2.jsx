import React from 'react'
import './Nav2.css'

function Nav2(props) {
  return (
    <div className="navbar">
      <h1 className="nav-item">home</h1>
      <h1 className="nav-item">about</h1>
      <h1 className="nav-item">services</h1>
      <h1 className="nav-item">contact</h1>
      <h1 className="nav-item">{props.theme}</h1>

    </div>
  )
}

export default Nav2