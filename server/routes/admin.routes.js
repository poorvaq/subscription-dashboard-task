import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { authorizeRoles } from "../middleware/role.middleware.js";
import { getAllUsers, getAllSubscriptions } from "../controllers/admin.controller.js";

const router = express.Router();

router.get("/users", protect, authorizeRoles("admin"), getAllUsers);
router.get("/subscriptions", protect, authorizeRoles("admin"), getAllSubscriptions);

export default router;
