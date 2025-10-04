import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Sidebar from './Sidebar';

function Profile() {

    const [profile,setProfile] = useState(null);
    const [followers,setFollowers] = useState([]);
    const [unfollowed,setUnfollowed] = useState(0)

    useEffect(()=>{

        axios.get('http://localhost:3000/profile')
        .then((data)=> setProfile(data.data))
        .catch((err)=> console.log(err))

        axios.get('http://localhost:3000/followers')
        .then((data)=> setFollowers(data.data))
        .catch((err)=> console.log(err))

    },[unfollowed]);

        function handleOnchange(e){
            setProfile((prev)=>({
                ...prev,
                [e.target.name]: e.target.value 
            }))
        };

        const haldleOnclick = async ()=>{
            axios.put('http://localhost:3000/profile',profile)
            .then(console.log(alert("Updated")))
            .catch((err)=> console.log(err))
        };

        const handleUnfollow = async(id)=>{
            axios.delete(`http://localhost:3000/followers/${id}`)
            .then(setUnfollowed(!unfollowed))
            .catch(err => console.log(err))
        }



  return (
    
    <div className='profile'>
        < Sidebar />
        <h3 className='text-center py-2'>Profile</h3>
        {profile ? (
            <div className='profile-box d-flex align-items-center justify-content-center gap-5' >
               
               <div className='d-flex align-items-center gap-2 w-25' >
                     <img src={profile.profile_pic} alt="profile-pic"/>
                     <h5>{profile.username}</h5>

               </div>

                <div className='w-25'>
                    <form action="">
                        <div className='mb-3'>
                            <label className='form-label'>Edit Name:</label>
                            <input onChange={handleOnchange} className='form-control ' type="text" value={profile.username} name='username' />
                        </div>
                        <div className='mb-3'>
                            <label className='form-label'>Edit Profile:</label>
                            <input onChange={handleOnchange} className='form-control ' type="text" value={profile.profile_pic} name='profile_pic' />
                        </div>

                        <button onClick={ haldleOnclick}  className='btn btn-primary '>Update</button>
                    </form>
                </div>
                
            </div>
        ):(
            <div>Loading...</div>
        )}
        {followers.length > 0 ? (
                
            <div className='d-flex flex-column  align-items-center' >
                <div className='horizon-line'></div>
                <h5 className='py-5'>Followers</h5>
                {
                    followers.map((follower)=>(
                <div className='follower-box m-3 d-flex w-25' key={follower.id}>
                    <div className='d-flex align-items-center  gap-3 '>
                        <img src={follower.profile_pic} alt="follower_DP"/>
                        <p>{follower.username}</p>
                    </div>

                    <a className='text-decoration-none ms-auto' onClick={()=> handleUnfollow(follower.id)} >Unfollow</a>
                </div>
            ))
                }
            </div>

        ):(
            <div> you don't have followers !</div>
        )
        }

    </div>
  )
}

export default Profile