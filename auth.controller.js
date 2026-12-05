import userModel from "./user.model.js";
import crypto from "crypto";
import jwt from "jsonwebtoken"
import config from "./config.js";
export async function register(req,res) {
    const {username,email,password}=req.body;
    const isAlreadyRegistered=await userModel.findOne({
        $or:[
            {username},
            {email}
        ]
    })
    if(isAlreadyRegistered){
        res.status(409).json({
message:"Username or email alredy exist"
        })
    }
    const hashedpass=crypto.createHash("sha256").update(password).digest("hex")
    const newUser=new userModel({
        username,
        email,
        password:hashedpass
    })
    await newUser.save();
    const token =jwt.sign({
        id:newUser._id

    },config.JWT_SECRET,{
        expiresIn:"3h"
    })
    res.status(201).json({
        message:"User created successfully",
        newUser:{
            username,email
        },
        token
    })
}