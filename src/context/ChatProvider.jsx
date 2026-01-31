import { createContext, useContext, useEffect, useState } from "react";

const ChatContext = createContext();

const ChatProvider=({children})=>{

    const [user,setUser]=useState('');
    const [selectedChat,setSelectedChat]=useState('');
    const [chats,setChats]=useState([]);
    const [loading,setLoading]=useState(true);

    useEffect(()=>{
        const loadUser=localStorage.getItem("userInfo");
        if(loadUser){
            setUser(JSON.parse(loadUser))
        }   
        setLoading(false);
    },[])

    return <ChatContext.Provider value={{user,setUser,selectedChat,setSelectedChat,chats,setChats,loading}}>{children}</ChatContext.Provider>
}

export const chatState = ()=>{
    return useContext(ChatContext)
}

export default ChatProvider;