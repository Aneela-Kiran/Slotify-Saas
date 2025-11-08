
import mongoose from "mongoose";

// User Schema

const userSchema = new mongoose.Schema({
  name: { type: String},
  email: { type: String, required: true, unique: true },
  password: { type: String }, 
  googleId: { type: String }, 
  avatar: { type: String },

}, { timestamps: true });

// module.exports = mongoose.model("User", userSchema);

export default mongoose.model("User", userSchema);

