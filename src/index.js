// require('dotenv').config({path: './.env'});
import dotenv from "dotenv";
// import mongoose from "mongoose";
// import { DB_Name } from "./constants.js";
import connectDB from "./db/index.js";
import { app } from "./app.js";

dotenv.config({
    path: './.env'
});

connectDB()
// async methods return promises, so we use .then() to wait for the connection to be established before starting the server.
.then(() => {
    app.listen(process.env.PORT || 8000, () => {
        console.log(`Server is running on port : ${process.env.PORT || 8000}`);
    });
})
.catch((error) => {
    console.error("Error connecting to MongoDB:", error);
    process.exit(1); // Exit the process with an error code
});


// middleware.. // app.use() config or middlewares
// cross origin resource sharing (CORS)


/*
// First approach (connecting DB directly inside index.js using an IIFE):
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
