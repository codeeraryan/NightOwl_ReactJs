import React from 'react'
import  { useState } from 'react'
import { MoonIcon, SearchIcon, SunIcon } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom';
import { Toaster, toast } from 'sonner'
import axios from 'axios';
import  { chatState } from '../context/ChatProvider';
import SearchedUser from "./SearchedUser";

const Navbar = () => {
     const [isDark,setIsDark]=useState(false);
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
    
      <div className='navbar bg-zinc-900 p-[2%] w-full h-[5rem] text-white items-center   flex justify-between'>
        {isModalActive && <div  className='modal fixed top-0 left-0 h-screen w-full flex z-50'>
          <div className='w-[20%] p-5 flex flex-col gap-2 text-white h-full bg-zinc-600'>
            <h1 className='text-2xl text-teal-400 font-semibold'>Search users</h1>
            <span className='flex gap-4'><input className='p-2 text-black rounded-xl w-[70%] outline-none border-white border-2' onChange={(e)=>{setSearch(e.target.value)}} placeholder='search by name or email' /><button onClick={(e)=>{handleSearch(e)}} className='bg-zinc-500 text-teal-400 font-semibold  hover:bg-zinc-700 p-2 rounded-xl px-4'>Go</button></span>
            {/* searched user appear */}
            {loading?<div>searching...</div>:resultData?.map((user,key)=><SearchedUser key={key} handleFunction={()=>{handleAccessChat(user._id)}} user={user} />)}

          </div>
          <div onClick={()=>{setIsModalActive(false)}} className='w-[80%] h-full bg-zinc-600 opacity-5'></div>
        </div>}
        <div className='flex gap-10'>
        {user && <div onClick={()=>{setIsModalActive(true)}} className='p-2 rounded-xl hover:bg-zinc-400 bg-white'><SearchIcon color='teal' size={20}/></div>}
        <h1 className={`${isDark?'text-pink-500':'text-teal-400'}  text-2xl font-semibold`}>{isDark?"EarlyBIRD":"NightOWL"}</h1>
        </div>
        <div className='flex gap-5 items-center'>
          <Toaster position="bottom-roght" />
          <button onClick={()=>{setIsDark(prev=>!prev);toast('My first toast')}} className={`px-2 py-1 ${isDark?"bg-white":"bg-black"}  ${isDark?"border-black":"border-white"} rounded-2xl  `}>{isDark?<SunIcon color='black' size={20}/>:<MoonIcon color='white' size={20}/>}</button>
          {user ? (
  <button onClick={() => { 
      localStorage.removeItem('userInfo'); 
      setUser(null);
      setSelectedChat(null);
      setChats([]);
      toast('User logged out'); 
      navigate('/'); 
    }}
    className={`px-3 py-1 ${isDark ? "bg-white" : "bg-black"} border-2 ${isDark ? "border-black" : "border-white"} ${isDark ? "text-black" : "text-white"} rounded-xl hover:bg-zinc-800 hover:border-teal-400 hover:text-teal-400`}>
    Logout
  </button>
) : (
  <>
    <button onClick={() => navigate('/login')} className={`px-3 py-1 ${isDark ? "bg-white" : "bg-black"} border-2 ${isDark ? "border-black" : "border-white"} ${isDark ? "text-black" : "text-white"} rounded-xl hover:bg-zinc-800 hover:border-teal-400 hover:text-teal-400`}>
      Login
    </button>
    <button onClick={() => navigate('/register')} className={`px-3 py-1 ${isDark ? "bg-white" : "bg-black"} border-2 ${isDark ? "border-black" : "border-white"} ${isDark ? "text-black" : "text-white"} rounded-xl hover:bg-zinc-800 hover:border-teal-400 hover:text-teal-400`}>
      Register
    </button>
  </>
)}

        </div>     
      </div>
    
  )
}

export default Navbar
