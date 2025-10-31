import User from "../models/userModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Resume from "../models/resume.js";

const generateToken=(userId)=>{
    const token=jwt.sign({userId},process.env.jwt_key,{expiresIn:'7d'});
    return token;
}

export const registerUser=async (req,res)=>{
    try {
        const {name,email,password}=req.body;

        if(!name||!email||!password)
        {
            return res.status(400).json({message:'Missing required fields'});
        }

        const user=await User.findOne({email})
        if(user)
        {
            return res.status(400).json({message:'User already exists'})
        }

        const hashPassword=await bcrypt.hash(password,10);

        const newUser=await User.create({
            name,email,password:hashPassword
        })

        const token=generateToken(newUser._id)
        newUser.password=undefined;

        return res.status(200).json({message:'User created successfully', token, user:newUser})

    } catch (error) {
        return res.status(400).json({message:error.message})
    }
}

//controller for user login

export const loginUser=async (req,res)=>{
    try {
        const {email,password}=req.body;

        if(!email||!password)
        {
            return res.status(400).json({message:'Missing required fields'});
        }

        const user=await User.findOne({email})
        if(!user)
        {
            return res.status(400).json({message:'Invalid email or password'})
        }

        if(!user.comparePassword(password))
        {
            return res.status(400).json({message:'Invalid email or password'})
        }

        const token=generateToken(User._id)
        user.password=undefined;

        return res.status(200).json({message:'Login successfull', token, user:user})

    } catch (error) {
        return res.status(400).json({message:error.message})
    }
}

//controller for getting user by id

export const getUserById=async (req,res)=>{
    try {
        const userId=req.body;

        const user=await User.findById(userId)
        if(!user)
        {
            return res.status(400).json({message:'User not found'})
        }

        user.password=undefined;

        return res.status(200).json({user})

    } catch (error) {
        return res.status(400).json({message:error.message})
    }
}



