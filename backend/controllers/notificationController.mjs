import Notification from "../models/Notification.mjs";

// Get all notifications
export const getNotifications = async (
    req,
    res
) => {
    try {
        const page =
            Number(
                req.query.page
            ) || 1;

        const limit =
            Number(
                req.query.limit
            ) || 20;

        const skip =
            (page - 1) *
            limit;

        const notifications =
            await Notification.find(
                {
                    receiver:
                        req.user
                            ._id,
                }
            )
                .populate(
                    "sender",
                    "name role organizationName"
                )
                .populate(
                    "donation",
                    "foodName status image"
                )
                .populate(
                    "request",
                    "status"
                )
                .sort({
                    createdAt: -1,
                })
                .skip(skip)
                .limit(limit);

        const total =
            await Notification.countDocuments(
                {
                    receiver:
                        req.user
                            ._id,
                }
            );

        const unreadCount =
            await Notification.countDocuments(
                {
                    receiver:
                        req.user
                            ._id,
                    isRead: false,
                }
            );

        res.status(200).json({
            success: true,
            notifications,

            pagination: {
                page,
                limit,
                total,

                totalPages:
                    Math.ceil(
                        total /
                            limit
                    ),
            },

            unreadCount,
        });
    } catch (error) {
        console.error(
            "Get notifications error:",
            error
        );

        res.status(500).json({
            success: false,
            message:
                error.message,
        });
    }
};

// Get unread notifications count
export const getUnreadCount =
    async (req, res) => {
        try {
            const unreadCount =
                await Notification.countDocuments(
                    {
                        receiver:
                            req.user
                                ._id,

                        isRead: false,
                    }
                );

            res.status(200).json({
                success: true,
                unreadCount,
            });
        } catch (error) {
            console.error(
                "Unread count error:",
                error
            );

            res.status(500).json({
                success: false,
                message:
                    error.message,
            });
        }
    };

// Mark a notification as read
export const markAsRead = async (
    req,
    res
) => {
    try {
        const notification =
            await Notification.findById(
                req.params.id
            );

        if (
            !notification
        ) {
            return res.status(404).json({
                success: false,
                message:
                    "Notification not found",
            });
        }

        if (
            notification.receiver.toString() !==
            req.user._id.toString()
        ) {
            return res.status(403).json({
                success: false,
                message:
                    "Unauthorized",
            });
        }

        notification.isRead =
            true;

        await notification.save();

        res.status(200).json({
            success: true,
            message:
                "Notification marked as read",
            notification,
        });
    } catch (error) {
        console.error(
            "Mark notification error:",
            error
        );

        res.status(500).json({
            success: false,
            message:
                error.message,
        });
    }
};

// Mark all notifications as read
export const markAllAsRead =
    async (req, res) => {
        try {
            const result =
                await Notification.updateMany(
                    {
                        receiver:
                            req.user
                                ._id,

                        isRead: false,
                    },
                    {
                        isRead: true,
                    }
                );

            res.status(200).json({
                success: true,
                message:
                    "All notifications marked as read",

                modifiedCount:
                    result.modifiedCount,
            });
        } catch (error) {
            console.error(
                "Mark all notifications error:",
                error
            );

            res.status(500).json({
                success: false,
                message:
                    error.message,
            });
        }
    };

// Delete a notification
export const deleteNotification =
    async (req, res) => {
        try {
            const notification =
                await Notification.findById(
                    req.params.id
                );

            if (
                !notification
            ) {
                return res.status(404).json({
                    success: false,
                    message:
                        "Notification not found",
                });
            }

            if (
                notification.receiver.toString() !==
                req.user._id.toString()
            ) {
                return res.status(403).json({
                    success: false,
                    message:
                        "Unauthorized",
                });
            }

            await notification.deleteOne();

            res.status(200).json({
                success: true,
                message:
                    "Notification deleted successfully",
            });
        } catch (error) {
            console.error(
                "Delete notification error:",
                error
            );

            res.status(500).json({
                success: false,
                message:
                    error.message,
            });
        }
    };

// Delete all notifications
export const deleteAllNotifications =
    async (req, res) => {
        try {
            const result =
                await Notification.deleteMany(
                    {
                        receiver:
                            req.user
                                ._id,
                    }
                );

            res.status(200).json({
                success: true,
                message:
                    "All notifications deleted successfully",

                deletedCount:
                    result.deletedCount,
            });
        } catch (error) {
            console.error(
                "Delete all notifications error:",
                error
            );

            res.status(500).json({
                success: false,
                message:
                    error.message,
            });
        }
    };