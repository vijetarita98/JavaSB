// ⚠️ BUG: "mongose" is a typo, so this file crashes when imported. Fix: "mongoose"
import mongoose , {Schema} from "mongose";
// Plugin that splits big results into pages (page 1, page 2...)
import mongooseAggregatePaginate from 
"mongoose-aggregate-paginate-v2"
// ⚠️ BUG: named "VideoSchema" here but "videoSchema" below. Fix: rename this to videoSchema.
const VideoSchema = new Schema(
  {
    videoFile: {
      type: String,// cloudinary url
      required : true // Cannot be empty
    },
    thumbnail: { // The small preview picture
      type: String,// cloudinary url
      required : true // Cannot be empty
    },
    title:{
      type: String, // Must be text
      required : true // Cannot be empty
    },
    description:{
      type: String, // Must be text
      required: true // Cannot be empty
    },
    duration:{ // Video length; Cloudinary can give us this after the upload
      type: Number, // Must be a number (seconds)
      required: true // Cannot be empty
    },
    views:{
      type: Number, // Must be a number
      default: 0 // A new video starts with 0 views
    },
    isPublished:{ // Can other people see the video?
      type: Boolean, // true or false
      default: true // Public unless we say otherwise
    },
    owner: { // The user who uploaded it
      type: Schema.Types.ObjectId, // Stores that user's id
      ref: "User" // The id belongs to the "User" model
    } 

  },{
    timestamps: true // Adds createdAt and updatedAt automatically
  }
)
// Add the pagination plugin to the schema
// ⚠️ BUG: spelling differs from the import above. Fix: mongooseAggregatePaginate
videoSchema.plugin(mongooseAgrregatePaginate)

// Create the "Video" model. MongoDB will name the collection "videos".
export const Video  = mongoose.model("Video",videoSchema)

/*
 * QUICK SUMMARY
 * - Describes what a video looks like in the database.
 * - The files live on Cloudinary; MongoDB stores only their URLs and details.
 * - "owner" links each video to a user.
 * - This file crashes when imported until the ⚠️ BUG notes are fixed. Not used anywhere yet.
 */
