import mongoose from "mongoose";

const donationSchema = new mongoose.Schema(
    {
        donor: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        foodName: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100,
        },

        category: {
            type: String,
            required: true,
            trim: true,
        },

        foodType: {
            type: String,
            enum: ["veg", "non-veg"],
            required: true,
        },

        quantity: {
            type: String,
            required: true,
            maxlength: 50,
        },

        servesPeople: {
            type: Number,
            required: true,
            min: 1,
        },

        description: {
            type: String,
            trim: true,
            maxlength: 500,
            default: "",
        },

        preparationTime: {
            type: Date,
            required: true,
        },

        expiryTime: {
            type: Date,
            required: true,
        },

        image: {
            url: {
                type: String,
                default: "",
            },

            public_id: {
                type: String,
                default: "",
            },
        },

        contactNumber: {
            type: String,
            required: true,
        },

        address: {
            type: String,
            required: true,
        },

        location: {
            type: {
                type: String,
                enum: ["Point"],
                default: "Point",
                required: true,
            },

            coordinates: {
                type: [Number],
                required: true,

                validate: {
                    validator(value) {
                        return (
                            value.length === 2 &&
                            value.every(
                                (num) =>
                                    typeof num ===
                                    "number"
                            )
                        );
                    },

                    message:
                        "Coordinates must contain longitude and latitude",
                },
            },
        },

        status: {
            type: String,
            enum: [
                "available",
                "accepted",
                "delivered",
                "expired",
            ],
            default: "available",
        },

        acceptedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null,
        },
    },
    {
        timestamps: true,
    }
);

donationSchema.index({
    location: "2dsphere",
});

export default mongoose.model(
    "Donation",
    donationSchema
);