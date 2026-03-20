import { Logs, Search, SlidersHorizontal, X } from 'lucide-react'
import React from 'react'

const Filter = () => {
  return (
    <div className="filter w-[88%] h-20 bg-[#ffffff] mt-15 ml-30 rounded-2xl border-b-2 border-[#a8a3a3] flex items-center justify-between p-4">
      <div className="left flex items-center gap-5">
        <Search size={25} color="#a8a3a3" />
        <div className='flex items-center gap-2 bg-[#f3f8fc] p-2 rounded-xl'>
          <p>United States</p><X size={16} color="#a8a3a3" />
        </div>

        <div className='flex items-center gap-2 bg-[#f3f8fc] p-2 rounded-xl'>
          <p>#fashion</p><X size={16} color="#a8a3a3" />
        </div>

        <div className='flex items-center gap-2 bg-[#f3f8fc] p-2 rounded-xl'>
          <p>lifestyle</p><X size={16} color="#a8a3a3" />
        </div>

      </div>
      <div className="right flex items-center gap-5">
        <div className='flex items-center gap-2 p-4 border-r-2 border-[#a8a3a3]'>
          <SlidersHorizontal size={25} color="#a8a3a3" />
          <p className='text-xl text-[#a8a3a3]'>Filter</p>
        </div>
        <Logs size={25} color="#a8a3a3" />
      </div>
    </div>
  )
}

export default Filter