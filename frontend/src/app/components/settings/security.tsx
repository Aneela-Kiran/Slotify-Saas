import React from 'react'
import {ShieldCheck } from 'lucide-react'

const security = () => {
  return (
      <div className='bg-white p-6 rounded-2xl shadow-sm border w-full mt-8'>
          <h2 className='text-2xl font-bold text-gray-800 flex items-center gap-2'>
            <span className='text-purple-500'><ShieldCheck /></span>Security
          </h2>
          <div className='flex flex-col gap-2 w-full mt-5'>
              <button className='py-2 px-3 border rounded-lg font-normal hover:bg-gray-100 flex items-start'>Change Password</button>
              <button className='py-2 px-3 border rounded-lg font-normal hover:bg-gray-100 flex items-start'>Two-Factor Authentication</button>
              <button className='py-2 px-3 border rounded-lg font-normal text-red-600 hover:bg-gray-100 flex items-start'>Delete Account</button>
          </div>

     </div>
  )
}

export default security