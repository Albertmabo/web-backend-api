import express from "express";
const router = express.Router();

import {signUp, logIn} from "../controllers/auth.controller.js"

router.route("/signup").post(signUp)
router.route("/login").post(logIn)

export default router;