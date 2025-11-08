"use client"
import React, { useState } from "react";
import {Plus} from 'lucide-react'
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import type { DateClickArg } from "@fullcalendar/interaction";

export default function ContentCalendar() {
  const [events, setEvents] = useState<{ title: string; start: string }[]>([]);

  
  //  check if date is today or in the future
  const isFutureOrToday = (date: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0); // normalize
    return date >= today;
  };
  return (
      <div className="max-w-6xl bg-white mx-2">
          <div className="flex items-center justify-between">
              <div> 
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 opacity-90">Content Calendar</h1>
                <p className="text-sm md:text-lg text-gray-500">Plan and visualize your content schedule</p>
              </div>
              <button className="flex justify-center items-center gap-2 py-2.5 px-5 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg text-white text-sm sm:text-[13px] font-medium hover:opacity-90 transition-all duration-200 shadow-md">
                <Plus/>
                Schdule Post
              </button>
          </div>
      <div className=" calendar-wrapper border rounded-2xl shadow-sm mt-8 p-4 cursor-pointer">
      <FullCalendar
        plugins={[dayGridPlugin]}
        initialView="dayGridMonth"
        events={events}
        headerToolbar={{
          right: "prev,next today",
          center: "title",
          left: "",
        }}
        dayCellContent={(arg) => {
          const date = arg.date;
          const dateStr = date.getDate(); // show day number

          const showButton = isFutureOrToday(date);

          return (
            <div className="flex flex-col items-center justify-center space-y-1">
              <span className="text-gray-700 text-sm font-medium">{dateStr}</span>
              {showButton && (
                <button
                  className=" border  text-[10px] px-2 py-1 rounded-md hover:bg-blue-400 hover:text-white transition cursor-pointer"
                  onClick={() => alert(`Add Post for ${date.toDateString()}`)}
                >
                  Add Post
                </button>
              )}
            </div>
          );
        }}
        
        height="auto"
      />
      </div>
    </div>
  );
}

