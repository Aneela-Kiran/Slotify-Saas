
import express from 'express';
import passport from 'passport';
import {RegisterUser , LoginUser ,GoogleLoginCallback} from '../controllers/authController.js';
import "../config/passport.js"; // Ensure passport config is loaded

 const router = express.Router();

// Register Route

router.post("/register" , RegisterUser)

//Login Route

router.post("/login", LoginUser)

// Start Google login
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

// Google OAuth callback
router.get(
  "/google/callback",
  passport.authenticate("google", { 
    failureRedirect: "/login",
    session: false,
   }),
  GoogleLoginCallback  
);


 export default router;