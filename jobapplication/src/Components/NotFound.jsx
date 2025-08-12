import React from 'react'
import { useNavigate } from 'react-router-dom'

const NotFound = () => {

    const navigate = useNavigate()
  return (
    <div>
      <h2>404 | Page not Found</h2>
      <br />
      <button className='btn' onClick={ ()=>navigate('/')}>Go to HomePage</button>
    </div>
  )
}

export default NotFound
