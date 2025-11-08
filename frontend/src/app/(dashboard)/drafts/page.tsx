import React from 'react'
import {Plus ,Search ,Funnel,Calendar} from 'lucide-react'

export default function DraftPost() {
  return(
    <div className='max-w-6xl bg-white mx-2'>
        <div className="flex items-center justify-between">
              <div> 
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 opacity-90">Draft Posts</h1>
                <p className="text-sm md:text-lg text-gray-500">Continue working on your unfinished posts</p>
              </div>
              <button className="flex justify-center items-center gap-2 py-2.5 px-5 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg text-white text-sm sm:text-[13px] font-medium hover:opacity-90 transition-all duration-200 shadow-md">
                <Plus/>
                New Draft
              </button>
          </div>
          <div className='p-6 mt-8 border rounded-2xl shadow-sm flex items-center justify-between gap-4'>
              <div className='flex items-center justify-start p-2 border rounded-lg  w-full cursor-pointer'>
                  <Search className='size-4 text-gray-500'/>
                  <input type="text" placeholder='Search drafts...' className='ml-2 text-sm outline-none focus:ring-0 focus:outline-0 '/> 
              </div>
              <button className='flex items-center gap-1 px-3 py-2 border  rounded-lg font-medium text-sm text-gray-800 hover:bg-gray-50 cursor-pointer'><Funnel strokeWidth={1} className='size-4 text-black'/> Filter</button>
              <button className='flex items-center gap-1 px-3 py-2 border  rounded-lg font-medium text-sm text-gray-800 hover:bg-gray-50 cursor-pointer'><Calendar strokeWidth={1} className='size-4 text-gray-800' /> Sort</button>
              {/* <Calendar strokeWidth={0.5} /> */}
          </div>

    </div>
  )

}