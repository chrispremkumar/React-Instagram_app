import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

function Stories() {

        const[stories,setStories]= useState([]);

        const navigate = useNavigate();

        let tot = 0;

        useEffect(()=>{
          fetch('http://localhost:3000/Story')
          .then((data)=> data.json())
          .then((data)=> setStories(data))
          .catch((err)=> console.log(err))
        },[])

  return (
    <div className='story'>

            <div className='d-none'>
              {tot = stories.length}
            </div>

        {stories.length > 0 ? (
          
                stories.map((story)=>(
                  <div className='story-item' key={story.id} onClick={()=>{navigate(`/Story/${story.id}/${tot}`)}}>
                      <div className='gradient-border'>
                        <img className='story-dp' src={story.user.profile_pic} alt="story_image"/>
                      </div>
                      <p className='text-truncate username' >{story.user.username}</p>

                  </div>
                ))      
        ):(
          <div>
             <p>Loading</p>
          </div>
        )}

    </div>
  )
}

export default Stories



