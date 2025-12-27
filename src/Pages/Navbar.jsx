import React from "react";
import { Heart } from "lucide-react";
import { Navigate, useNavigate } from "react-router";


const Navbar = () => {

  const navigate = useNavigate()
  return (
    <div className="w-full h-16 px-8 flex items-center justify-between bg-black text-white shadow-md">
     
      <div className="flex items-center gap-2 cursor-pointer hover:text-red-500 transition-colors duration-300">
        <Heart className="w-6 h-6 text-red-500 hover:scale-110 transition-transform duration-300" />
        <span className="text-lg font-semibold">My Music</span>
      </div>


      <div className="flex items-center gap-4">
        <button onClick={()=>navigate("/auth/login")} className="px-4 cursor-pointer py-2 text-sm font-medium bg-transparent border border-white rounded-full hover:bg-white hover:text-black transition-all duration-300">
          Login
        </button>
        <button onClick={()=>navigate("/auth/register")} className="px-4 cursor-pointer  py-2 text-sm font-medium bg-red-600 text-white rounded-full hover:bg-red-700 transition-all duration-300">
          Sign Up
        </button>
      </div>
    </div>
  );
};

export default Navbar;
