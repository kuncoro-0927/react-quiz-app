import React from "react";
import { useQuiz } from "../hooks/useQuiz";
import { useLocation } from "react-router-dom";

const Navbar = () => {
  const { user } = useQuiz();
  const location = useLocation();
  return (
    <nav className="bg-white  py-4 px-6 md:px-12 flex justify-between items-center ">
      <div className="flex items-center gap-2">
        <span className="text-3xl md:text-4xl font-extrabold tracking-tight text-purple-400 ">
          Doelingo
        </span>
      </div>

      {user && location.pathname !== "/" && (
        <div className="flex items-center gap-3 bg-gray-100/70 pl-1 pr-1 md:pr-3 py-1 rounded-full">
          <div className=" w-10 h-10 rounded-full overflow-hidden">
            <img
              src="/images/profile.jpg"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="hidden md:flex flex-col items-start">
            <span className="text-sm text-gray-700 font-medium leading-none">
              {user?.email || "No Email"}
            </span>
            <span className="text-xs text-gray-400">
              {user?.name || "Guest"}
            </span>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
