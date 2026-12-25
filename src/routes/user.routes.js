import { Router } from "express"; // Router = a mini app that only handles routes
// Why import this here? The route needs to know which function to run.
import {registerUser} from "../controllers/user.controllers.js"
const router = Router() // Create a router for the user URLs

// When a POST request comes to "/register", run registerUser.
// POST is used to send new data. app.js adds "/users" in front, so the full path is /users/register
router.route("/register").post(registerUser)

// Example of a future route:
// router.route("/login").post(login)

export default router // app.js imports this under the name "userRouter"

/*
 * QUICK SUMMARY
 * - Matches a URL + method (GET, POST...) to a controller function.
 * - Routes decide WHERE a request goes; controllers decide WHAT happens.
 * - Current route: POST /users/register -> registerUser
 */
