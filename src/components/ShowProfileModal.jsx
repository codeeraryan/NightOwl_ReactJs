import React from "react"

export const ShowProfileModal = ({profileData,setModalActive}) => {

  return (
    <div 
        onClick={()=>{setModalActive(false)}} 
        className='fixed  top-0 left-0 h-[calc(100vh+5rem)] w-screen bg-zinc-800/50 flex justify-center items-center z-50'
    >
     
      <div 
        onClick={(e) => e.stopPropagation()} // Prevent clicking on the modal content from closing it
        className='bg-zinc-700 text-center relative p-2 rounded-xl min-h-[40%] w-[25%] items-center flex flex-col gap-5'
      >
       <h1 className="text-xl font-semibold"> {profileData.name} </h1>
       <img className="h-60 w-60 rounded-full" src={profileData.pic} />
      </div>
    </div>
  )
}