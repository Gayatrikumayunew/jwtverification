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
//verifying token is generatedb by server

export async function getme(req,res){
    const token=req.headers.authorization?.split(" ")[1];
    if(!token){
        return res.status(401).json({
            message:"token not provided"
        })

    }

    // problem if user test1 founf the token of test user then server will data of test user to test1 user which is a problem to solve this we will use
    //acess token and refresh token working
    const decode=jwt.verify(token, config.JWT_SECRET)
    // console.log(decode);
    const user=await userModel.findById(decode.id)
    res.status(200).json({
        message:"user fetched successfully",
        user:{
            username:user.username,
            email:user.email,
        }
    })
}

//eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZiMTU1Y2FlMGVhNDEyMzcxYTE0OGM2MiIsImlhdCI6MTc5NjU2MjA5NCwiZXhwIjoxNzk2NTcyODk0fQ.u9k6CVN4DEWnkqWUd2zoWMK0hD6tdEShxcmkW_-0GwA