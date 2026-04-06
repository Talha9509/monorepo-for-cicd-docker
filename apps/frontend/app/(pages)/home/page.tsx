
import React from 'react'
export default async function page  ()  {
    const url=process.env.BACKEND
    const response=await fetch(`${url}/home`,{method:'GET'})
    const data=await response.json()
  return (
    <div>
      home
      <div>
        {data.message}
      </div>
    </div>
  )
}


