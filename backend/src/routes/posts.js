import express from "express";
import upload from "../middleware/upload.js";
import { createPost ,getAllPosts ,getSinglePost ,updatePost ,deletePost} from "../controllers/postController.js";

const router = express.Router();

// Create a new post

router.post("/create" , upload.array("media",5),createPost)

// Get all posts

router.get("/", getAllPosts);

// Get Single post

router.get("/:id", getSinglePost);


//update a post

router.put("/:id", upload.array("media",5),updatePost);

// Delete a post
router.delete("/:id",deletePost)

export default router;

