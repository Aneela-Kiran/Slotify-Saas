import  React from "react";
import Image from "next/image";
import { Calendar, Divide, Plus } from "lucide-react";

const drafts = [
  { title: "Weekly industry insights and trends", platforms: ["facebook", "linkedin"] },
  { title: "AI in content creation: Future or Fad?", platforms: ["twitter"] },
];


export default function RecentDraftsCard() {
  const firstDraft = drafts[0];
    return(
       <div className="bg-white rounded-2xl shadow-sm border p-6 flex flex-col gap-4 w-full">
          {/* Header */}
          <div className="flex items-center gap-2">
            <Plus className="text-purple-500 w-5 h-5" />
            <h2 className="text-lg font-semibold">Recent Drafts</h2>
          </div>

          {/* Draft Preview */}
          {firstDraft && (
          <div className="border rounded-lg p-3 flex flex-col gap-2 hover:bg-gray-50 transition">
          <p className="text-sm text-gray-700 font-medium">{firstDraft.title}</p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <div className="flex sm:items-center sm:justify-center gap-3">
                {firstDraft.platforms.map((platform, i) => (
                  
                <span
                  key={i}
                  className="px-2 py-1 rounded-full bg-indigo-500 text-white text-xs font-medium"
                  >
                  {platform}
                </span>
                ))}
              </div>
          <button className="mt-2 px-3 py-1 border rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100 w-fit">
              Continue Editing
          </button>
          </div>
        </div>
      )}

      {/* Footer Button */}
      <button className="w-full mt-2 px-3 py-2 border rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100">
        View All Drafts
      </button>
    </div>
  );
};




