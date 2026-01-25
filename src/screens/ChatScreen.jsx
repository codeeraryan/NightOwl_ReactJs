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

  socket.emit("joinChat", selectedChat._id);

  socket.on("receiveMessage", (msg) => {
    if (msg?.chat?._id === selectedChat?._id) {
      setMessages((prev) => [...prev, msg]);
    }
  });

  return () => {
    socket.off("receiveMessage");
  };
}, [selectedChat]);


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
    <div className='h-[calc(100vh-5rem)] text-white bg-zinc-900 p-4 w-full flex flex-row gap-10'>
      {/* chatSideBar */}

      <div  className={`bg-zinc-800 overflow-y-auto hide-scrollbar w-[100%] ${selectedChat?"hidden":"block"} md:block  md:w-[30%]  rounded-xl`}>
        <div className='flex flex-row justify-between p-2'>
          <h2 className='text-2xl p-2  text-teal-500 font-semibold'>My Chats</h2>
          {modalActive?<CreateGroupModal setModalActive={setModalActive} />:null}
          <button onClick={()=>{setModalActive(true)}} className='flex gap-2 p-2 text-white rounded-xl items-center hover:bg-black  border-teal-400 border-2'><Plus color='white' size={20}/>New Group chat</button>
        </div>
         <div className='flex justify-center  flex-col items-center'>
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
              
              return <div onClick={()=>{setSelectedChat(value);handleJoinChat(value);}} key={key} className={`w-[90%] p-4 rounded-xl ${selectedChat==value?" border-[1px] border-teal-400":""} bg-zinc-900 hover:bg-zinc-600 my-2`} >
                <h1 className='text-xl text-teal-400 font-semibold'>{value.isGroupChat?value.chatName:getName(value.users, user)}</h1>
                {messageContent && (
                  <span className='flex gap-2'>
                    <h2>{senderName}: </h2>
                    <p>{messageContent}</p>
                  </span>
                )}
                </div>
            }):<div className='flex justify-center pt-20'><h1>search and add a user to chat with</h1></div>}
          </div>
      </div>

      {/* chatBox */}
      <div className={`bg-zinc-800 ${selectedChat?"block w-[100%]":"hidden"} md:block  p-4 pt-10 h-full md:w-[70%] rounded-2xl`}>
        {selectedChat?
        <div className='h-full'>
           <h1 className='text-4xl p-2 text-teal-400 flex flex-row justify-between'>{selectedChat.isGroupChat?selectedChat.chatName:getName(selectedChat.users, user)}<button onClick={()=>{setProfileModalActive(true)}}><Eye size={26} color='white'/></button></h1>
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
           <div className='bg-zinc-900 relative min-h-[90%] p-4 rounded-xl  w-full' >
            
        {messages?.map((msg, i) => (
          <div key={i} className={`w-full flex ${msg?.sender?._id==userId?"justify-end":"justify-start" } p-2 rounded-xl`} >
          <p className={`text-white ${msg?.sender?._id==userId?"bg-teal-800":"bg-zinc-600" } p-2 rounded-xl`} >{msg?.content}</p>
          </div>
        ))}
     
           <div className='absolute w-[95%]  bottom-5 left-5 p-2 pr-10 rounded-xl  bg-zinc-800 flex flex-row items-center gap-6'><input value={message} onChange={(e)=>{setMessage(e.target.value)}} placeholder='Message' className=' w-full p-4  outline-none bg-zinc-800' /><Send onClick={()=>{handleSendMessage()}} size={30} color='teal'/></div>
           </div>
        </div>
        :<div className='flex h-full w-full justify-center items-center'><h1>Click on a user to start chatting 🤭</h1></div>}
        </div>  
    </div>
  )
}

export default ChatScreen
