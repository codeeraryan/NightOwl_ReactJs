import React from "react"

export const ShowProfileModal = ({profileData,setModalActive}) => {

  return (
    <div 
        onClick={()=>{setModalActive(false)}} 
        className='fixed top-0 left-0 h-screen w-screen bg-zinc-800/50 flex justify-center items-center z-50 p-3 sm:p-4 overflow-y-auto'
    >
     
      <div 
        onClick={(e) => e.stopPropagation()} // Prevent clicking on the modal content from closing it
        className='bg-zinc-700 text-center relative p-3 sm:p-4 md:p-5 lg:p-6 rounded-lg sm:rounded-xl min-h-[40%] max-h-[90vh]  sm:w-[55%] md:w-[55%] lg:w-[50%] xl:w-[45%] 2xl:w-[35%] items-center flex flex-col gap-3 sm:gap-4 md:gap-5 overflow-y-auto hide-scrollbar'
      >
       <button 
         onClick={()=>{setModalActive(false)}} 
         className='absolute top-2 right-2 sm:top-3 sm:right-3 text-white hover:text-teal-400 text-xl sm:text-2xl font-bold z-10'
       >
         ×
       </button>
       <img className="h-32 w-32 sm:h-40 sm:w-40 md:h-48 md:w-48 lg:h-56 lg:w-56 xl:h-60 xl:w-60 rounded-full object-cover" src={profileData.pic} alt={profileData.name} />
       <h1 className="text-center sm:text-lg md:text-2xl lg:text-2xl font-semibold break-words px-2 pt-2 sm:pt-0 pr-6 sm:pr-8"> {profileData.name} </h1>
       <h1 className="text-center sm:text-lg md:text-xl lg:text-2xl  break-words px-2 pt-2 sm:pt-0 pr-6 sm:pr-8"> -{profileData.email} </h1>
       <h1 className="text-center sm:text-lg md:text-xl lg:text-2xl break-words px-2 pt-2 sm:pt-0 pr-6 sm:pr-8"> -{profileData.phoneNumber} </h1>
      </div>
    </div>
  )
}