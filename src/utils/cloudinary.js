import {v2 as cloudinary} from "cloudinary" // Cloudinary stores images and videos online
// "v2 as cloudinary": the package calls it v2, so we give it a clearer name
import fs from "fs"
// fs means file system. It is built into Node.js, so no install is needed.
// It can read, write and delete files, change file permissions, etc.
// Here we use it to delete a temporary file.

// Log in to our Cloudinary account with the keys from .env (never write secrets in code)
 cloudinary.config({ 
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME, // Your account's cloud name
        api_key: process.env.CLOUDINARY_API_KEY, // Works like a username
        api_secret:process.env.CLOUDINARY_API_SECRET  // Works like a password. Click 'View API Keys' in Cloudinary to copy it
    });

// localFilePath = where the file is on our server, e.g. "./public/temp/photo.png"
const uploadOnCloudinary = async(localFilePath)=>{
  try{
    if(!localFilePath) return null // No file given, so stop here
    // await coz file upload hone me time lagega (uploading takes time)
    // Upload the file to Cloudinary
    const response = await cloudinary.uploader.upload(localFilePath,{
    resource_type: "auto" // Detect the type (image, video...) automatically
  })
  // The file has been uploaded; response.url is its online address
  console.log("file is uplaoded on cloudinary",response.url)
  // Note: after a successful upload, the local copy is NOT deleted yet
  return response // Give all the upload details back to the caller
  // ismese hum url nikal skte hai 
}
  catch(error){ // Runs if the upload failed
    fs.unlinkSync(localFilePath)//remove the locally saved temporary file as the upload operation got failed
    return null; // null tells the caller that the upload failed
  }
}  
export {uploadOnCloudinary} // Share it with other files

/*
 * QUICK SUMMARY
 * - Uploads a file from our server to Cloudinary.
 * - Success: returns the details (including the URL). Failure: deletes the local file, returns null.
 * - Plan: user -> multer saves to public/temp -> Cloudinary -> save the URL in MongoDB.
 * - Not used anywhere yet.
 */
