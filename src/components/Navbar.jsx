import React from 'react'
import  { useState } from 'react'
import { SearchIcon } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom';
import { Toaster, toast } from 'sonner'
import axios from 'axios';
import  { chatState } from '../context/ChatProvider';
import SearchedUser from "./SearchedUser";

const Navbar = () => {
     const [loading,setLoading]=useState(false);
     const [loadingChat,setLoadingChat]=useState(false);
     const [isModalActive,setIsModalActive]=useState(false);
     const [search,setSearch]=useState(null);
     const [resultData,setResultData]=useState([]);
     const navigate=useNavigate();
     const {user, setUser, setSelectedChat,chats,setChats}= chatState()
    
     const handleAccessChat=async (userId)=>{
      const token = user.token;
      console.log(token);
      
      if(!token){
        console.log("error: ",token);       
        return;
       }
      try {
        setLoadingChat(true);
        const config = {
          headers:{
            "Content-type":"application/json",
            Authorization:`Bearer ${token}`
          },
        };

        const {data}= await axios.post('/api/chat',{userId},config);

        if(!chats?.find(c=>c?._id===data?._id)) setChats([data,...chats])
        console.log(data);
        setSelectedChat(data)
        setIsModalActive(false)
        console.log('successfully accessed');
        console.log(chats);
        
        
      } catch (error) {
        console.log(error);
        toast('error accessing chat')
      }
      finally{
        setLoadingChat(false);
      }
     }

     const handleSearch=async(e)=>{
      e.preventDefault();
         if(!search){
          toast('please enter something to search');
          return;
         }
         try {
          setLoading(true);
          if(!user.token){
            console.log("no token: ",user.token,"in: ",user);
            return;
          }

          const config = {headers:{
            Authorization:`Bearer ${user.token}`
           },
          };
            
          const {data}= await axios.get(`/api/user/search?search=${search}`,config)
           console.log(data);
           
          setResultData(data.Data);
         } catch (error) {
          console.log(error);
          
            toast('failed to laod the search result')
         } finally{
          setLoading(false);
         }

     }

  return (
    
      <div className='navbar bg-zinc-900 p-2 sm:p-3 md:p-4 lg:p-[2%] w-full min-h-[4rem] sm:min-h-[5rem] h-auto text-white items-center flex flex-col sm:flex-row justify-between gap-2 sm:gap-3 md:gap-4 lg:gap-0'>
        {isModalActive && <div  className='modal fixed top-0 left-0 h-screen w-full flex flex-col sm:flex-row z-50'>
          <div className='w-full sm:w-[85%] md:w-[70%] lg:w-[50%] xl:w-[40%] 2xl:w-[30%] p-3 sm:p-4 md:p-5 flex flex-col gap-2 sm:gap-3 md:gap-4 text-white h-full bg-zinc-600 overflow-y-auto'>
            <div className="flex justify-between items-center mb-2">
              <h1 className='text-lg sm:text-xl md:text-2xl text-teal-400 font-semibold'>Search users</h1>
              <button 
                onClick={()=>{setIsModalActive(false)}} 
                className='text-white hover:text-teal-400 text-xl sm:text-2xl font-bold'
              >
                ×
              </button>
            </div>
            <span className='flex flex-col sm:flex-row gap-2 sm:gap-3 md:gap-4'>
              <input 
                className='p-2 sm:p-2.5 md:p-3 text-black rounded-lg sm:rounded-xl w-full sm:w-[70%] outline-none border-white border-2 text-xs sm:text-sm md:text-base' 
                onChange={(e)=>{setSearch(e.target.value)}} 
                placeholder='search by name or email' 
              />
              <button 
                onClick={(e)=>{handleSearch(e)}} 
                className='bg-zinc-500 text-teal-400 font-semibold hover:bg-zinc-700 p-2 sm:p-2.5 md:p-3 rounded-lg sm:rounded-xl px-3 sm:px-4 text-xs sm:text-sm md:text-base whitespace-nowrap transition-colors'
              >
                Go
              </button>
            </span>
            {/* searched user appear */}
            <div className="overflow-y-auto max-h-[calc(100vh-200px)] sm:max-h-[60vh] hide-scrollbar">
              {loading?<div className="text-xs sm:text-sm md:text-base py-4">searching...</div>:resultData?.map((user,key)=><SearchedUser key={key} handleFunction={()=>{handleAccessChat(user._id)}} user={user} />)}
            </div>
          </div>
          <div onClick={()=>{setIsModalActive(false)}} className='w-full sm:w-[15%] md:w-[30%] lg:w-[50%] xl:w-[60%] 2xl:w-[70%] h-full bg-zinc-600 opacity-5'></div>
        </div>}
        <div className='flex gap-2 sm:gap-4 md:gap-6 lg:gap-10 items-center w-full sm:w-auto justify-between sm:justify-start'>
          {user && <div onClick={()=>{setIsModalActive(true)}} className='p-1.5 sm:p-2 rounded-lg sm:rounded-xl hover:bg-zinc-400 bg-white cursor-pointer transition-colors flex-shrink-0'>
            <SearchIcon color='teal' size={16} className="sm:w-5 sm:h-5"/>
          </div>}
          <h1 className='text-teal-400 text-base sm:text-lg md:text-xl lg:text-2xl font-semibold whitespace-nowrap'>NightOWL</h1>
        </div>
        <div className='flex gap-2 sm:gap-3 md:gap-4 lg:gap-5 items-center w-full sm:w-auto justify-end sm:justify-start'>
          <Toaster position="bottom-right" />
          {user ? (
  <button onClick={() => { 
      localStorage.removeItem('userInfo'); 
      setUser(null);
      setSelectedChat(null);
      setChats([]);
      toast('User logged out'); 
      navigate('/'); 
    }}
    className='px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 text-xs sm:text-sm md:text-base bg-black border-2 border-white text-white rounded-lg sm:rounded-xl hover:bg-zinc-800 hover:border-teal-400 hover:text-teal-400 whitespace-nowrap transition-colors'>
    Logout
  </button>
) : (
  <>
    <button onClick={() => navigate('/login')} className='px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 text-xs sm:text-sm md:text-base bg-black border-2 border-white text-white rounded-lg sm:rounded-xl hover:bg-zinc-800 hover:border-teal-400 hover:text-teal-400 whitespace-nowrap transition-colors'>
      Login
    </button>
    <button onClick={() => navigate('/register')} className='px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 text-xs sm:text-sm md:text-base bg-black border-2 border-white text-white rounded-lg sm:rounded-xl hover:bg-zinc-800 hover:border-teal-400 hover:text-teal-400 whitespace-nowrap transition-colors'>
      Register
    </button>
  </>
)}

        </div>     
      </div>
    
  )
}

export default Navbar
