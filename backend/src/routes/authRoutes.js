import express from "express";
import { getPorfile, loginUser, registerUser } from "../controllers/authController.js";
import { authenticate } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

router.get("/profile", authenticate, getPorfile)

export default router;