import React from 'react'
import './Nav2.css'
import { Themedatacontext } from './ThemeContext/ThemeContext.jsx'
import { useContext } from 'react'

function Nav2() {
  const data = useContext(Themedatacontext)
  return (
    <div className="navbar">
      <h1 className="nav-item">home</h1>
      <h1 className="nav-item">about</h1>
      <h1 className="nav-item">services</h1>
      <h1 className="nav-item">contact</h1>
      <h1 className="nav-item">{data}</h1>
      
      

    </div>
  )
}

export default Nav2