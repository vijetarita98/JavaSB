import multer from "multer"; // Middleware that handles file uploads
// ⚠️ BUG: "require" does not work here because package.json has "type": "module".
// This file crashes when imported. crypto is not used yet, so the fix is to delete this line
// (or write: import crypto from "crypto").
// const crypto = require('crypto')

// diskStorage = save uploaded files on our server's disk
const storage = multer.diskStorage({
  // destination: which folder to save in
  destination: function (req, file, cb) {
    cb(null, "./public/temp") // cb(error, value): null means "no error"
  },
  // filename: what to call the saved file
  filename: function (req, file, cb) {
    // cb bas ek callback hai, and multer gives us the file details in "file"
    // Unused idea: make a random name with crypto
    // crypto.randomBytes(16, function (err, raw) {
      // if (err) return cb(err)
      // Keep the user's file name. Note: two files with the same name overwrite each other.
      cb(null, file.originalname)
    }

})


// const upload = multer({ storage: storage })

//above code is taken from readme file of multer 

// Create the upload middleware. Typo: "uplaod" should be "upload"
export const upload = multer({
  storage, // Short for storage: storage
})

/*
 * QUICK SUMMARY
 * - Receives uploaded files and saves them in public/temp for a short time.
 * - Later use in a route: uplaod.single("avatar") placed before the controller.
 * - Not used anywhere yet, which is why its bug does not stop the app.
 */
