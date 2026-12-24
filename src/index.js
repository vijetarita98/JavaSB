//require('dotenv'.config({path: './.env'}));
import dotenv from "dotenv";
// import mongoose from "mongoose";
// import {DB_Name} from "./constants.js" 

dotenv.config({ path: './.env' });

import connectDB from "./db/index.js";

connectDB()
// aync methofs return promises so we can use await to wait for the connection to be established before proceeding with the rest of the code.
.then(()=>{
  app.listen(process.env.PORT || 8000, () =>  {
      console.log(` Server is running on port : ${process.env.PORT}`);
  });

})
.catch((error) => {
  console.error("Error connecting to MongoDB:", error);
  process.exit(1); // Exit the process with an error code
}






// middleware..//aap.use(()) config or middle vers
//cross origin resource sharing









// import express from "express";
// const app = express()     
// ;(async()=>{
//   try{
//     await  mongoose.connect('${process.env.MONGODB_URL}/${DB_Name}')
//     app.on("error", (err) => {
//       console.log("Error connecting to MongoDB:", err);
//     })
//     app.listen(process.env.PORT, () => {
//       console.log(`Server is running on port ${process.env.PORT}`);
//     });
//   }
//   catch(error){
//     console.error("Error connecting to MongoDB:", error);
//     throw error;
//   }
// })()
