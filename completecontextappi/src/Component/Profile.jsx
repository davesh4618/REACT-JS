import React, { useContext } from 'react'
import Usercontext from '../Context/Usercontext.js'
function Profile() {
  const {user} = useContext(Usercontext)
  if (!user) {
    return (
      <div>
        <h2>Profile</h2>
        <p>Please log in first.</p>
      </div>
    );
  }
  return (
    <div>
      <h2>Profile</h2>
      <p>Username: {user.username}</p>
      <p>Password: {user.password}</p>
    </div>
  )
}

export default Profile
