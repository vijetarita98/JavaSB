// Older way of loading .env, using "require" (CommonJS style):
// require('dotenv').config({path: './.env'});
import dotenv from "dotenv"; // Reads the .env file and puts its values in process.env
// import mongoose from "mongoose";
// import { DB_Name } from "./constants.js";
import connectDB from "./db/index.js"; // Our function that connects to MongoDB
import { app } from "./app.js"; // The Express app, set up in app.js

// Load the secret values from .env.
// Note: imports always run BEFORE this line. It still works because the "dev" script
// in package.json also loads dotenv first, using "-r dotenv/config".
dotenv.config({
    path: './.env' // Where the .env file is (the project's main folder)
});

connectDB() // Step 1: connect to the database
// async methods return promises, so we use .then() to wait for the connection to be established before starting the server.
.then(() => { // Step 2: runs only after the database is connected
    // Start listening for requests. "|| 8000" means: use 8000 if PORT is not set in .env
    app.listen(process.env.PORT || 8000, () => {
        console.log(`Server is running on port : ${process.env.PORT || 8000}`); // Runs once the server is ready
    });
})
.catch((error) => { // Runs if something above failed
    console.error("Error connecting to MongoDB:", error); // Show the error
    process.exit(1); // Exit the process with an error code
});


// middleware.. // app.use() config or middlewares
// cross origin resource sharing (CORS)
// (Both of these are set up in app.js)


/*
// First approach (connecting DB directly inside index.js using an IIFE):
// IIFE = Immediately Invoked Function Expression: a function that runs as soon as it is defined.
// We don't use it, because separate files (db/index.js, app.js) are easier to read.
import express from "express";
const app = express();

;(async () => {
    try {
        await mongoose.connect(`${process.env.MONGODB_URL}/${DB_Name}`);
        app.on("error", (err) => {
            console.log("Error connecting to MongoDB:", err);
        });

        app.listen(process.env.PORT, () => {
            console.log(`Server is running on port ${process.env.PORT}`);
        });
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
        throw error;
    }
})();
*/

/*
 * QUICK SUMMARY
 * - This is the starting point: "npm run dev" runs this file.
 * - Order: load .env -> connect to MongoDB -> start the server.
 * - The server starts only if the database connection works.
 */
