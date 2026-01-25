import React from 'react'

const SearchedUser = ({handleFunction,user}) => {
  return (
    <button  onClick={()=>{handleFunction()}} className='my-2 bg-zinc-800 hover:bg-zinc-700 flex flex-row gap-2 sm:gap-3 items-center p-2 sm:p-3 rounded-xl w-full text-left transition-colors'>
              <span className='p-[1px] rounded-full bg-teal-400 flex-shrink-0'>
                <img className='h-10 w-10 sm:h-12 sm:w-12 rounded-full object-cover' src={user.pic} alt={user.name}></img>
              </span>
              <span className="flex-1 min-w-0">
                <h3 className='text-base sm:text-lg lg:text-xl text-teal-400 font-semibold truncate'>{user.name}</h3>
                <p className='text-xs sm:text-sm text-gray-300 truncate'>
                  <span className='font-semibold'>Email: </span>
                  <span>{user.email}</span>
                </p>
              </span>
    </button>
  )
}

export default SearchedUser
