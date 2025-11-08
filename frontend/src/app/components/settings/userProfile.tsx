import React from 'react'
import {User} from 'lucide-react'

const userProfile = () => {
  return (
    <div className='flex flex-col gap-5 bg-white shadow-sm border rounded-xl p-5 mt-8'>
            <div className='flex items-center gap-2'>
                <User className='size-5 text-purple-500' />
                <h1 className='text-xl lg:text-2xl font-bold text-gray-800 '>Profile Information</h1>
            </div>

            <div className='flex items-center gap-5'>
                <div className='bg-gray-200 rounded-full w-20 h-20 border'></div>
                <div className='flex flex-col gap-2'>
                    <button className='p-2 border rounded-sm hover:bg-gray-100 cursor-pointer'>Change Photo</button>
                    <p className='text-gray-500 text-sm'>JPG, GIF or PNG. 1MB max.</p>
                </div>
            </div>
            {/* name */}
            <div className='flex justify-between gap-3 w-full '>
                <div className='flex-1'>
                    <label htmlFor="" className="mb-2 block text-[1rem] font-semibold text-gray-700">Full Name</label>
                    <input type="text"
                    placeholder='Enter your name' 
                    className='flex-1 w-full rounded-lg border border-gray-300 p-3 text-sm  focus:ring-1 focus:ring-blue-800 outline-none' 
                    />
                 </div>
                <div className='flex-1'>
                    <label htmlFor="" className="mb-2 block text-[1rem] font-semibold text-gray-700">Email</label>
                    <input type="text"
                    placeholder='Enter your Email' 
                    className='w-full rounded-lg border border-gray-300 p-3  text-sm  focus:ring-1 focus:ring-blue-800 outline-none' 
                    />
                 </div>
                
            </div>
            {/* bio & button */}
            <div className='flex flex-col gap-3 '>
                <div>
                    <label htmlFor="" className="mb-2 block text-[1rem] font-semibold text-gray-700">Bio</label>
                    <input type="text" 
                    placeholder='Enter you Bio here ' 
                    className='w-full rounded-lg border border-gray-300 p-3  text-sm  focus:ring-1 focus:ring-blue-800 outline-none' 
                    />
                </div>
            </div>

            <div>
                <button className='text-white font-semibold bg-gradient-to-r from-purple-500  to-blue-500 py-2 px-3 rounded-lg cursor-pointer'>Save Changes</button>
            </div>

    </div>
  )
}

export default userProfile