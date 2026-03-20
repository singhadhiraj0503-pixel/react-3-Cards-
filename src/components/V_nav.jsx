import React from 'react'
import {Menu} from 'lucide-react'
import {MouseLeft} from 'lucide-react'
import {MessageCircle} from 'lucide-react'
import {File} from 'lucide-react'
import {Calendar1} from 'lucide-react'
import {LayoutGrid} from 'lucide-react'
import {Instagram} from 'lucide-react'
import {Compass} from 'lucide-react'
import {Ellipsis} from 'lucide-react'

const V_nav = () => {
  return (
    <nav >
      <div className='w-20 h-screen fixed bg-[#ffffff] flex flex-col items-center gap-8 pt-10 border-r-2 border-[#a8a3a3]'>
        <Menu size={25} color="#a8a3a3" />
        <MouseLeft size={25} color="#a8a3a3" />
        <MessageCircle size={25} color="#a8a3a3" />
        <File size={25} color="#a8a3a3" />
        <Calendar1 size={25} color="#a8a3a3" />
        <LayoutGrid size={25} color="#a8a3a3" />
        <Instagram size={25} color="#a8a3a3" />
        <Compass size={25} color="#a8a3a3" />
        <Ellipsis size={25} color="#a8a3a3" />
      </div>
    </nav>
  )
}

export default V_nav