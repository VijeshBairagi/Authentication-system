import express from "express";
const router = express.Router();
import { registerUser } from "../controllers/auth.controller.js";
import tokenVerification from "../middlewares/auth.middleware.js";

router.post("/register", registerUser);

export default router;
