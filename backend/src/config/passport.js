import dotenv from 'dotenv';
import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import  User from "../models/user.js";
dotenv.config({ path: "./.env" });

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: "/api/auth/google/callback",
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const email = profile.emails[0].value;
        let user = await User.findOne({ email });

        if (user) {
          // If user exists but has no Google ID, link it
          if (!user.googleId) {
            user.googleId = profile.id;
            user.avatar = profile.photos[0].value;
            await user.save();
          }
        } else {
          // Create new user with Google account
          user = await User.create({
            name: profile.displayName,
            email,
            googleId: profile.id,
            avatar: profile.photos[0].value,
            password: "", // not needed for Google users
          });
        }

        return done(null, user);
      } catch (err) {
        return done(err, null);
      }
    }
  )
);



