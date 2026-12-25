import mongoose from "mongoose"; // Library that lets Node.js talk to MongoDB
import {DB_Name} from "../constants.js" // Our database name ("videotube"); "../" means go up one folder

// "async" because connecting takes time (the database is on another computer)
const connectDB = async () => {
  try{ // Try this code; if anything fails, jump to "catch"
  // "await" pauses this function until MongoDB answers.
  // process.env.MONGODB_URL comes from the .env file. Final address = <MONGODB_URL>/videotube
  const connectionInstance =  await mongoose.connect(`${process.env.MONGODB_URL}/${DB_Name}`)
  // Print which database server (host) we connected to. "\n" means new line.
  console.log(`\nMongoDB connected: ${connectionInstance.connection.host}\n`);
  } catch (error) { // Runs only if the connection failed
    console.error("Error connecting to MongoDB:", error); // Show the reason in the terminal
    process.exit(1); // Exit the process with an error code (0 = success, 1 = failure)
  }
}

export default connectDB; // "default" export: import it without { }

/*
 * QUICK SUMMARY
 * - Exports one function, connectDB(), which connects the app to MongoDB.
 * - If it fails, the app stops, because it is not useful without a database.
 * - Used by: src/index.js
 */
