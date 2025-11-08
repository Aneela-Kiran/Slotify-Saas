"use client";
import { useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import {Link } from 'lucide-react'

interface Platform {
  name: string;
  username: string;
  icon: string;
}

const platformsData: Platform[] = [
  {
    name: "Instagram",
    username: "@sarahjohnson",
    icon: "/assets/instagram.png",
   
  },
  {
    name: "LinkedIn",
    username: "Sarah Johnson",
    icon: "/assets/linkedin.png",
   
  },
  {
    name: "Twitter",
    username: "Not connected",
    icon: "/assets/twitter.png",
    
  },
  {
    name: "Facebook",
    username: "Not connected",
    icon: "/assets/facebook.png",
   
  },
];

const SocialAccountsCard = () => {
  const [connected, setConnected] = useState<Record<string, boolean>>({
    Instagram: true,
    LinkedIn: true,
    Twitter: false,
    Facebook: false,
  });

  const toggleConnection = (platform: string) => {
    setConnected((prev) => ({
      ...prev,
      [platform]: !prev[platform],
    }));
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border w-full mt-8">
      <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
        <span className="text-purple-500"><Link /></span> Connected Social Accounts
      </h2>
      <p className="text-gray-500 text-[1rem] mt-1 mb-6">
        Connect your social media accounts to schedule and publish posts
      </p>

      <div className="space-y-4">
        {platformsData.map((platform) => (
          <div
            key={platform.name}
            className="flex items-center justify-between  hover:bg-gray-100 transition border rounded-xl p-4"
          >
            <div className="flex items-center gap-4">
              <div
                className={`w-12 h-12 flex items-center justify-center rounded-xl `}
              >
                <Image
                  src={platform.icon}
                  alt={platform.name}
                  width={35}
                  height={30}
                />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">
                  {platform.name}
                </h3>
                <p className="text-sm text-gray-500">
                  {connected[platform.name]
                    ? platform.username
                    : "Not connected"}
                </p>
              </div>
            </div>

            {connected[platform.name] ? (
              <div className="flex items-center gap-3">
                <span className="flex items-center text-green-600 bg-green-50 border border-green-200 rounded-lg px-2 py-1 text-xs font-medium">
                  <Check className="w-4 h-4 mr-1" /> Connected
                </span>
                <button
                  onClick={() => toggleConnection(platform.name)}
                  className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm font-medium hover:bg-gray-100 transition"
                >
                  Disconnect
                </button>
              </div>
            ) : (
              <button
                onClick={() => toggleConnection(platform.name)}
                className="flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-blue-500 text-white text-sm font-medium rounded-lg px-4 py-2 shadow-md hover:opacity-90 transition"
              >
                <span className="text-lg">+</span> Connect
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SocialAccountsCard;
