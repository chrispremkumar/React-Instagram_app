import axios from 'axios';
import React, { useEffect, useState } from 'react'

function Post() {

    const[posts,setPosts] = useState([]);
    const[likes,setLikes] = useState(0);

    useEffect(()=>{
        axios.get('http://localhost:3000/post')
        .then((data)=> setPosts(data.data))
        .then((data)=> setLikes(data.data.Likes.value))
        .catch((err)=> console.log(err))
    },[])

   const handleClick = ()=>{
    setLikes(likes+1)
   }
   if(likes > 1){
    setLikes(1)
    console.log(alert("only one like will allowed"))
   }
  return (
    <div className='post-container d-flex justify-content-center' >
        {posts.length > 0 ? (
            <div>
                {posts.map((post)=>(
                    <div className='post my-3' key={post.id}>

                        <div className='d-flex justify-content-between '>
                            <div className="d-flex gap-2">
                               <div className='dp-gardient_border' > <img className='dp' src={post.user.profile_pic} alt="Profile_image"/></div>
                            <p>{post.user.username}</p>
                            </div>

                            <div>
                                    <i className="bi bi-three-dots"></i>
                            </div> 
                        </div>
                        <div className='post-img-box'>
                                <img className='image' src={post.image} alt="post_image" />
                        </div>

                        <div className='d-flex justify-content-between ' >
                            <div className='d-flex gap-3'>
                                <i onClick={()=>handleClick(likes)} className="bi bi-heart"></i>
                                <i className="bi bi-chat"></i>
                                <i className="bi bi-send"></i>
                            </div>
                            <div>
                                <i className="bi bi-bookmark"></i>
                            </div>

                        </div>    
                        <div>
                            <p className='like'>{likes} likes</p>
                        </div>

                        <div className='d-flex gap-1'><p className='fw-bold'>{post.user.username}</p> <p>{post.caption}</p></div>

                        <div className='hr-line' ></div>
                    </div>
                ))}
            </div>
        ):(
            <div>
                Loading Posts...
            </div>
        )}

    </div>
  )
}

export default Post