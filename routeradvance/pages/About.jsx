import React from 'react'
import { useNavigate } from 'react-router-dom';
export default function About() {
  const navigate = useNavigate();
  return (
    <div>
      <button onClick={()=>{
        navigate('/')
      }} className='bg-amber-300 font-bold rounded-2xl  border-red-200'>back to home page</button>
      <h1>About</h1>
    </div>
  )
}
