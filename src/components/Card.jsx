import { Ellipsis } from 'lucide-react'
import React from 'react'

const Card = (props) => {
  console.log(props);
  
  return (
        <div className="card w-[28%] h-110 bg-[#ffffff] rounded-xl p-2">
          <div className="cover-img w-full h-30 flex items-center justify-between overflow-hidden">
            <img className='w-[32%] h-full object-cover rounded-2xl' src={props.cover1} alt="" />
            <img className='w-[32%] h-full object-cover rounded-2xl' src={props.cover2} alt="" />
            <img className='w-[32%] h-full object-cover rounded-2xl' src={props.cover3} alt="" />
          </div>
          <div className="pfp flex items-center justify-between">
            <p></p>
            <img className='size-20 object-cover rounded-full ml-8' src={props.pfp} alt="" />
            <Ellipsis size={36} color="#a8a3a3" />
          </div>
          <div className="text text-center">
            <h4 className='text-xl font-bold p-1'>{props.username}</h4>
            <p className='text-[#a8a3a3] font-semibold'>{props.fullName}</p>
            <p className='text-[#a8a3a3] font-bold pt-4'>{props.bio}</p>
          </div>
          <br />
          <hr />
          <div className="stats flex justify-center mt-5 gap-10 text-center">
            <div className="media">
              <h2 className='text-xl font-bold'>{props.media}</h2>
              <p className='opacity-55 font-semibold'>Media</p>
            </div>
            <div className="followers">
              <h2 className='text-xl font-bold'>{props.followers}</h2>
              <p className='opacity-55 font-semibold'>Followers</p>
            </div>
            <div className="following">
              <h2 className='text-xl font-bold'>{props.following}</h2>
              <p className='opacity-55 font-semibold'>Following</p>
            </div>
          </div>
        </div>
  )
}

export default Card