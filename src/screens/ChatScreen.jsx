import { Eye, Plus, Send } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { chatState } from '../context/ChatProvider'
import axios from 'axios';
import {CreateGroupModal} from '../components/CreateGroupModal';
import "../index.css"
import { getName, getProfileFull } from '../config/chatLogics';
import { ShowProfileModal } from '../components/ShowProfileModal';
import { ShowGroupProfileModal } from '../components/ShowGroupProfileModal';
import { io } from 'socket.io-client';

const socket = io("http://localhost:5000");


const ChatScreen = () => {
  const {user,chats,setSelectedChat,selectedChat,setChats}=chatState();
 
  const [modalActive,setModalActive]=useState(false);
  const [profileModalActive,setProfileModalActive]=useState(false);
  const [messages,setMessages]=useState([]);
  const [message,setMessage]=useState('');

  const token = user.token;
  const userId = user.Data._id;
  console.log("user.Data._id: ",userId);
  

 useEffect(()=>{
  
      console.log(token);
   
      if(token){
        console.log("token hai: ",token); 
        handleFetchChat();      
        return;
       }
  
 },[token])

 useEffect(() => {
  if (!selectedChat) return;

  handleFetchMessage();

  // socket.emit("joinChat", selectedChat._id);

 
}, [selectedChat]);


useEffect(() => {
  const messageListener = (msg) => {
    console.log("received message:", msg);
    
    // Use a functional check to ensure you're comparing against 
    // the current selectedChat state
    if (!selectedChat || msg.chat._id !== selectedChat._id) {
      // Logic for notifications could go here
      console.log("Message received for a different chat");
    } else {
      setMessages((prev) => [...prev, msg]);
    }
  };

  socket.on("receiveMessage", messageListener);

  // Clean up the listener when the component unmounts or selectedChat changes
  return () => {
    socket.off("receiveMessage", messageListener);
  };
}, [selectedChat]); // Re-run this effect when selectedChat changes

 const handleFetchChat=async ()=>{
       
      try {
        // setLoadingChat(true);
        const config = {
          headers:{
            Authorization:`Bearer ${token}`
          },
        };

        const {data}= await axios.get('/api/chat',config);
        console.log("chat data hai: ",data);
        setChats(data);  
      } catch (error) {
        console.log("error in fetch: ",error);
        // toast('error accessing chat')
      }
      finally{
        // setLoadingChat(false);
      }
     }

     const handleSendMessage = async () => {
      if (message.trim() === "") return;
    
      try {
        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };
    
        // 1️⃣ Save message in DB
        const { data } = await axios.post(
          "/api/message",
          {
            content: message,
            chatId: selectedChat._id,
          },
          config
        );
    
        console.log("message saved:", data);
    
        // 2️⃣ Emit FULL message object
        socket.emit("sendMessage", data);
    
        // 3️⃣ Optimistic UI update (sender side)
       setMessages((prev) => [...prev, data]);
    
        setMessage("");
    
      } catch (error) {
        console.error("Message send failed", error);
      }
    };

     const handleFetchMessage = async () => {
      if(!selectedChat){ console.log("no selected chat"); return};
      try {
        console.log("fetching message for chat: ",selectedChat._id);
        console.log("token: ",token);
        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };
    
        // 1️⃣ Save message in DB
        const { data } = await axios.get(
          `/api/message/${selectedChat._id}`,
          config
        );
    
        console.log("message fetched:", data);
        // 3️⃣ Optimistic UI update (sender side)
        setMessages(data);

        console.log("messages: ",messages);
        
        setMessage("");
    
      } catch (error) {
        console.error("Message send failed", error);
      }
    };
    

   const handleJoinChat=async(chat)=>{
    const chatId = chat._id;
    console.log("joining chat: ",chatId);
    socket.emit("joinChat", chatId);

   }

  return (
    <div className='h-full text-white bg-zinc-900 p-2 sm:p-3 md:p-4 w-full flex flex-col md:flex-row gap-2 sm:gap-4 md:gap-6 lg:gap-8'>
      {/* chatSideBar */}

      <div  className={`bg-zinc-800 overflow-y-auto hide-scrollbar w-full ${selectedChat?"hidden":"flex"} md:flex md:w-[30%] lg:w-[30%] xl:w-[25%] rounded-xl flex-col`}>
        <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center p-2 sm:p-3 md:p-4 gap-2 sm:gap-3 sticky top-0 bg-zinc-800 z-10'>
          <h2 className='text-lg sm:text-xl md:text-2xl p-1 sm:p-2 text-teal-500 font-semibold'>My Chats</h2>
          {modalActive?<CreateGroupModal setModalActive={setModalActive} />:null}
          <button 
            onClick={()=>{setModalActive(true)}} 
            className='flex gap-1 sm:gap-2 p-1.5 sm:p-2 md:p-2.5 text-xs sm:text-sm md:text-base text-white rounded-lg sm:rounded-xl items-center justify-center hover:bg-black border-teal-400 border-2 whitespace-nowrap w-full sm:w-auto'
          >
            <Plus color='white' size={16} className="sm:w-5 sm:h-5"/>New Group chat
          </button>
        </div>
         <div className='flex justify-center flex-col items-center pb-2'>
           {chats.length>0? chats.map((value,key)=>{
              const latestMsg = value.latestMessage;
              console.log("latestMsg hai: ",latestMsg);
              
              const messageContent = latestMsg && typeof latestMsg === 'object' && latestMsg.content 
                ? String(latestMsg.content) 
                : latestMsg && typeof latestMsg === 'string' 
                ? latestMsg 
                : '';
              const senderName = latestMsg && typeof latestMsg === 'object' && latestMsg.sender
                ? (latestMsg.sender.name || latestMsg.sender.name || 'User')
                : 'User';
              
              return <div onClick={()=>{setSelectedChat(value);handleJoinChat(value);}} key={key} className={`w-[95%] sm:w-[90%] p-2 sm:p-3 md:p-4 rounded-lg sm:rounded-xl ${selectedChat==value?" border-[1px] border-teal-400":""} bg-zinc-900 hover:bg-zinc-600 my-1 sm:my-2 cursor-pointer transition-colors`} >
                <h1 className='text-sm sm:text-base md:text-lg lg:text-xl text-teal-400 font-semibold break-words mb-1'>{value.isGroupChat?value.chatName:getName(value.users, user)}</h1>
                {messageContent && (
                  <span className='flex gap-1 sm:gap-2 text-xs sm:text-sm md:text-base break-words'>
                    <h2 className="font-semibold flex-shrink-0">{senderName}: </h2>
                    <p className="truncate min-w-0">{messageContent}</p>
                  </span>
                )}
                </div>
            }):<div className='flex justify-center pt-8 sm:pt-12 md:pt-20 px-4'><h1 className="text-xs sm:text-sm md:text-base text-center">search and add a user to chat with</h1></div>}
          </div>
      </div>

      {/* chatBox */}
      <div className={`bg-zinc-800 ${selectedChat?"flex w-full":"hidden"} md:flex p-2 sm:p-3 md:p-4 pt-3 sm:pt-6 md:pt-8 lg:pt-10 h-full md:w-[70%] lg:w-[70%] xl:w-[75%] rounded-xl sm:rounded-2xl flex-col`}>
        {selectedChat?
        <div className='h-full flex flex-col min-h-0'>
           <h1 className='text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl p-2 sm:p-3 text-teal-400 flex flex-row justify-between items-center gap-2 sm:gap-3 break-words flex-shrink-0'>
             <span className="flex-1 truncate min-w-0">{selectedChat.isGroupChat?selectedChat.chatName:getName(selectedChat.users, user)}</span>
             <button onClick={()=>{setProfileModalActive(true)}} className="flex-shrink-0 p-1 hover:bg-zinc-700 rounded-lg transition-colors">
               <Eye size={18} className="sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-7 lg:h-7" color='white'/>
             </button>
           </h1>
{profileModalActive && (
  selectedChat.isGroupChat ? (
    <ShowGroupProfileModal  setModalActive={setProfileModalActive} />
  ) : (
    <ShowProfileModal
      profileData={getProfileFull(selectedChat.users, user)}
      setModalActive={setProfileModalActive}
    />
  )
)}
           <div className='bg-zinc-900 relative flex-1 min-h-0 p-2 sm:p-3 md:p-4 rounded-lg sm:rounded-xl w-full flex flex-col overflow-y-auto hide-scrollbar' >
            
        {messages?.map((msg, i) => (
          <div key={i} className={`w-full flex ${msg?.sender?._id==userId?"justify-end":"justify-start"} p-1 sm:p-1.5 md:p-2 mb-1`} >
          
          <h2 className={`text-white text-xs sm:text-sm md:text-base ${msg?.sender?._id==userId?"bg-teal-800":"bg-zinc-600"} p-2 sm:p-2.5 md:p-3 rounded-lg sm:rounded-xl max-w-[85%] sm:max-w-[75%] md:max-w-[70%] break-words`} >{msg?.sender?._id!=userId&&<p className='text-teal-500'>-{msg?.sender?.name}</p>}{msg?.content}</h2>
          </div>
        ))}
     
           <div className='sticky bottom-0 w-full p-2 sm:p-2.5 md:p-3 rounded-lg sm:rounded-xl bg-zinc-800 flex flex-row items-center gap-2 sm:gap-3 md:gap-4 lg:gap-6 mt-auto flex-shrink-0'>
             <input 
               value={message} 
               onChange={(e)=>{setMessage(e.target.value)}} 
               placeholder='Message' 
               className='w-full p-2 sm:p-2.5 md:p-3 lg:p-4 outline-none bg-zinc-700 rounded-lg sm:rounded-xl text-white placeholder-gray-400 text-xs sm:text-sm md:text-base' 
             />
             <button onClick={()=>{handleSendMessage()}} className="flex-shrink-0 p-1.5 sm:p-2 hover:bg-zinc-700 rounded-lg transition-colors">
               <Send size={20} className="sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8" color='teal'/>
             </button>
           </div>
           </div>
        </div>
        :<div className='flex h-full w-full justify-center items-center px-4'><h1 className="text-sm sm:text-base md:text-lg text-center">select your friend or group to start chatting 🤭</h1></div>}
        </div>  
    </div>
  )
}

export default ChatScreen
