import mongoose ,{Schema} from "mongoose"
import bcrypt from "bcrypt"
const UserSchema = new Schema ({
  usernamme: {
    type: String,
    required: true,
    unique: true,
    lowercase : true,
    trim: true,
    index: true // optimizez good in db
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase : true,
    trim: true
  },
  fullnmae:{
    type: String,
    required: true,
    unique: true,
    index: true,
    trim: true
  },
  avatar:{
    type: String,
    // coludinary ka url hai like aws,
    required: true,
  },
  coverImage: {
    type: String
  },
  watchHistory:[
    {
      type: Schema.Types.ObjectId,
      ref: "Vid"
    }// yeh toh ratlooo
  ],
  password:{
    type: String,
    required: [true,'Password is required'] // custom erro message bhi de skate ho ?. 
  },
  refreshToken: {
    type: String
  },
},
{
  timestamps: true
})

userSchema.pre("save",async function(next) {
  if(!this.isModified("password")) return next();
  // save ka baad callback likha hua hai // kaam hone ke baad next ko call krna padta hai pass 
  this.password  = bcrypt.hash(this.password,10)
  next()
})

userSchema.methods.isPasswordCorrect = async function(password){
  return await
    bcrypt.compare(password,this.password) 
// return true or false;;
    // why encryted password is this.password
}
userSchema.methods.generateAccessToken = function(){
  return  jwt.sign({
     _id: this._id,
     email: this.email,
     usernamme: this.usernamme,
     fullnmae: this.fullnmae
// yeh humne payload diya hai 
    // sign methd
  },
  process.env.ACCESS_TOKEN_SECRET,{
    expiresIn: process.env.ACCESS_TOKEN_EXPIRY
  }
)
}
userSchema.methods.generateRefreshToken = function(){
  return  jwt.sign({
     _id: this._id,
     email: this.email,
     usernamme: this.usernamme,
     fullnmae: this.fullnmae
// yeh humne payload diya hai 
    // sign methd
  },
  process.env.REFRESH_TOKEN_SECRET,{
    expiresIn: process.env.REFRESH_TOKEN_EXPIRY
  }
)
}

export const User = mongoose.model("User",userSchema)

// bearer token is jwt?




