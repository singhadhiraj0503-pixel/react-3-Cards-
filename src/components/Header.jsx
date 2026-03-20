import React from 'react'
import { Plus } from 'lucide-react'


const Header = () => {
  return (
    <nav className='flex items-center justify-between bg-[#ffffff] p-5'>
      <div className="left flex items-center justify-center gap-20 ml-20">
        <p className='text-xl font-semibold'>Find Influencers</p>
        <p className='text-xl opacity-55 font-semibold'>My Favourites</p>
      </div>
      <div className="right flex items-center justify-center gap-3">
        <img className='size-10 rounded-full' src="https://images.unsplash.com/photo-1617611413968-537a2ba4986d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8bmlrZXxlbnwwfHwwfHx8MA%3D%3D" alt="" />
        <img className='size-10 rounded-full' src="https://images.unsplash.com/photo-1610276198568-eb6d0ff53e48?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cG90cmFpdHxlbnwwfHwwfHx8MA%3D%3D" alt="" />
        <Plus size={44} color="#2dc83f" />
      </div>
    </nav>
  )
}

export default Header