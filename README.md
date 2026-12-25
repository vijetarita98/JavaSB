# JavaSB

A learning project: the backend of a YouTube-style video app, built with Node.js, Express and MongoDB. This file explains everything built so far, in simple words.

**MERN** = **M**ongoDB (database) + **E**xpress (server framework) + **R**eact (frontend) + **N**ode.js (runs JavaScript outside the browser). This project covers the M, E and N parts. There is no React frontend yet.

## Current status

| Part | Status |
|---|---|
| Express server and MongoDB connection | Written |
| `POST /users/register` | Placeholder that should reply `ok`, but hangs because of bug 1 |
| User and video models | Written, but crash when imported (bugs 2 to 9) |
| File upload (multer) | Written, but crashes when imported (bug 10); not connected to a route |
| Cloudinary upload helper | Written; not connected to a route |
| `ApiError` and `ApiResponse` | Written, but not exported (bug 11) |
| Login, logout, video routes | Not started |

See [Known bugs](#known-bugs) for the fixes.

## How to run it

You need Node.js, a MongoDB database (for example MongoDB Atlas), and a Cloudinary account for uploads later.

1. Install the packages:

   ```bash
   npm install
   ```

2. Create a file named `.env` in the main folder, using your own values:

   ```env
   PORT=8000
   CORS_ORIGIN=http://localhost:5173
   MONGODB_URL=mongodb+srv://<user>:<password>@<cluster-address>
   ACCESS_TOKEN_SECRET=<long-random-text>
   ACCESS_TOKEN_EXPIRY=1d
   REFRESH_TOKEN_SECRET=<different-long-random-text>
   REFRESH_TOKEN_EXPIRY=10d
   CLOUDINARY_CLOUD_NAME=<your-cloud-name>
   CLOUDINARY_API_KEY=<your-key>
   CLOUDINARY_API_SECRET=<your-secret>
   ```

   Do not put a `/` or a database name at the end of `MONGODB_URL`; the code adds `/videotube`. Never share this file or push it to GitHub. It is already listed in `.gitignore`.

3. Start the server:

   ```bash
   npm run dev
   ```

   You should see `MongoDB connected: ...` and then `Server is running on port : 8000`.

4. Test the route (after fixing bug 1):

   ```bash
   curl -X POST http://localhost:8000/users/register
   ```

   Expected reply: `{"message":"ok"}`. Opening the URL in a browser will not work, because browsers send GET and this route accepts POST. Postman also works.

## Folder structure

```text
JavaSB/
├── .env                     Secret values (not on GitHub)
├── package.json             Project details, packages and scripts
├── package-lock.json        Exact package versions (made by npm, don't edit)
├── .prettierrc              Code formatting rules
├── .prettierrignore         Meant to list files Prettier skips (see bug 13)
├── public/temp/             Uploaded files wait here before going to Cloudinary
└── src/
    ├── index.js             Starting point: connects the database, starts the server
    ├── app.js               Creates the Express app, middleware and routes
    ├── constants.js         Fixed values, such as the database name
    ├── db/index.js          Connects to MongoDB
    ├── routes/              Decide which function handles which URL
    ├── controllers/         The logic that runs for each route
    ├── middlewares/         Code that runs before a controller
    ├── models/              Describe how data looks in MongoDB
    └── utils/               Small helpers used in many places
```

## How it works

### When the server starts

1. `npm run dev` runs `src/index.js` and loads `.env`.
2. `connectDB()` connects to MongoDB.
3. If that works, `app.listen()` starts the server. If not, the app stops.

### When a request arrives

This is the intended path once bug 1 is fixed:

```text
POST /users/register
  -> app.js                 middleware: CORS, JSON, forms, static files, cookies
  -> user.routes.js         finds the match for "/register"
  -> asyncHandler           catches any errors
  -> registerUser           sends { "message": "ok" }
```

### The upload plan (not connected yet)

```text
User sends a file -> multer saves it in public/temp -> Cloudinary stores it online
-> we save the Cloudinary URL in MongoDB -> we delete the temporary file
```

The database stores only the URL because large files would make it slow and expensive.

## Data models

**User**: username, email, full name, avatar, cover image, watch history, password and refresh token. Its methods are:

- `isPasswordCorrect()`: checks the password at login
- `generateAccessToken()`: makes a short-life login token
- `generateRefreshToken()`: makes a long-life token used to get a new access token

**Video**: video file, thumbnail, title, description, duration, views, published or not, and owner.

They are linked by id: a video's `owner` points to a user, and a user's `watchHistory` is a list of video ids. Both also get `createdAt` and `updatedAt` automatically.

## Packages used

| Package | What it does |
|---|---|
| `express` | Builds the server and routes |
| `mongoose` | Works with MongoDB from JavaScript |
| `mongoose-aggregate-paginate-v2` | Splits large results into pages |
| `dotenv` | Loads values from `.env` |
| `cors` | Controls which websites may call the API |
| `cookie-parser` | Reads cookies |
| `bcrypt` | Hashes passwords |
| `jsonwebtoken` | Creates and checks login tokens (JWT) |
| `multer` | Receives uploaded files |
| `cloudinary` | Stores images and videos online |
| `nodemon` (development only) | Restarts the server when you save a file |
| `prettier` (development only) | Formats code |

## Words to know

- **API**: a way for programs to talk to each other. A frontend will call this backend's API.
- **Middleware**: code that runs between the request and the controller.
- **`req`, `res`, `next`**: the request, the response, and a function meaning "go to the next step".
- **Promise, `async`, `await`**: ways to handle work that takes time, such as a database call.
- **Schema and model**: a schema describes the data; a model lets you create and find that data.
- **Hashing**: turning a password into text that cannot be turned back.
- **JWT**: a signed token that proves who the user is. Its contents can be read, so never store secrets in it.
- **Higher order function**: a function that takes or returns another function, like `asyncHandler`.
- **ES modules**: the `import`/`export` style. `"type": "module"` in `package.json` turns it on, so `require` does not work and local imports need `.js` at the end.
- **Status codes**: 200 OK, 201 created, 400 bad request, 401 not logged in, 404 not found, 500 server error.

## Known bugs

The code comments mark these with `⚠️ BUG`, except the configuration ones. Bug 1 affects the running app now. The model and multer bugs are hidden because nothing imports those files yet.

| # | File | Problem | Fix |
|---|---|---|---|
| 1 | `src/app.js` | `app.use(express)` makes requests hang | Delete the line |
| 2 | `src/models/user.model.js` | `UserSchema` and `userSchema` don't match | Use `userSchema` everywhere |
| 3 | `src/models/user.model.js` | `jwt` is never imported | `import jwt from "jsonwebtoken"` |
| 4 | `src/models/user.model.js` | `bcrypt.hash()` has no `await` | `await bcrypt.hash(this.password, 10)` |
| 5 | `src/models/user.model.js` | Mongoose 9 no longer passes `next` to `pre` functions | Remove `next`; use a plain `return;` |
| 6 | `src/models/user.model.js` | `ref: "Vid"` is not a model | `ref: "Video"` |
| 7 | `src/models/video.model.js` | Imports from `"mongose"` | `"mongoose"` |
| 8 | `src/models/video.model.js` | `VideoSchema` and `videoSchema` don't match | Use `videoSchema` everywhere |
| 9 | `src/models/video.model.js` | `mongooseAgrregatePaginate` is misspelled | `mongooseAggregatePaginate` |
| 10 | `src/middlewares/multer.middleware.js` | `require` does not work in ES modules | Delete the unused line |
| 11 | `src/utils/ApiError.js`, `src/utils/ApiResponse.js` | The classes are not exported | Add `export { ApiError }` and `export { ApiResponse }` |
| 12 | `.env` | `ACESS_TOKEN_EXPIRY` is misspelled, so the code can't find it | `ACCESS_TOKEN_EXPIRY` |
| 13 | `.prettierrignore`, `.prettierrc` | Wrong file name, and `tabwidth` is misspelled | Rename to `.prettierignore`; use `tabWidth` |

Smaller things to clean up:

- Spelling: `usernamme`, `fullnmae`, `uplaod`, `sucess`. Fix the field names before saving real users, because changing them later means updating the database.
- `fullnmae` is `unique`, but two people can have the same name.
- Two uploads with the same file name overwrite each other in `public/temp`.
- The local file is not deleted after a successful Cloudinary upload.

## Next steps

1. Fix the bugs above, starting with bug 1, and test the register route.
2. Build the real `registerUser`: check the input, upload the avatar, save the user.
3. Add login and logout using the token methods.
4. Add middleware that checks the token on private routes.
5. Add routes for uploading, listing and watching videos.
