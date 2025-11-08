"use client";
import { useState } from "react";
import { Toaster } from "react-hot-toast";
import Sidebar from "@/app/components/layout/sidebar";
import Navbar from "@/app/components/layout/navbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />

      {/* Main Section */}
      <div className="flex flex-col flex-1">
        <Navbar collapsed={collapsed}  />
        <main
          className={`flex-1 overflow-y-auto mt-16 p-6 transition-all duration-300 
           
          `}
        >
          {children}
           <Toaster position="bottom-right" reverseOrder={false} 

            // toastOptions={{
            //   style: {
            //     border:"2px solid #E5E7EB",
            //     borderRadius:"10px",
            //     background:"#fff",
            //     color:"#1E293B",
            //     fontWeight:500,
            // },
            // }}
         
           />
        </main>
      </div>
    </div>
  );
}
