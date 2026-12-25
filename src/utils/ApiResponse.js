// A template (class) for successful replies
class ApiResponse{
  // Runs when we write: new ApiResponse(200, user, "User created")
  constructor(statusCode,data,message = "Sucess"){ // Typo: should be "Success"
    this.statusCode = statusCode // HTTP code, such as 200 (OK) or 201 (created)
    this.data = data // The actual data we send back
    this.message = message // A short text for the user
    // true if the code is below 400, because 400 and above mean errors
    this.sucess = statusCode<400 // Typo: should be "success", to match ApiError
  }
}
// ⚠️ BUG: there is no export, so no other file can use this class. Fix: add  export { ApiResponse }

/*
 * QUICK SUMMARY
 * - Gives every successful reply the same shape: statusCode, data, message, sucess.
 * - ApiError is for failures; ApiResponse is for successes.
 * - Not used anywhere yet.
 */
