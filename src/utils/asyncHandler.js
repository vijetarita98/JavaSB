//import { registerUser } from "../controllers/user.controllers.js";

// asyncHandler receives a function (requestHandler), for example our controller
const asyncHandler = (requestHandler)=>{
  // It returns a NEW function, which Express calls for each request
  return (req,res,next)=>{
  // Run the controller. If its promise fails, .catch() passes the error to Express using next(err)
  Promise.resolve(requestHandler(req,res,next)).catch((err) => next(err));
  // Promise.reject()
};
   
};

export {asyncHandler}; // Share it with the controllers

// Second way to write the same idea, using try/catch.
// Difference: this one sends the error response itself instead of calling next(err).
// const asyncHandler = (func)=> async (req,res,next)=> {
//   try{
//     await func(req,res,next)
//   }
//   catch(error){
//     res.status(error.code || 500).json({
//       sucess: false,
//       message: error.message
//   })
// }
// }

/*
 * QUICK SUMMARY
 * - Wraps a controller so we don't write try/catch in every one.
 * - Errors go to next(err), and Express sends an error response.
 * - Good to know: Express 5 (used here) already does this for async functions,
 *   but the pattern is very common, so it is worth learning.
 */
