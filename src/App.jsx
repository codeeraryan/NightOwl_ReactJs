import React from "react";
import "./index.css";

import HomeScreen from './screens/HomeScreen';
import { Route, Routes, Navigate } from "react-router-dom";
import LoginScreen from "./screens/LoginScreen";
import RegisterScreen from "./screens/RegisterScreen";
import Navbar from "./components/Navbar";
import ChatScreen from "./screens/ChatScreen";
import { chatState } from "./context/ChatProvider";



  const AuthRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<HomeScreen />} />
      <Route path="/login" element={<LoginScreen />} />
      <Route path="/register" element={<RegisterScreen />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/chats" element={<ChatScreen />} />
      <Route path="*" element={<Navigate to="/chats" replace />} />
    </Routes>
  );
};


const App = () => {
  const { user, loading } = chatState();

  if(loading)  return null;


  return (
     <div className="flex flex-col h-screen w-full overflow-x-hidden">
      <Navbar />

      <div className="flex-1 overflow-hidden">
        {user ? <AppRoutes /> : <AuthRoutes />}
      </div>
    </div>
  );
};


export default App;
