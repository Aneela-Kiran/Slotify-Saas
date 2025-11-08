import post from "../models/post.js";



// Create a new post
export const createPost = async(req,res)=>{

    const {text, hashtags, scheduledTime, platforms, status}=req.body;

    // if (!scheduledTime || !platforms || platforms.length === 0) {
    //   return res.status(400).json({ msg: "Scheduled time and platforms are required" });
    // }

    const mediaUrls = req.files?req.files.map((file) => file.path):[];

    try{
        const newPost= await post.create({
            text,
            mediaUrl:mediaUrls,
            hashtags:hashtags ? hashtags.split(",").map(tag => tag.trim()) : [],
            scheduledTime,
            platforms,
            status,
        });
        res.status(201).json({success:true ,post:newPost})
    
        }catch(error){
        res.status(500).json({success:false , message:"Server Error", error:error.message})
        }

}


//Get All post 

export const getAllPosts = async(req,res)=>{

    const {filter} = req.query;
    const query = filter ? {status:filter}:{};

    try{
        const posts = await post.find(query).sort({ createdAt: -1 });
        res.json({success:true, posts});
    }catch(error){
        res.status(500).json({success:false , message:error.message})
    }

}

//Get Single post

export const getSinglePost = async(req,res)=>{
    try{
        const postItem = await post.findById(req.params.id);
        if(!postItem) return res.status(404).json({message:"Post not found"});
        res.json({success:true, post:postItem});
    }catch(error){
        res.status(500).json({success:false , message:error.message})
    }   

}

//update a post

export const updatePost = async(req,res)=>{
    const { text, hashtags, scheduledTime, platform, status } = req.body;   
    const mediaUrls = req.files.map((file) => file.path);
    try {
        const updatedPost = await post.findByIdAndUpdate(
            req.params.id,
            {
                text,
                mediaUrl: mediaUrls,
                hashtags: hashtags ? hashtags.split(",").map(tag => tag.trim()) : [],
                scheduledTime,
                platform,
                status,
            },
            { new: true }
        );

        if (!updatedPost) {
            return res.status(404).json({ success: false, message: "Post not found" });
        }
        res.json({ success: true, post: updatedPost });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server Error", error: error.message });
    }
}

// Delete a post

export const deletePost = async(req,res)=>{

    try{
        const deletepost = await post.findByIdAndDelete(req.params.id);
        res.json({success:true , message:"Post deleted successfully"})
    }catch(error){
         res.status(500).json({success:false , message:"Server Error", error:error.message})
    }
}
