import { SquareArrowRightExit } from 'lucide-react'
import React from 'react'


const Footer = () => {
  return (
    <footer className='w-full h-20 flex items-center justify-between p-4'>
      <div className="left">
        <p className='text-[#BFC9D1] font-semibold ml-30 text-lg'>Get the TOP 100 results emailed to matei.iustic@gmail.com. 50 exports remaining Edit recipients</p>
      </div>
      <div className="right flex items-center gap-4">
        <SquareArrowRightExit size={32} color="#3080e8" />
        <p className='text-[#3080e8] text-xl font-semibold mr-8'>Export Search</p>
      </div>
    </footer>
  )
}

export default Footer