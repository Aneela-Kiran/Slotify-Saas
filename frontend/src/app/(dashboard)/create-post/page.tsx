"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { Save, MousePointer2 } from "lucide-react";
import PostContent from "@/app/components/createPost/postContent";
import MediaUpload from "@/app/components/createPost/mediaUpload";
import SelectPlatforms from "@/app/components/createPost/selectPlatform";
import PreviewCard from "@/app/components/createPost/perviewCard";
import ScheduleCard from "@/app/components/createPost/schduleCard";

const CreatePostPage = () => {
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [postContent, setPostContent] = useState("");
  const [scheduledDate, setScheduledDate] = useState("");
  const [scheduledTime, setScheduledTime] = useState("");
  const [showPreview, setShowPreview] = useState(false);

  const handleSchedule = () => {
    if (
      !postContent ||
      selectedPlatforms.length === 0 ||
      !scheduledTime ||
      !scheduledDate
    ) {
      toast.error("Please complete all fields before scheduling!", {
        className:
          "border-2 border-indigo-500 bg-white text-slate-800 rounded-2xl px-4 py-2 shadow-md font-medium",
      });
      return;
    }
    setShowPreview(true);
    toast.success("Your post scheduled successfully 🎉 ", {
      className:
        "border-2 border-indigo-500 bg-white text-slate-800 rounded-xl px-5 py-3 shadow-md font-medium",
    });
  };

  return (
    <>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mx-2 ">
        <div className="flex flex-col  gap-2">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 opacity-90">
            Create New Post
          </h1>
          <p className="text-sm md:text-lg text-gray-500">
            Craft your content and schedule across multiple platforms
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
          {/* Save Draft Button */}
          <button className="flex justify-center items-center gap-2 py-2.5 px-5 border border-gray-300 rounded-lg text-sm sm:text-[13px] font-medium hover:bg-gray-100 transition-all duration-200">
            <Save className="w-5 h-5" />
            <span>Save Draft</span>
          </button>

          {/* Schedule Post Button */}
          <button
            onClick={handleSchedule}
            className="flex justify-center items-center gap-2 py-2.5 px-5 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg text-white text-sm sm:text-[13px] font-medium hover:opacity-90 transition-all duration-200 shadow-md"
          >
            <MousePointer2 className="rotate-[80deg] w-5 h-5" />
            <span>Schedule Post</span>
          </button>
        </div>
      </div>
      {/* Grid layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <PostContent
            postContent={postContent}
            setPostContent={setPostContent}
          />
          <MediaUpload />
          <SelectPlatforms
            selectedPlatforms={selectedPlatforms}
            setSelectedPlatforms={setSelectedPlatforms}
          />
        </div>
        <div className="lg:col-span-1 space-y-6 mt-5 ">
          <ScheduleCard
            scheduledDate={scheduledDate}
            setScheduledDate={setScheduledDate}
            scheduledTime={scheduledTime}
            setScheduledTime={setScheduledTime}
          />
          {showPreview && (
            <PreviewCard
              selectedPlatforms={selectedPlatforms}
              postContent={postContent}
              scheduledDate={scheduledDate}
              scheduledTime={scheduledTime}
            />
          )}
        </div>
      </div>
    </>
  );
};

export default CreatePostPage;
