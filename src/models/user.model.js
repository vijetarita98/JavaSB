import mongoose ,{Schema} from "mongoose" // mongoose talks to MongoDB; Schema describes how data looks
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt" // Turns passwords into unreadable text (hashing)
// ⚠️ BUG: jwt is used below but never imported. Fix: import jwt from "jsonwebtoken"

// ⚠️ BUG: the name here is "UserSchema", but the code below uses "userSchema".
// JavaScript cares about capital letters, so this file crashes. Fix: rename this to userSchema.
const userSchema = new Schema ({
  usernamme: { // Typo: should be "username"
    type: String, // Must be text
    required: true, // Cannot be empty
    unique: true, // No two users can have the same value
    lowercase : true, // Changed to small letters before saving
    trim: true, // Removes spaces at the start and end
    index: true // Makes searching by this field faster in the database
  },
  email: {
    type: String, // Must be text
    required: true, // Cannot be empty
    unique: true, // One account per email
    lowercase : true, // Saved in small letters
    trim: true // Removes extra spaces
  },
  fullnmae:{ // Typo: should be "fullname"
    type: String, // Must be text
    required: true, // Cannot be empty
    unique: true, // Think again: two real people can have the same name, so remove this
    index: true, // Faster searching
    trim: true // Removes extra spaces
  },
  avatar:{ // Profile picture
    type: String, // We save the Cloudinary URL, not the image (Cloudinary is storage, like AWS S3)
    required: true, // Every user needs one
  },
  coverImage: { // Banner image; optional because there is no "required"
    type: String // Also a URL
  },
  watchHistory:[ // [ ] means a list: the videos this user watched
    {
      type: Schema.Types.ObjectId, // The unique id of another document in MongoDB
      ref: "Vid" // ⚠️ BUG: the model is named "Video", so this must be "Video"
    }// yeh toh ratlooo (remember this pattern: ObjectId + ref links two collections)
  ],
  password:{
    type: String, // Will hold the hashed password, never the real one
    required: [true,'Password is required'] // [rule, custom error message]. Yes, you can give your own message
  },
  refreshToken: { // Long-life token that keeps a user logged in
    type: String
  },
},
{
  timestamps: true // Adds createdAt and updatedAt automatically
})

// pre("save") = run this function just BEFORE a user is saved.
// We use "function", not an arrow function, because we need "this" (the user being saved).
// ⚠️ BUG: Mongoose 9 (used here) no longer gives us "next", so calling next() crashes.
// Fix: remove "next" everywhere here, and use a plain "return;" to stop early.
userSchema.pre("save",async function(next) {
  if(!this.isModified("password")) return next(); // Password not changed? Then don't hash it again
  // In older Mongoose versions, next() meant "my work is done, continue"
  // 10 = salt rounds: a higher number is slower but harder to crack
  // ⚠️ BUG: bcrypt.hash() takes time, so it needs "await": await bcrypt.hash(this.password,10)
  this.password  = await bcrypt.hash(this.password,10)
  next() // Continue to saving (see the bug note above)
})

// .methods adds our own function to every user. This one is used at login.
userSchema.methods.isPasswordCorrect = async function(password){
  return await
    bcrypt.compare(password,this.password) // (what the user typed, the saved hash)
// Gives true or false
    // Why is this.password the encrypted one? "this" is the user from the database,
    // and we hashed the password before saving it.
}
// Creates a short-life token that proves the user is logged in
userSchema.methods.generateAccessToken = function(){
  // jwt.sign(payload, secret, options) creates the token
  return  jwt.sign({
     _id: this._id, // The id MongoDB gave this user
     email: this.email, // The user's email
     usernamme: this.usernamme, // The user's username
     fullnmae: this.fullnmae // The user's full name
// yeh humne payload diya hai (payload = the data stored inside the token)
    // Anyone can read a payload, so never put a password in it
  },
  process.env.ACCESS_TOKEN_SECRET,{ // Secret key that signs the token, so nobody can fake it
    expiresIn: process.env.ACCESS_TOKEN_EXPIRY // How long it works, e.g. "1d". ⚠️ Spelled ACESS_TOKEN_EXPIRY in .env
  }
)
}
// Creates a long-life token, used to get a new access token without logging in again
userSchema.methods.generateRefreshToken = function(){
  return  jwt.sign({
     _id: this._id, // Usually a refresh token holds only the _id
     email: this.email, // Same data as above
     usernamme: this.usernamme, // Same data as above
     fullnmae: this.fullnmae // Same data as above
// This is the payload again
  },
  process.env.REFRESH_TOKEN_SECRET,{ // A different secret from the access token
    expiresIn: process.env.REFRESH_TOKEN_EXPIRY // Longer time, e.g. "10d"
  }
)
}

// Create the "User" model. MongoDB will name the collection "users" (small letters, plural).
export const User = mongoose.model("User",userSchema)

// Is a bearer token a JWT? Not always. "Bearer" means whoever holds (bears) the token gets access.
// JWT is a token format. Here, our JWT will be used as a bearer token.

/*
 * QUICK SUMMARY
 * - Describes what a user looks like in the database.
 * - Plan: hash the password before saving, check it at login, and create login tokens.
 * - This file crashes when imported until the ⚠️ BUG notes are fixed.
 * - Not used anywhere yet, which is why the app still starts.
 */
