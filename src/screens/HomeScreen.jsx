import React from 'react'

const HomeScreen = () => {
  return (
    <div className='bg-zinc-900 h-full flex items-center overflow-hidden'>
      <div className='w-full p-4 sm:p-6 md:p-8 lg:p-12 xl:p-[15%] text-white flex flex-col md:flex-row justify-between items-center gap-4 sm:gap-6 md:gap-8 lg:gap-10'>
        <div className="w-full md:w-auto flex justify-center md:justify-start order-2 md:order-1">
          <img 
            src='../public/NightOwlLogo.png' 
            alt="Chat illustration"
            className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl h-auto"
          />
        </div>
        <div className="w-full md:w-auto text-center md:text-left order-1 md:order-2">
          <h2 className='text-teal-600 text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold mb-2 sm:mb-3'>let's start ur chit chat</h2>
          <p className="text-sm sm:text-base md:text-lg">- late night chats with full privacy 😉</p>
        </div> 
      </div>
    </div>
  )
}

export default HomeScreen
