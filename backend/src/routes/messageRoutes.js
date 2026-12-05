import express from "express";

import { getMessages, createMessage } from "../controllers/messageController.js";

import { authenticate } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", authenticate, getMessages);
router.post("/", authenticate, createMessage);

export default router;