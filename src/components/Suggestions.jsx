import axios from "axios";
import { useEffect, useState } from "react"

function Suggestions() {

    const[profile,setProfile] = useState(null);
    const[suggestions, setSuggestions] = useState([]);
    const[following,setFollowing] = useState({});
  

    useEffect(()=>{
      fetch('http://localhost:3000/profile')
      .then((data)=> data.json())
      .then((data)=> setProfile(data))
      .catch((err)=> console.log(err))

      fetch('http://localhost:3000/suggestions')
      .then((data)=> data.json())
      .then((data)=> setSuggestions(data))
      .catch((err)=> console.log(err))

    },[]);

  

      const handleFollow = async (id,username,profile_pic,)=>{
        axios.post('http://localhost:3000/followers',{"id":id,"username":username,"profile_pic":profile_pic})
        .catch(err => console.log(err));

         setFollowing((prev)=>({
          ...prev,
          [id]: !prev[id],
        }))
      }


  return (
    <div>

      <div className="suggestion w-75 m-4">

          {profile ? (
            <div className="d-flex gap-2 mt-5 mb-4">
              <img className="suggestion_pro-pic" src={profile.profile_pic} alt="profile_pic_suggestion"/>
              <p>{profile.username}</p>
              <a className="ms-auto" href="#">Switch</a>
            </div>  
          ): (
            <div>
              <p>Loading...</p>
            </div>
          )}

          <div className="d-flex justify-content-between" >
            <p className="text-secondary" >Suggested for you</p>
            <a className="text-dark" href="#">See All</a>
          </div>

          <div>

              {suggestions.length > 0 ? (
                <div>
                  {suggestions.map((suggestion)=>(
                    <div className="d-flex  justify-content-between" key={suggestion.id}>
                      <div className="d-flex gap-2 m-2">
                        <img className="suggesion_dp" src={suggestion.profile_pic} alt="profil_pic" />
                        <p>{suggestion.username}</p>
                      </div>
                        <div>
                          <a onClick={()=>{handleFollow(suggestion.id,suggestion.username,suggestion.profile_pic)}} href="#" >
                            {following[suggestion.id] ? 'Following': 'Follow'}
                          </a>
                        </div>
                    </div>
                  ))}
                </div>
              ):(
                <div><p>Loading..</p></div>
              )}

          </div>

      </div>

    </div>
  )
}

export default Suggestions
