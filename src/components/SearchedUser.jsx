import React from 'react'

const SearchedUser = ({handleFunction,user}) => {
  return (
    <button  onClick={()=>{handleFunction()}} className='my-2 bg-zinc-800 hover:bg-zinc-800 flex flex-row gap-2 items-center p-2 rounded-xl '>
              <span className=' p-[1px] rounded-full bg-teal-400'><img className='h-12 w-12 rounded-full' src={user.pic}></img></span>
              <span><h3 className='text-xl text-left text-teal-400 font-semibold'>{user.name}</h3><p className='font-semibold inline'>Email: </p><p className='inline'>{user.email}</p></span>
    </button>
  )
}

export default SearchedUser
