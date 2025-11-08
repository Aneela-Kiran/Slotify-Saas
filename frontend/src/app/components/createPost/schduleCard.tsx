import React from "react";
import {Calendar ,Sparkles} from 'lucide-react'

interface ScheduleCardProps {
  scheduledDate: string;
  setScheduledDate: React.Dispatch<React.SetStateAction<string>>;
  scheduledTime: string;
  setScheduledTime: React.Dispatch<React.SetStateAction<string>>;
}

const ScheduleCard: React.FC<ScheduleCardProps> = ({
  scheduledDate,
  setScheduledDate,
  scheduledTime,
  setScheduledTime,
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border p-6 flex flex-col gap-4 w-full">
        <div className="flex items-center gap-3">
        <Calendar className="size-5"/>
        <h2 className="text-lg font-semibold text-gray-800">Schedule Post</h2>
        </div>
      <p className="text-gray-500 text-sm">
        Choose the date and time when you want your post to be published.
      </p>

      <div className="flex flex-col  gap-2">
        {/* Date Picker */}
        <div className="flex flex-col gap-1 w-full">
          <label
            htmlFor="date"
            className="text-sm font-medium text-gray-700"
          >
            Date
          </label>
          <input
            id="date"
            type="date"
            value={scheduledDate}
            onChange={(e) => setScheduledDate(e.target.value)}
            className="border rounded-lg px-3 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
        </div>

        {/* Time Picker */}
        <div className="flex flex-col gap-1 w-full">
          <label
            htmlFor="time"
            className="text-sm font-medium text-gray-700"
          >
           Time
          </label>
          <input
            id="time"
            type="time"
            value={scheduledTime}
            onChange={(e) => setScheduledTime(e.target.value)}
            className="border rounded-lg px-3 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
        </div>
      </div>
        <div className="p-2 px-4 bg-purple-50 rounded-md  transition-all duration-300">
          <div className="flex items-center gap-2  mb-2 text-blue-800 opacity-70">
            <Sparkles className="size-4" />
          <h2 className="font-semibold text-sm ">AI Suggestion</h2>
          </div>
          <p className="text-xs text-gray-600 mt-1">
            Best time to post: Today at 3:00 PM for maximum engagement
          </p>
          
        </div>
    </div>
  );
};

export default ScheduleCard;
