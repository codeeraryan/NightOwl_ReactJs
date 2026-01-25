import React, { useState } from "react"
import { chatState } from "../context/ChatProvider"
import { X } from "lucide-react";
import axios from "axios";
import { toast, Toaster } from "sonner";
import SearchedUser from "./SearchedUser";

export const ShowGroupProfileModal = ({setModalActive}) => {
    const {selectedChat,setSelectedChat,user,setChats}=chatState();
    const [groupName,setGroupName]=useState("");
    const [renameLoading,setRenameLoading]=useState(false);
    const [loading,setLoading]=useState(false);
      const [search, setSearch] = useState("");
  const [searchResult, setSearchResult] = useState([]);
  
  const handleRemoveMembers = async (user1) => {
    if (selectedChat.groupAdmin._id !== user.Data._id && user1._id !== user.Data._id) {
        console.log(selectedChat.groupAdmin._id);
        console.log(user1._id);
        console.log(user.Data._id);
        
      toast(
       "Only admins can remove someone!",
      );
      return;
    }

    try {
      setLoading(true);
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const { data } = await axios.put(
        `/api/chat/groupremove`,
        {
          chatId: selectedChat._id,
          userId: user1._id,
        },
        config
      );
     console.log(data);
     
      user1._id === user._id ? setSelectedChat() : setSelectedChat(data);
      setLoading(false);
    } catch (error) {
      toast("Error removing member");
      setLoading(false);
    }
    setGroupName("");
  };


 const handleSearch = async (query) => {
    setSearch(query);
    if (!query) {
      setSearchResult([]);
      return;
    }

    try {
      setLoading(true);
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const {data} = await axios.get(`api/user/search?search=${query}`, config);
      console.log("search data: ",data);
      setLoading(false);
      // Ensure we have an array and filter out any invalid objects
      const results = Array.isArray(data.Data) ? data.Data : [];
      // Filter to ensure we only have user objects (not message objects)
      setSearchResult(results.filter(item => item && item._id && item.name && !item.content && !item.chat));
    } catch (error) {
      toast(
        "Error Occured!"
       );
      setLoading(false);
      setSearchResult([]);
    }
  };


    const handleUpdateGroupName=async()=>{
        try {
            setRenameLoading(true);
            const config={
                headers:{
                    Authorization:`Bearer ${user.token}`
                }
            }
          const {data}=await axios.put('api/chat/rename',{
            chatId:selectedChat._id,
            chatName:groupName
          },config) ;
          console.log(data);
          setSelectedChat(data);
           setChats(prev =>
      prev.map(chat =>
        chat._id === data._id ? data : chat
      )
    );
          setRenameLoading(false);
          
           
        } catch (error) {
           console.log(error);
            toast("Error updating group name")
        }
    }
    
const handleAddUser = async (user1) => {
    if (selectedChat.users.find((u) => u._id === user1._id)) {
      toast({
        title: "User Already in group!",
        status: "error",
        duration: 5000,
        isClosable: true,
        position: "bottom",
      });
      return;
    }

    if (selectedChat.groupAdmin._id !== user.Data._id) {
      console.log("admin id : ",selectedChat.groupAdmin._id);
      console.log("user id : ",user.Data._id);
      
      toast("Only admins can add someone!");
      return;
    }

    try {
      setLoading(true);
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const { data } = await axios.put(
        `/chat/groupadd`,
        {
          chatId: selectedChat._id,
          userId: user1._id,
        },
        config
      );

      setSelectedChat(data);
     
      setLoading(false);
    } catch (error) {
      toast("Error adding user");
      setLoading(false);
    }
    setGroupName("");
  };


  return (
    <div 
        onClick={()=>{setModalActive(false)}} 
        className='fixed top-0 left-0 h-screen w-screen bg-zinc-800/50 flex justify-center items-center z-50 p-3 sm:p-4 overflow-y-auto'
    >
      <div 
        onClick={(e) => e.stopPropagation()} // Prevent clicking on the modal content from closing it
        className='bg-zinc-700 relative p-3 sm:p-4 md:p-5 lg:p-6 rounded-lg sm:rounded-xl min-h-[40%] max-h-[90vh] w-full sm:w-[95%] md:w-[85%] lg:w-[70%] xl:w-[50%] 2xl:w-[40%] flex flex-col gap-3 sm:gap-4 md:gap-5 overflow-y-auto hide-scrollbar'
      >
       <button 
         onClick={()=>{setModalActive(false)}} 
         className='absolute top-2 right-2 sm:top-3 sm:right-3 text-white hover:text-teal-400 text-xl sm:text-2xl font-bold z-10'
       >
         ×
       </button>
       <h1 className="text-lg sm:text-xl md:text-2xl text-center font-semibold break-words pr-6 sm:pr-8"> {selectedChat.chatName} </h1>
       <h1 className="text-base sm:text-lg md:text-xl font-semibold">Group members : </h1>
<div className="flex flex-row flex-wrap gap-2 sm:gap-3">
  {selectedChat.users.map((users) => (
    <div
      key={users._id}
      className="bg-teal-400 relative p-1 px-2 sm:px-3 md:px-4 max-w-full sm:max-w-40 rounded-full text-xs sm:text-sm md:text-base"
    >
      {users._id === user.Data._id ? "You" : users.name}

{users._id === user.Data._id ? null :<button
        onClick={() =>
          handleRemoveMembers(users)
        }
        className="absolute p-0.5 sm:p-1 bg-white rounded-full top-0 right-0 hover:bg-red-200 transition-colors"
      >
        <X color="red" size={10} className="sm:w-3 sm:h-3"/>
      </button>}
    </div>
  ))}
</div>
    <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
      <input 
        value={groupName} 
        onChange={(e)=>{setGroupName(e.target.value)}} 
        className="p-2 sm:p-2.5 md:p-3 rounded-lg sm:rounded-xl text-white bg-zinc-600 text-xs sm:text-sm md:text-base w-full" 
        placeholder="group name"
      />
      <button 
        onClick={()=>{handleUpdateGroupName()}} 
        className="p-2 sm:p-2.5 md:p-3 rounded-lg sm:rounded-xl bg-teal-400 hover:bg-teal-500 text-xs sm:text-sm md:text-base whitespace-nowrap transition-colors"
      >
        {renameLoading?"Updating...":"Update"}
      </button>
    </div>
     <input 
       onChange={(e)=>{handleSearch(e.target.value)}}  
       className="p-2 sm:p-2.5 md:p-3 rounded-lg sm:rounded-xl text-white bg-zinc-600 text-xs sm:text-sm md:text-base" 
       placeholder="Add user to group"
     />
    <div className="flex flex-col max-h-40 sm:max-h-48 md:max-h-64 overflow-y-auto hide-scrollbar">
          {loading?'searching...':searchResult?.map((user)=>{return user && user._id && user.name ? <SearchedUser key={user._id} handleFunction={()=>{handleAddUser(user)}} user={user}/> : null})}
        </div>
    <button 
      onClick={()=>{handleRemoveMembers(user.Data)}} 
      className="sticky sm:static bottom-0 left-0 right-0 p-2 sm:p-2.5 md:p-3 bg-red-400 hover:bg-red-500 rounded-lg sm:rounded-xl text-xs sm:text-sm md:text-base mt-2 sm:mt-0 transition-colors"
    >
      Leave Group
    </button>
      </div>
    </div>
  )
}