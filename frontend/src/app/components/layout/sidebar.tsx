"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Menu,
  X,
  LayoutGrid,
  Calendar,
  Plus,
  FileText,
  BarChart2,
  Settings,
  Sparkles,
  PanelLeft,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutGrid, href: "/dashboard" },
  { name: "Calendar", icon: Calendar, href: "/calendar" },
  { name: "Create Post", icon: Plus, href: "/create-post" },
  { name: "Drafts", icon: FileText, href: "/drafts" },
  { name: "Analytics", icon: BarChart2, href: "/analytics" },
  { name: "Settings", icon: Settings, href: "/settings" },
];

const Sidebar = ({
  collapsed,
  setCollapsed,
}: {
  collapsed: boolean;
  setCollapsed: (c: boolean) => void;
}) => {
  const [isOpen, setIsOpen] = useState(false); 

  return (
    <>
      {/* Mobile toggle button */}
      <button
        onClick={() => setIsOpen(true)}
        className="lg:hidden p-2 m-3 size-4 rounded-md z-50 relative"
      >
        <Menu />
      </button>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
          fixed top-0 left-0 h-full flex flex-col justify-between
          ${collapsed ? "w-20" : "w-64"}
          bg-white border-r shadow-sm
          transform ${isOpen ? "translate-x-0" : "-translate-x-full"}
          transition-all duration-300 z-50
          lg:translate-x-0 lg:static
        `}
      >
        {/* Header with collapse + close button */}
        <div className="flex items-center justify-between p-4 border-b h-16">
          {!collapsed && (
            <div className="flex h-12 items-center space-x-2 px-2">
              <Image src="./slotify-logo.svg" className="size-5" alt="logo" height={20} width={20}/>
              <span className="font-medium text-[1rem] text-blue-950">
                Slotify</span>
            </div>
          )}
          <div className="flex items-center gap-2">

            {/* collapse button for desktop */}
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="hidden lg:block p-2 rounded-md hover:bg-gray-100"
            >
              <PanelLeft />
            </button>
            {/* close button for mobile */}
            <button
              onClick={() => setIsOpen(false)}
              className="lg:hidden p-2 rounded-md hover:bg-gray-100 bg-blue-400 text-white text-lg font-semibold"
            >
              <X />
            </button>
          </div>
        </div>

        {/* Menu */}
        <ul className="flex-1 flex flex-col p-4 gap-2 ">
          {menuItems.map((item) => (
            <li key={item.name} className="relative group">
              <Link
                href={item.href}
                className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-purple-100 text-gray-700 cursor-pointer"
              >
                <item.icon size={20} />
                {!collapsed && item.name}
              </Link>
              {/* Tooltip for collapsed */}
              {collapsed && (
                <span className="absolute left-full ml-2 px-2 py-1 text-xs rounded bg-gray-800 text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {item.name}
                </span>
              )}
            </li>
          ))}
        </ul>

        {/* Bottom Card */}
        <div className={`m-4 p-4 bg-purple-50 rounded-xl transition-all duration-300 ${collapsed ? "hidden" : "block"}`}>
          <div className="flex gap-2 items-center mb-2 text-purple-500">
            <Sparkles className="size-4"/>
            <h2 className="font-semibold text-sm text-purple-500">AI Assistant</h2>
          </div>
          <p className="text-xs text-gray-600 mt-1">
            Get AI-powered suggestions for your posts and optimal posting times.
          </p>
          <button className="mt-3 w-full py-1 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 text-white font-medium cursor-pointer">
            Try AI Features
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
