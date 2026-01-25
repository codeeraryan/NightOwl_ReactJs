import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { chatState } from "../context/ChatProvider";

export default function LoginScreen() {
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [isloading,setIsLoading]=useState(false);
  const navigate = useNavigate();
  const { setUser } = chatState();

  const handleLogin=async()=>{
    try {
      setIsLoading(true)
      const {data}=await axios.post('/api/user/login',{
          email,
          password
        },{headers:{
        'content-type':'application/json'
      }})
      console.log(data);
      localStorage.setItem("userInfo", JSON.stringify(data));
      setUser(data);
      navigate("/chats");
      toast('logged in successfull')
      
    } catch (error) {
      console.log(error);
      toast('error logging in');
    } finally {setIsLoading(false)}
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-900 p-4 sm:p-6">
      <div className="w-full max-w-sm bg-gray-800 rounded-lg sm:rounded-xl p-4 sm:p-6 md:p-8 shadow-lg">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold text-white text-center mb-4 sm:mb-6">Login</h1>

        <form onSubmit={(e) => { e.preventDefault(); handleLogin(); }} className="mt-4 sm:mt-6 space-y-3 sm:space-y-4">
          <div>
            <label className="text-xs sm:text-sm text-gray-300">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e)=>{setEmail(e.target.value)}}
              placeholder="you@example.com"
              className="mt-1 w-full px-3 py-2 sm:py-2.5 rounded-lg bg-gray-700 text-white placeholder-gray-400 border border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:outline-none text-sm sm:text-base"
            />
          </div>

          <div>
            <label className="text-xs sm:text-sm text-gray-300">Password</label>
            <input
              type="password"
              onChange={(e)=>{setPassword(e.target.value)}}
              value={password}
              placeholder="••••••••"
              className="mt-1 w-full px-3 py-2 sm:py-2.5 rounded-lg bg-gray-700 text-white placeholder-gray-400 border border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:outline-none text-sm sm:text-base"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white font-medium py-2 sm:py-2.5 rounded-lg hover:bg-indigo-700 transition-colors text-sm sm:text-base"
          >
            {isloading?'logging in...':'login'}
          </button>
        </form>
      </div>
    </div>
  );
}