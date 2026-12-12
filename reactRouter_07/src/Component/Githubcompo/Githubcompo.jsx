import React from 'react'
import { useEffect, useState } from 'react'
function Githubcompo() {
  const [data, setData] = useState({});
   useEffect(() => {
    fetch('https://api.github.com/users/hiteshchoudhary')
    .then((res) => res.json())
    .then((data) =>{
      console.log(data)
      setData(data)
    } )
     
    }, [])
    
  return (
     
   <>
    <h1 className='text-2xl font-bold bg-amber-400'>Github folowers {data.followers}</h1>
    <img src={data.avatar_url} alt="github profile" />
    </>
  )
}

export default Githubcompo
