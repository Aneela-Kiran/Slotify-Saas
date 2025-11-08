import mongoose from "mongoose";


const postSchema = new mongoose.Schema(
    {
    text:{type: String , required:true},
    mediaUrl :[String],
    hashtags: [String],
    scheduledTime: { type: Date },
    platforms: { type: String, enum: ["facebook", "instagram", "twitter", "linkedin"], default: "facebook" },
    status: { type: String, enum: ["draft", "upcoming", "published"], default: "draft" },
    },
    { timestamps: true }

    );

    const Post = mongoose.model("Post", postSchema);

    export default Post;