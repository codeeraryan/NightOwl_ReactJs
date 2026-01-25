import React from 'react'
import  { useState } from 'react'
import { MoonIcon, SunIcon } from 'lucide-react'
const HomeScreen = () => {
    const [isDark,setIsDark]=useState(false);
  return (
    <div className={`${isDark?'bg-zinc-200':'bg-zinc-900'}`}>
      <div className='w-full  p-[15%] text-white  flex justify-between items-center'>
        <div><img src={isDark?'../public/chat1.png':'../public/chat.png'} /></div>
        <div>
          <h2 className={`${isDark?"text-pink-500":"text-teal-600"} text-3xl font-semibold`}>let's start ur chit chat</h2>
          {isDark?<p className='text-black'>- may ur day go well 😊</p>:
          <p>- late night chats with full privacy 😉</p>}
        </div> 
      </div>
    </div>
  )
}

export default HomeScreen
