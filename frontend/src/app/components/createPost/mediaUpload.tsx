import {Image} from 'lucide-react'

const MediaUpload = () => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border p-6 flex flex-col gap-4 w-full">
      {/* Heading */}
      <div className='flex items-center gap-2'>
        <Image className=' h-5 w-5'/>
        <h2 className="text-xl font-bold opacity-90">Media</h2>

      </div>
      {/* Upload Box */}
      <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-6 text-center  hover:border-blue-500 transition">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-10 w-10 text-gray-400 mb-2"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
            <Image/>
        </svg>
        <p className="text-sm text-gray-500">
          Drag and drop images or videos, or click to browse
        </p>
        <button className="mt-3 px-4 py-2  hover:bg-gray-100 transition rounded-md text-sm font-medium border cursor-pointer">
          Choose Files
        </button>
      </div>
    </div>
  );
};

export default MediaUpload;
