import mongoose from "mongoose";

const requestSchema = new mongoose.Schema(
    {
        donation: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Donation",
            required: true,
        },

        foundation: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        message: {
            type: String,
            default: "",
            trim: true,
        },

        status: {
            type: String,
            enum: [
                "pending",
                "accepted",
                "rejected",
            ],
            default: "pending",
        },
    },
    {
        timestamps: true,
    }
);

// Prevent duplicate requests from the same foundation
requestSchema.index(
    {
        donation: 1,
        foundation: 1,
    },
    {
        unique: true,
    }
);

export default mongoose.model(
    "Request",
    requestSchema
);