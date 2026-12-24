import mongoose from "mongoose";
import {DB_Name} from "../constants.js"
const connectDB = async () => {
  try{
  const connectionInstance =  await mongoose.connect(`${process.env.MONGODB_URL}/${DB_Name}`)
  console.log(`\nMongoDB connected: ${connectionInstance.connection.host}\n`);
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    process.exit(1); // Exit the process with an error code
  }
}

export default connectDB;
