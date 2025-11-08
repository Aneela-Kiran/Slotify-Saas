
import dotenv from "dotenv";
dotenv.config({ path: "../.env" });
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import "./config/passport.js";
import authRouter  from "./routes/auth.js";
import postRouter from "./routes/posts.js";




const app = express();
app.use(express.json());
app.use(cors());



// MongoDB Connection

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log(" MongoDB Error:", err));

// Test Route
app.get("/", (req, res) => {
  res.send("API is running...");
});

//authRoute
app.use("/api/auth",authRouter)
app.use("/api/posts",postRouter)



const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
