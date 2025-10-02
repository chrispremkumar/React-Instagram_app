import React from 'react'
import Feed from './components/Feed'
import Sidebar from './components/Sidebar'
import Suggestions from './components/Suggestions'

function App() {
  return (
    <div className='body'>
      <div className="sidebar"> <Sidebar/> </div>
      <div  className="feed"> <Feed/> </div>
      <div className="suggestions"> <Suggestions /> </div>
    </div>
  )
}

export default App

