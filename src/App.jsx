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
    <div className="flex flex-col h-screen w-full overflow-x-hidden">
      {/* Navbar stays at top */}
      <Navbar />

      {/* 👇 This is the important part */}
      <div className="flex-1 overflow-hidden">
        <Routes>
          <Route
            path="/"
            element={user ? <Navigate to="/chats" replace /> : <HomeScreen />}
          />
          <Route path="/login" element={<LoginScreen />} />
          <Route path="/register" element={<RegisterScreen />} />
          <Route
            path="/chats"
            element={user ? <ChatScreen /> : <Navigate to="/login" replace />}
          />
        </Routes>
      </div>
    </div>
  );
};


export default App;
