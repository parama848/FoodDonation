import express from "express";

import {
    getNotifications,
    getUnreadCount,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    deleteAllNotifications,
} from "../controllers/notificationController.mjs";

import protect from "../middleware/authMiddleware.mjs";

const router = express.Router();

router.get(
    "/",
    protect,
    getNotifications
);

router.get(
    "/unread-count",
    protect,
    getUnreadCount
);

router.patch(
    "/read-all",
    protect,
    markAllAsRead
);

router.patch(
    "/:id/read",
    protect,
    markAsRead
);

router.delete(
    "/clear",
    protect,
    deleteAllNotifications
);

router.delete(
    "/:id",
    protect,
    deleteNotification
);

export default router;