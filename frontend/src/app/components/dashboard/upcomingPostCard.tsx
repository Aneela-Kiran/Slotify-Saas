import React from "react";
import { Calendar, Plus } from "lucide-react";
import Image from "next/image";

// Mock data (replace with API data later)
const posts = [
  { title: "Excited to share our latest product update! 🚀", platforms: ["linkedin","instagram","facebook" ], time: "Today, 3:00 PM" },
  { title: "Our journey so far: milestones reached ✨", platforms: ["facebook","instagram"], time: "Tomorrow, 6:00 PM" },
  { title: "New features rolling out next week 💫", platforms: ["instagram"], time: "Friday, 9:00 AM" },
  { title: "Team spotlight: Meet Sarah from Marketing 👩‍💻", platforms: ["linkedin"], time: "Friday, 4:00 PM" },
  { title: "Behind the scenes: How we built our content workflow 🍀", platforms: ["twitter", "linkedin"], time: "Tomorrow, 10:00 AM" },
];


export default function UpcomingPostsCard() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border p-6 flex flex-col gap-4 w-full">
      {/* Header */}
      <div className="flex items-center gap-2">
        <Calendar className="text-purple-500 w-5 h-5" />
        <h2 className="text-lg font-semibold">Upcoming Posts</h2>
      </div>

      {/* Posts List */}
      <div className="flex flex-col gap-4 max-h-[250px] overflow-y-auto pr-2">
        {posts.map((post, idx) => (
          <div
            key={idx}
            className="border rounded-lg p-3 flex flex-col gap-3 hover:bg-gray-50 transition"
          >
            <p className="text-sm text-gray-700 font-medium">{post.title}</p>
            
            {/* Platform icons */}
            <div className="flex gap-4">
              {post.platforms.includes("instagram") && (
                <Image
                  src="/assets/instagram.png"
                  alt="Instagram"
                  width={30}
                  height={20}
                />
              )}
              {post.platforms.includes("facebook") && (
                <Image
                  src="/assets/facebook.png"
                  alt="Facebook"
                  width={30}
                  height={25}
                />
              )}
              {post.platforms.includes("linkedin") && (
                <Image
                  src="/assets/linkedin.png"
                  alt="LinkedIn"
                  width={30}
                  height={25}
                />
              )}
              {post.platforms.includes("twitter") && (
                <Image
                  src="/assets/twitter.png"
                  alt="Twitter"
                  width={30}
                  height={10}
                />
              )}
            </div>
            <p className="text-xs text-gray-500">{post.time}</p>
          </div>
        ))}
      </div>

      
    </div>
  );
};