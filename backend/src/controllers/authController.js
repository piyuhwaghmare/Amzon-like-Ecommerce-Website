import User from '../models/User.js';
import { genToken, genToken1 } from '../config/token.js';
import validator from 'validator';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv'
dotenv.config()

export const registration = async (req, res) => {
    try {
       const {name, email, password} = req.body;
       const existUser = await User.findOne({email});
       if(existUser) {
        return res.status(400).json({message: "User already exists"});
       }

       if(!validator.isEmail(email)) {
          return res.status(400).json({message: "Invalid email"});
       }

       if(password.length < 6) {
        return res.status(400).json({message: "Password must be at least 6 characters"});
       }

       let hashPassword = await bcrypt.hash(password, 10);

       const user = await User.create({
        name,
        email,
        password: hashPassword
       });

       let token = await genToken(user._id);

       res.cookie("token", token, {
        httpOnly: true,
        secure: false,
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000
       });

       res.status(201).json(user);

    } catch(error) {
      console.log("SignUp error");
      return res.status(500).json({message: `Register Error ${error}`});
    }
}

export const Login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({email});
        if(!user) {
            return res.status(404).json({message: "User not found"});
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch) {
            return res.status(400).json({message: "Invalid credentials"});
        }
        let token = await genToken(user._id);
        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });
        res.status(201).json(user);
    }
    catch (error) {
        console.log("Login error");
        return res.status(500).json({message: `Login Error ${error}`});
    }
}

export const Logout = async (req, res) => {
    try {
        res.clearCookie("token");
        return res.status(200).json({message: "Logged out successfully"});
    }
    catch (error) {
        console.log("Logout error");
        return res.status(500).json({message: `Logout Error ${error}`});
    }
}

export const googleLogin = async (req, res) => {
    try {
        const { email, name } = req.body;
        let user = await User.findOne({email});
        if(!user) {
           user = await User.create({
            name,
            email
           });
        }
        
        let token = await genToken(user._id);
        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });
        res.status(200).json(user);
    }
    catch (error) {
        console.log("Google Login error");
        return res.status(500).json({message: `Google Login Error ${error}`});
    }
}

export const adminLogin = async (req, res) => {
    try {
       const { email, password } = req.body;

       if(email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
        let token = await genToken1(email)
        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: 'strict',
            maxAge: 1 * 24 * 60 * 60 * 1000
        });
        res.status(200).json(token);
       }
       return res.status(400).json({message:"Invalid credentials"})
    }
    catch (error) {
     console.log("admin login error")
     return res.status(500).json({message: `adminLogin error ${error}`})
    }
}
        