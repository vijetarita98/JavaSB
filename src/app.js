import express from "express"; // The framework we use to build the server
import cookieParser from "cookie-parser"; // Lets us read cookies sent by the browser
import cors from "cors"; // Controls which websites may call our backend

const app = express(); // Create our Express application

// app.use(...) adds "middleware": code that runs on a request BEFORE it reaches the controller.
// Middleware runs from top to bottom, so the order matters.

app.use(cors({ // Set the CORS rules
  origin: process.env.CORS_ORIGIN, // The frontend address that is allowed (from .env)
  credentials: true, // Allow cookies to be sent with requests
})); 

app.use(express.json({limit: "16kb"})); // Read JSON data into req.body; reject anything over 16kb

// Earlier, a separate package called body-parser was used for this. Now Express has it built in.
// express.json() does not handle files. multer se files upload hoti hain (see multer.middleware.js).

// Read HTML form data into req.body. "extended: true" allows nested objects.
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(express.static("public")); // Serve files in the "public" folder directly to the browser
// ⚠️ BUG: this passes the express library itself as middleware. It never calls next(),
// so requests get stuck here and never reach the routes below. Fix: delete this line.
// app.use(express)
app.use(cookieParser()) // Read cookies into req.cookies

// routes import
import userRouter from './routes/user.routes.js' // All the user-related routes


// routes declaration
// Any URL starting with "/users" is passed to userRouter.
// Example: "/users" + "/register" = POST /users/register
app.use("/users",userRouter)

// Common professional style, with an API version in the URL:
// app.use("/api/v1/users",userRouter)// or just users


export{app}; // Share the app so index.js can start it

/*
 * QUICK SUMMARY
 * - Creates the Express app, adds middleware, and connects the routes.
 * - It does NOT start the server; index.js does that.
 * - Request path: cors -> json -> urlencoded -> static -> cookies -> routes
 */
