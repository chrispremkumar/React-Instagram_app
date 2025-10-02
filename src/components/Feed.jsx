import React from 'react'
import Stories from './Stories'
import Post from './Post'

function Feed() {
  return (
    <div className=''>
      <div className='nav-bar '>
        <div className='d-flex justify-content-around align-items-center'>
          <img className='nav-logo' src="src\assets\Instagram_logo.svg.png" alt="IG-lo" />
          <div className='search-field w-50' >
            <i className="bi bi-search"></i>
            <input type="text"  placeholder='Search'/>
          </div>
          <i className="bi bi-heart"></i>
        </div>
      </div>
      <div className='w-100 d-flex justify-content-center'><Stories /></div>
      <div> <Post /> </div>

    </div>
  )
}

export default Feed