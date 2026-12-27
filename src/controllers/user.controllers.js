import {asyncHandler} from "../utils/asyncHandler.js";

// Our helper that catches errors in async functions
// What is a higher order function in JavaScript?
// A function that takes another function as input, or returns a function. asyncHandler does both.
import {User} from   '../models/user.model.js'
// req = the request (what the user sent), res = the response (what we send back)
import {ApiError} from "../utils/ApiError.js"

import {uploadOnCloudinary} from "../utils/cloudinary.js"

import { ApiResponse } from "../utils/ApiResponse.js"; 
const registerUser = asyncHandler(async(req,res)=>{
    // status(200) means "success"; .json() sends an object back as JSON
    res.status(200).json({
      message: "ok" // A test reply for now; no user is saved yet
    })
  // check if user already exists usernameemail /validatton not empty.
  //check if user already exists,username,email,
  // 
    //upload them to cloudinary
//create user object-create entry in db 
// remove password and refreshtoken field from response
//check user for creation
//return response
const {fullnmae,email,usernamme,password} =req.body
console.log("email:",email);

// if((fullName) === ""){
//   throw new ApiError(400,"fullname is required")
//}
if(
  [fullnmae,email,usernamme,password].some((field)=>
  field ?. trim() === "")
  )
{
  throw new ApiError(400,"All fields are required")
} 

  const existedUser = User.findOne({
    $or :[{usernmae},{email}]
  })
  if(existedUser){
    throw new ApiError(409,"User with email or username already exist ")
  }

  const avatarLocalPath = req.files?.avatar[0]?.path;
  const coverImageLocalPath = req.files?.coverImage[0]?.path;

  if(!avatarLocalPath){
    throw new ApiError(400,"Avataar file is required")
  }
  const coverImage = await  uploadOnCloudinary(coverImageLocalPath),

  if(!avtar){
  throw new ApiError(400,"Avtaar file is required") 
  }
  const user = await User.create({
    fullnmae,
    avatar : avatar.url,
    coverImage: coverImage?.url || "",
    email,
    password,
    username: username.toLowerCase()
  })
  const createdUser = await User.findById(user._id).select(
    "-password -refreshToken"
  )
  if(!createdUser){
    throw new ApiError(500,"Something wnet wrong while registering the user")
  }

    return res.status(201).json(
         new APirResponse(200,createdUser,"User registered sucessfully") 
    )
}) 


export {registerUser} // Named export: import it with { }

/*
 * QUICK SUMMARY
 * - A controller holds the logic that runs when a route is called.
 * - registerUser is a placeholder: it only replies { "message": "ok" }.
 * - Later it will: check the input -> upload the avatar -> save the user -> reply.
 * - Used by: src/routes/user.routes.js
 */
