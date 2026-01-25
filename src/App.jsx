import React from "react";
import "./index.css";

import HomeScreen from './screens/HomeScreen';
import { Route, Routes, Navigate } from "react-router-dom";
import LoginScreen from "./screens/LoginScreen";
import RegisterScreen from "./screens/RegisterScreen";
import Navbar from "./components/Navbar";
import ChatScreen from "./screens/ChatScreen";
import { chatState } from "./context/ChatProvider";

const App = () => {
  const { user } = chatState();

  return (
  
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <Routes>
        {/* If logged in, "/" redirects to chat, else HomeScreen */}
        <Route path="/" element={user ? <Navigate to="/chats" replace /> : <HomeScreen />} />
        <Route path="/login" element={<LoginScreen />} />
        <Route path="/register" element={<RegisterScreen />} />
        <Route path="/chats" element={user ? <ChatScreen /> : <Navigate to="/login" replace />} />
      </Routes>
    
    </div>
     
  );
};

export default App;
