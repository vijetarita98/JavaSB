// "extends Error" = ApiError has everything a normal JavaScript Error has, plus our own fields
class ApiError extends Error {
    // constructor runs when we write: new ApiError(404, "User not found")
    constructor(
        statusCode, // HTTP code, such as 400 (bad request) or 404 (not found)
        message = "Something went wrong", // Default text if no message is given
        errors = [], // Optional list of detailed errors
        stack = "" // Optional stack trace (shows where the error happened)
    ) {
        super(message) // Call the parent Error constructor; needed before using "this"

        this.statusCode = statusCode // Save the HTTP code on this object
        this.data = null // An error has no data to return
        this.success = false // An error is never a success
        this.errors = errors // Save the detailed errors

        if (stack) { // If a stack trace was given...
            this.stack = stack // ...use it
        } else { // Otherwise...
            Error.captureStackTrace(this, this.constructor) // ...let Node.js create one
        }
    }
}
// ⚠️ BUG: there is no export, so no other file can use this class. Fix: add  export { ApiError }

/*
 * QUICK SUMMARY
 * - Gives every error in our API the same shape.
 * - Example: throw new ApiError(400, "Email is required")
 * - Not used anywhere yet.
 */
