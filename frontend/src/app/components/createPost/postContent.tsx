"use client"
import { useState } from "react";
import { Sparkles , Hash} from 'lucide-react'

interface postContentProb{
  postContent:string,
  setPostContent:React.Dispatch<React.SetStateAction<string>>;
}

const PostContent:React.FC<postContentProb> = ({postContent,setPostContent}) => {

  return (
        <div className="bg-white rounded-2xl shadow-sm border p-6 flex flex-col gap-4 w-full mt-5">
          <h1 className="text-xl font-bold  text-gray-800">Post Content</h1>
          <div className="flex flex-col gap-2">
            <label htmlFor="post content" className="text-sm text-gray-600">
              Write your post
            </label>
            <textarea
              id="post-content"
              placeholder="What's on your mind? Share your thoughts..."
              value={postContent}
              onChange={(e) => setPostContent(e.target.value)}
              className="w-full h-40 resize-none rounded-lg border border-gray-300 focus:ring-1 focus:ring-blue-900  focus:outline-none p-3 text-sm"
            ></textarea>
            <div className="flex justify-between items-center gap-2">
                <p className="text-xs text-gray-500">
                  0 characters
                </p>
                <p className="text-xs text-gray-500 ">Optimal: 100–150 <span className="hidden sm:inline">characters</span></p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row gap-3 my-3">
            <button className="flex items-center justify-center gap-2 px-4 py-2  hover:bg-gray-100 transition rounded-md text-sm font-medium border">
              <Sparkles className="text-purple-400 size-5"/>
              Generate with AI
            </button>
            <button className="flex items-center justify-center gap-2 px-4 py-2 hover:bg-gray-100 transition rounded-md text-sm font-medium border">
              <Hash className="text-purple-400 size-5"/>
              Suggest Hashtags
            </button>
          </div>
    </div>
  );
};

export default PostContent;
