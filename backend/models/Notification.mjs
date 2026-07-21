import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
    {
        sender: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        receiver: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        title: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100,
        },

        message: {
            type: String,
            required: true,
            trim: true,
            maxlength: 500,
        },

        type: {
            type: String,
            enum: [
                "food_request",
                "accepted",
                "rejected",
                "delivered",
                "system",
            ],
            required: true,
        },

        donation: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Donation",
            default: null,
        },

        request: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Request",
            default: null,
        },

        isRead: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

// Faster notification queries

notificationSchema.index({
    receiver: 1,
    createdAt: -1,
});

notificationSchema.index({
    sender: 1,
});

notificationSchema.index({
    isRead: 1,
});

export default mongoose.model(
    "Notification",
    notificationSchema
);