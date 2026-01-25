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
        className='fixed  top-0 left-0 h-[calc(100vh+5rem)] w-screen bg-zinc-800/50 flex justify-center items-center z-50'
    >
     
      <div 
        onClick={(e) => e.stopPropagation()} // Prevent clicking on the modal content from closing it
        className='bg-zinc-700 text-center relative p-2 rounded-xl min-h-[40%] w-[25%] flex flex-col gap-5'
      >
        <h1 className="text-4xl text-semibold pb-6 pt-10  text-teal-400">Create Group Chat</h1>
        <input value={search} onChange={(e)=>{handleSearch(e.target.value)}} className="p-4 rounded-xl text-white bg-zinc-600" placeholder="Add users: aryan, ananaya"/>
        {selectedUser.length>0?<div className="flex flex-row flex-wrap gap-2">{selectedUser.map((user)=><div className="bg-teal-400 relative p-1 px-4 max-w-40 rounded-full">{user.name}<button onClick={()=>{setSelectedUser(()=>{return selectedUser.filter((item)=>item._id!=user._id)})}} className="absolute p-1 bg-white rounded-full top-0 right-0"><X color="red" size={12}/></button></div>)}</div>:null}
        <input onChange={(e)=>{setGroupName(e.target.value)}} className="p-4 rounded-xl text-white bg-zinc-600" placeholder="group name"/>
        {loading?<div>loading</div>:
        <div className="flex flex-col">
          {resultData?.slice(0,4)?.map((user)=>{return <SearchedUser key={user._id} handleFunction={()=>{handleAddUser(user)}} user={user}/>})}
        </div>
        }
        <button onClick={()=>{handleSubmit()}} className="text-semibold text-xl  bottom-4 p-2 rounded-xl bg-zinc-900 hover:bg-teal-400">{isLoading?"creating...":"Create Group"}</button>
      </div>
    </div>
  )
}