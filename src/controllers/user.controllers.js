import {asyncHandler} from "../utils/asyncHandler.js"; // Our helper that catches errors in async functions
// What is a higher order function in JavaScript?
// A function that takes another function as input, or returns a function. asyncHandler does both.

// req = the request (what the user sent), res = the response (what we send back)
const registerUser = asyncHandler(async(req,res)=>{
    // status(200) means "success"; .json() sends an object back as JSON
    res.status(200).json({
      message: "ok" // A test reply for now; no user is saved yet
    })
    
})
export {registerUser} // Named export: import it with { }

/*
 * QUICK SUMMARY
 * - A controller holds the logic that runs when a route is called.
 * - registerUser is a placeholder: it only replies { "message": "ok" }.
 * - Later it will: check the input -> upload the avatar -> save the user -> reply.
 * - Used by: src/routes/user.routes.js
 */
