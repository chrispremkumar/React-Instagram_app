import React from 'react'
import { useNavigate } from 'react-router-dom'

function Sidebar() {

          const navigate = useNavigate();

  return (
    <div className="sidebar-container d-flex flex-column justify-content-between ">
       
       <div className='logo-box p-3' >
            <i class="bi bi-instagram"></i>
            <img
            className="logo"
            src="src/assets/Instagram_logo.svg.png"
            alt="Instagram Logo"
          />
          </div>

     
      <div className="menu-items p-3 d-flex flex-column gap-2">

          
          <div onClick={()=>{ navigate('/')}} className="sidebar-link"><i className="bi bi-house-door"></i> <p>Home</p></div>
          <div className="sidebar-link search"><i className="bi bi-search"></i><p>Search</p></div>
          <div className="sidebar-link"><i className="bi bi-compass"></i><p>Explore</p></div>
          <div className="sidebar-link"><i className="bi bi-play-btn"></i><p>Reels</p></div>
          <div className="sidebar-link chat"><i className="bi bi-chat"></i><p>Messages</p></div>
          <div className="sidebar-link heart"><i className="bi bi-heart"></i><p>Notifications</p></div>
          <div className="sidebar-link"><i className="bi bi-plus-square"></i><p>Create</p></div>
          <div onClick={()=>{ navigate('/profile')}} className="sidebar-link"><i className="bi bi-person-circle"></i><p>Profile</p></div>
      </div>

      <div className="bottom-menu p-3 d-flex flex-column gap-3">
        <div className="sidebar-link more"><i className="bi bi-list"></i><p>More</p></div>
        <div className="sidebar-link also-from-meta"><i className="bi bi-boxes"></i><p>Also from Meta</p></div>
      </div>
    </div>
  )
}

export default Sidebar
