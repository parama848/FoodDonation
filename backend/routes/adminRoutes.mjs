import express from "express";

import {
    getAllUsers,
    verifyFoundation,
    deleteUser,
    getDashboardStats,
} from "../controllers/adminController.mjs";

import protect from "../middleware/authMiddleware.mjs";
import authorize from "../middleware/roleMiddleware.mjs";

const router = express.Router();

router.get(
    "/dashboard",
    protect,
    authorize("admin"),
    getDashboardStats
);

router.get(
    "/users",
    protect,
    authorize("admin"),
    getAllUsers
);

router.patch(
    "/verify/:id",
    protect,
    authorize("admin"),
    verifyFoundation
);

router.delete(
    "/user/:id",
    protect,
    authorize("admin"),
    deleteUser
);

export default router;