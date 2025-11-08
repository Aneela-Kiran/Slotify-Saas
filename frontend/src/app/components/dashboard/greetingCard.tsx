import React from "react";
import { Upload, Plus } from "lucide-react";
import Image from "next/image";

const GreetingCard = () => {
  return (
    <div className="w-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl flex lg:items-center justify-between items-start  text-white  gap-6 xl:gap-2 shadow-md">
      {/* Text Section */}
        <div className="flex flex-col gap-4 text-left px-4 py-6 lg:py-0">
            <h1 className="text-2xl md:text-3xl lg:text-5xl font-semibold tracking-wide">
                Good morning, Sarah! 👋
            </h1>
            <p className="text-sm md:text-lg lg:text-xl opacity-90">
                have 3 posts scheduled for today. Keep up the great work!
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-start mt-3 lg:my-3  xl:my-0">
                <button className="bg-white text-purple-950 rounded-md flex items-center justify-center gap-2 px-4 py-2 font-medium hover:bg-gray-100 transition">
                    <Upload className="size-4" /> Import CSV
                </button>
                <button className="bg-white  text-purple-950 border border-white/30 rounded-md flex items-center justify-center gap-2 px-4 py-2 font-medium shadow-lg hover:bg-white/10 hover:backdrop-blur-md hover:text-blue-950 transition">
                    <Plus className="size-4" /> Create post
                </button>
            </div>
      </div>

      {/* Image Section */}
      <div className=" hidden lg:block">
        <Image
          src="/assets/greeting.png"
          alt="greeting image"
          width={250}
          height={200}
          className="w-40 sm:w-56 md:w-64  h-auto"
        />
      </div>
    </div>
  );
};

export default GreetingCard;
