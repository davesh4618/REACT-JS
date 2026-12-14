import React from 'react'
import {useState ,useContext} from 'react'
import Usercontext from '../Context/Usercontext.js'

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const {setUser} = useContext(Usercontext)
  const handlesubmit = (e) => {
    e.preventDefault();
    console.log("submit button clicked")
    setUser({username, password})
  }
  return (
    <div>
      <input type="text" 
      value={username} 
      onChange= {(e)=>{
        setUsername(e.target.value)
      }} placeholder="Username" />
      <input type="password" 
      value={password}
      onChange= {(e)=>{
        setPassword(e.target.value)
      }}
      placeholder="Password" />
      <button onClick={handlesubmit}>submit</button>
    </div>
  )
}

export default Login
