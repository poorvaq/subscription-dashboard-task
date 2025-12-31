import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { subscribePlan, mySubscription } from "../controllers/subscription.controller.js";
const router = express.Router();

router.post("/subscribe", protect, subscribePlan);
router.get("/me", protect, mySubscription);

export default router;
