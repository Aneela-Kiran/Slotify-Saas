
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/user.js';

//Register User

export const RegisterUser=async(req,res)=>{
    try {
    const { name, email, password } = req.body;

    // check user already exists
    const userExist = await User.findOne({ email });
    if (userExist) return res.status(400).json({ msg: "User already exists" });

    // hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // create new user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    // create JWT token
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({ msg: "User registered successfully", token, user });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }

};

// LOGIN CONTROLLER
export const LoginUser = async(req,res)=>{
    try {
    const { email, password } = req.body;

    // check user exists
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: "Invalid credentials" });

    // compare passwords
    const isMatch = bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });

    // generate token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({ msg: "Login successful", token, user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

//GOOGLE LOGIN CALLBACK CONTROLLER

export const GoogleLoginCallback=async(req,res)=>{
    const token = jwt.sign({ id: req.user._id }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });

  res.redirect(
    `http://localhost:3000/dashboard?token=${token}&id=${req.user._id}`
  );
}

