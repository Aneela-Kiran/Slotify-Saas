"use client";
import { Search, Bell, User } from "lucide-react";

const Navbar = ({ collapsed }: { collapsed: boolean }) => {
  return (
    <div
      className={`fixed top-0 right-0 w-full l h-16 bg-white border-b flex items-center lg:justify-between  px-4 transition-all duration-300 z-30
        md:${collapsed ? "left-20" : "left-64"} 
      `}
    >
      {/* Search Section */}
      <div className="flex items-center flex-1  lg:ml-50">

        <div className="hidden sm:flex flex-1 items-center sm:ml-20  p-1 bg-gray-100 rounded-xl max-w-md">
          <Search className="w-4 h-4 text-gray-500 ml-1 shrink-0" />
          <input
            type="text"
            placeholder="Search posts, Drafts..."
            className="px-2 py-1 rounded-md text-black focus:outline-none bg-transparent w-full text-sm sm:text-base"
          />
        </div>
      </div>

      {/* Right Side Icons */}
      <div className="flex items-center gap-3 ml-3 sm:gap-4 sm:ml-4">
        {/* Notification */}
        <div className="relative">
          <Bell className="w-4 h-4 sm:w-6 sm:h-6 text-gray-600" />
          <span className="absolute -top-1 -right-2 bg-blue-600 rounded-full h-4 w-4 text-white text-xs font-semibold flex items-center justify-center">
            3
          </span>
        </div>

        {/* User Avatar */}
        <div className="bg-gradient-to-b from-purple-500 to-blue-500 p-1 rounded-full">
          <User className="text-white w-4 h-4 sm:w-6 sm:h-6" />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
