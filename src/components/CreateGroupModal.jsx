import { useState } from "react";
import { chatState } from "../context/ChatProvider";
import { toast } from "sonner";
import axios from "axios";
import SearchedUser from "./SearchedUser";
import { CrossIcon, X } from "lucide-react";

export const CreateGroupModal = ({setModalActive}) => {
   const {user,chats,setChats} = chatState();
   const [search,setSearch]=useState("");
   const [groupName,setGroupName]=useState("");
   const [loading,setLoading]=useState(false);
   const [isLoading,setIsLoading]=useState(false);
   const [resultData,setResultData]=useState([]);
   const [selectedUser,setSelectedUser]=useState([]);

    const handleSearch=async (query)=>{
  setSearch(query);
  if(!query){
    return;
  }
  try {
    setLoading(true);
    const config= {
      headers:{
        Authorization:`Bearer ${user.token}`
      },
    }
    const {data}= await axios.get(`api/user/search?search=${search}`,config)
           console.log("search data hai: ",data);
           
          setResultData(data.Data);
  } catch (error) {
    console.log("search error hai: ",error);
    toast('failed to load search results')
  } finally{
    setLoading(false);
  }
  
}


const handleSubmit=async ()=>{
 
  if(!groupName || !selectedUser){
    toast('please fill all the details');
    return;
  }
  try {
    setIsLoading(true);
    const config= {
      headers:{
        Authorization:`Bearer ${user.token}`
      },
    }
    const {data}= await axios.post(`api/chat/group`,{name:groupName,users:JSON.stringify(selectedUser.map(u=>u._id))},config)
           console.log(data);
         setChats([data,...chats])
         toast('new group chat created');
         setModalActive(false);
  } catch (error) {
    console.log(error.response.data);
    toast('failed to create group chat');
  } finally{
    setIsLoading(false);
  }
  
}

const handleAddUser=(user)=>{
  if(selectedUser.find(value=>user._id==value._id)){
    toast('user already added');
    return;
  }
  setSelectedUser((prev)=>{return [...prev,{...user}]});
  console.log(selectedUser);
  
}

  return (
    <div 
        onClick={()=>{setModalActive(false)}} 
        className='fixed top-0 left-0 h-screen w-screen bg-zinc-800/50 flex justify-center items-center z-50 p-3 sm:p-4 overflow-y-auto'
    >
     
      <div 
        onClick={(e) => e.stopPropagation()} // Prevent clicking on the modal content from closing it
        className='bg-zinc-700 text-center relative p-3 sm:p-4 md:p-5 lg:p-6 rounded-lg sm:rounded-xl min-h-[40%] max-h-[90vh] w-full sm:w-[95%] md:w-[85%] lg:w-[70%] xl:w-[50%] 2xl:w-[40%] flex flex-col gap-3 sm:gap-4 md:gap-5 overflow-y-auto hide-scrollbar'
      >
        <button 
          onClick={()=>{setModalActive(false)}} 
          className='absolute top-2 right-2 sm:top-3 sm:right-3 text-white hover:text-teal-400 text-xl sm:text-2xl font-bold z-10'
        >
          ×
        </button>
        <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-semibold pb-2 sm:pb-4 md:pb-6 pt-2 sm:pt-4 md:pt-6 lg:pt-10 text-teal-400 pr-6 sm:pr-8">Create Group Chat</h1>
        <input 
          value={search} 
          onChange={(e)=>{handleSearch(e.target.value)}} 
          className="p-2 sm:p-3 md:p-4 rounded-lg sm:rounded-xl text-white bg-zinc-600 text-xs sm:text-sm md:text-base" 
          placeholder="Add users: aryan, ananaya"
        />
        {selectedUser.length>0?<div className="flex flex-row flex-wrap gap-2 sm:gap-3">
          {selectedUser.map((user)=>
            <div key={user._id} className="bg-teal-400 relative p-1 px-2 sm:px-3 md:px-4 max-w-full sm:max-w-40 rounded-full text-xs sm:text-sm md:text-base">
              {user.name}
              <button 
                onClick={()=>{setSelectedUser(()=>{return selectedUser.filter((item)=>item._id!=user._id)})}} 
                className="absolute p-0.5 sm:p-1 bg-white rounded-full top-0 right-0 hover:bg-red-200 transition-colors"
              >
                <X color="red" size={10} className="sm:w-3 sm:h-3"/>
              </button>
            </div>
          )}
        </div>:null}
        <input 
          onChange={(e)=>{setGroupName(e.target.value)}} 
          className="p-2 sm:p-3 md:p-4 rounded-lg sm:rounded-xl text-white bg-zinc-600 text-xs sm:text-sm md:text-base" 
          placeholder="group name"
        />
        {loading?<div className="text-xs sm:text-sm md:text-base py-2">loading</div>:
        <div className="flex flex-col max-h-40 sm:max-h-48 md:max-h-64 overflow-y-auto hide-scrollbar">
          {resultData?.slice(0,4)?.map((user)=>{return <SearchedUser key={user._id} handleFunction={()=>{handleAddUser(user)}} user={user}/>})}
        </div>
        }
        <button 
          onClick={()=>{handleSubmit()}} 
          className="text-semibold text-sm sm:text-base md:text-lg lg:text-xl bottom-4 p-2 sm:p-2.5 md:p-3 rounded-lg sm:rounded-xl bg-zinc-900 hover:bg-teal-400 transition-colors"
        >
          {isLoading?"creating...":"Create Group"}
        </button>
      </div>
    </div>
  )
}