import React from "react";
import { Calendar, Plus, TrendingUp } from "lucide-react";

const StatCards = () => {
  const stats = [
    {
      title: "Scheduled Posts",
      value: 24,
      subText: "+4 from last week",
      icon: <Calendar className="text-purple-500 w-5 h-5" />,
    },
    {
      title: "Drafts",
      value: 8,
      subText: "3 need review",
      icon: <Plus className="text-purple-500 w-5 h-5" />,
    },
    {
      title: "Published This Week",
      value: 12,
      subText: "+2 from last week",
      icon: <TrendingUp className="text-purple-500 w-5 h-5" />,
    },
  ];

  return (
    <div className="py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            {stats.map((item, idx) => (
                <div
                    key={idx}
                    className="bg-white rounded-2xl shadow-sm border  p-6 flex flex-col justify-between hover:shadow-md transition hover:-translate-y-1"
                >
                <div className="flex justify-between items-center">
                    <h3 className="text-gray-600 font-medium">{item.title}</h3>
                    {item.icon}
                </div>
                <div className="mt-4">
                    <p className="text-3xl font-bold text-gray-900">{item.value}</p>
                    <p className="text-sm text-gray-500 mt-1">{item.subText}</p>
                </div>
        </div>
      ))}
        </div>
    </div>
  );
};

export default StatCards;
